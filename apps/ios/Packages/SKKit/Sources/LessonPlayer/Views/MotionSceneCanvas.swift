import ContentModel
import DesignSystem
import Profiles
import SwiftUI

/// SK-188: a motion scene drawn at `t`, `width` points wide (the frame's 360 × 300 u scaled
/// evenly). Layers bottom first: cut-paper pictures of the pack (WebP with alpha, decoded at the
/// size they are drawn) and the three primitives, all in one `Canvas` so a running scene redraws
/// cheaply. Colours are design tokens by their palette key; no stroke on any shape (style E).
///
/// A picture the pack does not have (or not yet decoded) is left out: the layers are pieces of
/// one picture, a stand-in box would hide the others.
///
/// Labels (`kind: label`, vòng 2) are part of the picture: their size follows the frame (u), not
/// Dynamic Type, in `languages` (the lesson's first language, then the second in Song ngữ). On a
/// phone, where the picture is small, they take more of it (SK-196, `SceneLabelStyle`).
struct MotionSceneCanvas: View {
    let scene: MotionScene
    let t: Double
    let width: CGFloat
    var languages: [ContentLanguage] = [.en]
    @Environment(\.pictureStore) private var store
    @Environment(\.displayScale) private var displayScale
    @Environment(\.layoutMetrics) private var metrics
    @State private var pictures: [String: CGImage] = [:]

    var body: some View {
        let unit = width / CGFloat(scene.frame.width)
        let states = scene.states(at: t)
        let pictures = pictures
        let scene = scene
        let languages = languages
        let regular = metrics.isRegular
        let sheet = SceneSheet.index(in: scene)
        Canvas(rendersAsynchronously: false) { context, _ in
            for (index, (layer, state)) in zip(scene.layers, states).enumerated() {
                if layer.primitive == .waveRing, let sheet, sheet < index,
                   let hash = scene.layers[sheet].image?.asset?.lowercased(), pictures[hash] != nil {
                    // Vòng 3 (tester góp ý 1): a ring spreads only over the paper of the sheets,
                    // never into the gap between them or under their bottom edge.
                    var masked = context
                    let sheetLayer = scene.layers[sheet]
                    let sheetState = states[sheet]
                    masked.clipToLayer { mask in
                        mask.addFilter(.alphaThreshold(min: SceneSheet.paperAlpha))
                        Self.draw(sheetLayer, sheetState, frame: scene.frame, unit: unit, pictures: pictures, in: &mask)
                    }
                    Self.draw(layer, state, frame: scene.frame, unit: unit, pictures: pictures, in: &masked)
                } else {
                    Self.draw(layer, state, frame: scene.frame, unit: unit, pictures: pictures, languages: languages, regular: regular, in: &context)
                }
            }
        }
        .frame(width: width, height: width * CGFloat(scene.frame.aspect))
        // Nothing drawn outside the frame (360 × 300 u), its corners rounded like the sheets.
        .clipShape(RoundedRectangle(cornerRadius: SceneSheet.radius * unit, style: .continuous))
        .task(id: PictureRequest(width: width, scale: displayScale)) { await loadPictures(unit: unit) }
    }

    private struct PictureRequest: Hashable {
        let width: CGFloat
        let scale: CGFloat
    }

    /// Reads and decodes the layers' pictures at the size they are drawn (once per width).
    private func loadPictures(unit: CGFloat) async {
        guard let store else { return }
        var sides: [String: CGSize] = [:]
        for layer in scene.layers where layer.kind == .image {
            guard let hash = ContentPicture.pictureHash(asset: layer.image?.asset, store: store) else { continue }
            let size = CGSize(width: layer.w * unit * (layer.scale ?? 1), height: layer.h * unit * (layer.scale ?? 1))
            let known = sides[hash] ?? .zero
            sides[hash] = CGSize(width: max(known.width, size.width), height: max(known.height, size.height))
        }
        var loaded: [String: CGImage] = [:]
        for (hash, size) in sides {
            // Decode by the shorter side so the whole picture (aspect fit) stays sharp.
            let side = PictureStore.pixelSide(for: CGSize(width: min(size.width, size.height), height: min(size.width, size.height)), scale: displayScale)
            if let picture = await store.picture(hash, side: side) { loaded[hash] = picture.cgImage }
        }
        guard !Task.isCancelled else { return }
        pictures = loaded
    }

    // MARK: Drawing

    static func draw(
        _ layer: SceneLayer, _ state: SceneLayerState, frame: SceneFrame, unit: CGFloat, pictures: [String: CGImage],
        languages: [ContentLanguage] = [.en], regular: Bool = false, in context: inout GraphicsContext
    ) {
        guard state.opacity > 0 else { return }
        var local = context
        local.opacity = state.opacity
        local.translateBy(x: state.x * unit, y: state.y * unit)
        local.rotate(by: .degrees(state.rotation))
        if layer.kind == .label {
            drawLabel(layer, state, frame: frame, unit: unit, languages: languages, regular: regular, in: &local)
            return
        }
        let w = state.w * state.scale * unit
        let h = state.h * state.scale * unit
        switch layer.primitive {
        case nil:
            guard let hash = layer.image?.asset?.lowercased(), let picture = pictures[hash] else { return }
            local.draw(Image(decorative: picture, scale: 1), in: CGRect(x: -w / 2, y: -h / 2, width: w, height: h))
        case .litDisc:
            drawLitDisc(layer, state, radius: min(w, h) / 2, in: &local)
        case .waveRing:
            drawWaveRing(layer, state, unit: unit, in: &local)
        case .glowDots:
            drawGlowDots(layer, state, unit: unit, in: &local)
        case .unknown:
            return
        }
    }

    /// Two lines at the layer's point: the first language (EN in Song ngữ) bold, the second under
    /// it. `(0, 0)` of the context is the first line's baseline, at its start (`leading`) or its
    /// middle (`center`). Lines that would leave the paper move back onto it together
    /// (`SceneLabelRoom`, SK-196).
    private static func drawLabel(
        _ layer: SceneLayer, _ state: SceneLayerState, frame: SceneFrame, unit: CGFloat, languages: [ContentLanguage], regular: Bool,
        in context: inout GraphicsContext
    ) {
        guard let words = layer.labelText else { return }
        let tone = SceneLabelStyle.colors(layer.labelTone)
        let type = SceneLabelStyle.type(regular: regular)
        let scaled = unit * state.scale
        let anchorX: CGFloat = layer.labelAnchor == .center ? 0.5 : 0
        let lines = zip([SceneLabelStyle.Line.first, .second], languages).map { line, language in
            let text = context.resolve(Text(verbatim: words.text(in: language))
                .font(SceneLabelStyle.font(line, size: type.size * scaled))
                .foregroundColor(line == .first ? tone.first : tone.second))
            let size = text.measure(in: CGSize(width: CGFloat.infinity, height: .infinity))
            let baseline = line == .first ? 0 : type.baselineGap * scaled
            return (text: text, rect: CGRect(x: -anchorX * size.width, y: baseline - text.firstBaseline(in: size), width: size.width, height: size.height))
        }
        let box = lines.reduce(CGRect.null) { $0.union($1.rect) }
        let shift = SceneLabelRoom.shift(
            box.offsetBy(dx: state.x * unit, dy: state.y * unit), frame: CGSize(width: frame.width * unit, height: frame.height * unit), unit: unit
        )
        for line in lines { context.draw(line.text, in: line.rect.offsetBy(dx: shift.dx, dy: shift.dy)) }
    }

    /// The dark disc, then its lit part (`LitDiscGeometry`), with the thin paper shadow.
    private static func drawLitDisc(_ layer: SceneLayer, _ state: SceneLayerState, radius: CGFloat, in context: inout GraphicsContext) {
        guard radius > 0 else { return }
        let shadow = Tokens.Shadow.paper1.layers[0]
        var paper = context
        paper.addFilter(.shadow(color: shadow.color, radius: shadow.blur / 2, x: shadow.x, y: shadow.y))
        let disc = Path(ellipseIn: CGRect(x: -radius, y: -radius, width: 2 * radius, height: 2 * radius))
        paper.fill(disc, with: .color(SceneColors.color(layer.darkColorKey)))
        let geometry = LitDiscGeometry(angle: state.angle)
        let outline = geometry.outline(radius: Double(radius))
        guard outline.count > 2 else { return }
        var lit = Path()
        lit.move(to: CGPoint(x: outline[0].x, y: outline[0].y))
        for point in outline.dropFirst() { lit.addLine(to: CGPoint(x: point.x, y: point.y)) }
        lit.closeSubpath()
        context.fill(lit, with: .color(SceneColors.color(layer.colorKey)))
    }

    /// Two bands of an arc around the layer's centre (the context is already there).
    private static func drawWaveRing(_ layer: SceneLayer, _ state: SceneLayerState, unit: CGFloat, in context: inout GraphicsContext) {
        guard let ring = WaveRingGeometry(
            radius: state.radius, thickness: layer.thickness ?? SceneLayer.defaultThickness, angle: state.angle, opacity: state.opacity
        ) else { return }
        // The layer's own rotation turns the context; the arc's direction is `angle`.
        // Sampled points (no arc flags to read the wrong way round in a y-down space): the outer
        // edge from one end of the arc to the other, the inner edge back; the ends cut flat
        // along the radius.
        let steps = 12
        for band in ring.bands {
            var path = Path()
            for i in 0...steps {
                let a = state.angle - WaveRingGeometry.halfSpread + 2 * WaveRingGeometry.halfSpread * Double(i) / Double(steps)
                let p = WaveRingGeometry.point(cx: 0, cy: 0, r: band.outer * unit, angle: a)
                if i == 0 { path.move(to: CGPoint(x: p.x, y: p.y)) } else { path.addLine(to: CGPoint(x: p.x, y: p.y)) }
            }
            for i in (0...steps).reversed() {
                let a = state.angle - WaveRingGeometry.halfSpread + 2 * WaveRingGeometry.halfSpread * Double(i) / Double(steps)
                let p = WaveRingGeometry.point(cx: 0, cy: 0, r: band.inner * unit, angle: a)
                path.addLine(to: CGPoint(x: p.x, y: p.y))
            }
            path.closeSubpath()
            context.fill(path, with: .color(SceneColors.color(layer.colorKey)))
        }
    }

    /// The lit dots: a halo in the layer's colour, the core in vàng hoè nhạt (designer Q2).
    private static func drawGlowDots(_ layer: SceneLayer, _ state: SceneLayerState, unit: CGFloat, in context: inout GraphicsContext) {
        let dots = layer.dots ?? SceneLayer.defaultDots
        let lit = GlowDots.litCount(dots: dots, fill: state.fill)
        guard lit > 0 else { return }
        let size = layer.dotSize ?? SceneLayer.defaultDotSize
        // Points in frame units around the layer's own centre (the context sits on it).
        let points = GlowDots.points(x: 0, y: 0, w: state.w, h: state.h, dots: dots)
        let halo = size * GlowDots.haloRadiusFactor * unit
        let core = size / 2 * unit
        for point in points.prefix(lit) {
            let center = CGPoint(x: point.x * unit, y: point.y * unit)
            var glow = context
            glow.opacity *= GlowDots.haloOpacity
            glow.fill(Path(ellipseIn: CGRect(x: center.x - halo, y: center.y - halo, width: 2 * halo, height: 2 * halo)),
                      with: .color(SceneColors.color(layer.colorKey)))
            context.fill(Path(ellipseIn: CGRect(x: center.x - core, y: center.y - core, width: 2 * core, height: 2 * core)),
                         with: .color(Tokens.Palette.vangHoeLight))
        }
    }
}

/// SK-188 vòng 3 (tester góp ý 1): the sheets of a scene. The designer's scenes start with one
/// picture over the whole frame, the paper sheets (`bg_panels`, `bg_lanes`: rectangles with
/// `rx = 6` u, a gap between them, a thin shadow). A wave ring is drawn only where that picture
/// is paper (its alpha at least `paperAlpha`, so not its shadow); a scene without such a picture
/// keeps its rings, cut only by the frame.
enum SceneSheet {
    /// The sheets' corner radius in frame units (`rx` of the designer's SVGs; no token).
    static let radius: CGFloat = 6
    /// Alpha from which the sheets' picture counts as paper (its shadow is at most 0.5).
    static let paperAlpha: Double = 0.9

    /// The index of the sheets' picture: the scene's first layer when it is a picture as large as
    /// the frame, centred; otherwise `nil`.
    static func index(in scene: MotionScene) -> Int? {
        guard let first = scene.layers.first, first.kind == .image, first.image != nil else { return nil }
        let frame = scene.frame
        let centred = abs(first.x - frame.width / 2) < 0.5 && abs(first.y - frame.height / 2) < 0.5
        let covers = first.w >= frame.width - 0.5 && first.h >= frame.height - 0.5
        return centred && covers ? 0 : nil
    }
}

/// SK-188 vòng 2: the words of a `kind: label` layer, as the designer's spec ("Nhãn trên cảnh",
/// artboard `Discoverer-Scene`, "From above · Nhìn từ trên"): Be Vietnam Pro (`caption_s`'s
/// family), EN bold (700), VI semibold (600) under it. Never scaled by Dynamic Type: the words are
/// part of the picture and must stay where they were put over it.
///
/// Size and the gap between the two baselines in frame units (canvas, no token): 11 and 12 on an
/// iPad; 13 and 1.1 × 13 on a phone (SK-196), at least 9.5 pt in a scene at its least size
/// (`ScenePageMetrics.minSceneHeight`). Not more: at 15 the eclipse's "Day sky" covers its Sun.
enum SceneLabelStyle {
    enum Line { case first, second }

    static func type(regular: Bool) -> (size: CGFloat, baselineGap: CGFloat) {
        regular ? (11, 12) : (13, 13 * 1.1)
    }

    static func font(_ line: Line, size: CGFloat) -> Font {
        let base = Tokens.Typography.captionS
        let style = Tokens.Typography(
            family: base.family, size: size,
            weight: line == .first ? Tokens.FontWeight.textBold : Tokens.FontWeight.textSemibold,
            lineHeight: base.lineHeight, letterSpacing: base.letterSpacing, textCase: nil
        )
        return Font(SKFont.uiFont(style, size: max(size, 1)) as CTFont)
    }

    /// `light`: giấy, both lines (SK-196: giấy lõm for the second was 2.6:1 on the grass; the
    /// artboard's EN `#F6EBC4` is no token, giấy is the nearest); `dark`: than tre over chữ phụ.
    static func colors(_ tone: SceneLabelTone) -> (first: Color, second: Color) {
        switch tone {
        case .light: (Tokens.Palette.giay, Tokens.Palette.giay)
        case .dark: (Tokens.Palette.thanTre, Tokens.Palette.chuPhu)
        }
    }
}

/// SK-196: the room a label keeps to the frame's edges, as on the web (`LABEL_INSET` in
/// `apps/web/src/features/scene/canvas.tsx`): the paper starts 6 u in.
enum SceneLabelRoom {
    /// Frame units, at the sides and over and under the words.
    static let inset = CGSize(width: 12, height: 8)

    /// How far `box` (the label's lines on the frame, `frame` points large, `unit` points a u)
    /// moves to keep the inset: what it lacks and no more, `.zero` with room to spare. A box wider
    /// than the room keeps its start.
    static func shift(_ box: CGRect, frame: CGSize, unit: CGFloat) -> CGVector {
        func into(_ from: CGFloat, _ to: CGFloat, inset: CGFloat, whole: CGFloat) -> CGFloat {
            from < inset ? inset - from : min(whole - inset - to, 0)
        }
        return CGVector(dx: into(box.minX, box.maxX, inset: inset.width * unit, whole: frame.width),
                        dy: into(box.minY, box.maxY, inset: inset.height * unit, whole: frame.height))
    }
}

/// SK-188: a scene colour (`SceneColor` of the schema = a key of `color.palette` in the design
/// tokens) as its token. An unknown key draws giấy lõm, never a hex of the content.
enum SceneColors {
    static func color(_ key: String) -> Color {
        switch key {
        case "giay": Tokens.Palette.giay
        case "diep": Tokens.Palette.diep
        case "diep_tham": Tokens.Palette.diepTham
        case "giay_lom": Tokens.Palette.giayLom
        case "than_tre": Tokens.Palette.thanTre
        case "chu_phu": Tokens.Palette.chuPhu
        case "do_son": Tokens.Palette.doSon
        case "vang_hoe": Tokens.Palette.vangHoe
        case "vang_hoe_light": Tokens.Palette.vangHoeLight
        case "gi_dong": Tokens.Palette.giDong
        case "la_tre": Tokens.Palette.laTre
        case "cham": Tokens.Palette.cham
        case "cham_deep": Tokens.Palette.chamDeep
        case "nau_dat": Tokens.Palette.nauDat
        case "muc_bong": Tokens.Palette.mucBong
        default: Tokens.Palette.giayLom
        }
    }

    static let knownKeys = ["giay", "diep", "diep_tham", "giay_lom", "than_tre", "chu_phu", "do_son", "vang_hoe", "vang_hoe_light",
                            "gi_dong", "la_tre", "cham", "cham_deep", "nau_dat", "muc_bong"]
}
