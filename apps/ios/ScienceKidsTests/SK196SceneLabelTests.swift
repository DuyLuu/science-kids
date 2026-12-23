import ContentKit
import ContentModel
import CoreText
import DesignSystem
import Foundation
import LessonEngine
import Profiles
import SwiftUI
import Testing
import UIKit
@testable import LessonPlayer

/// SK-196: the words inside a motion scene. What `MotionSceneCanvas` draws is read back from its
/// pixels, 1 u = 1 pt, and held against CoreText's measure of the same words in the same font:
/// 13 u on a phone, 11 u on an iPad, always on the paper (12 u from its sides, 8 u from its top
/// and bottom), never on each other. The width of the scene on the page is measured on the
/// running app (`SK188RealPackScenesUITests`, `SK195RealPackScenesUITests`).
@MainActor
@Suite struct SK196SceneLabelTests {
    enum Device: String, CaseIterable, Sendable {
        case phone, ipad

        var size: CGFloat { self == .phone ? 13 : 11 }
        var gap: CGFloat { self == .phone ? 13 * 1.1 : 12 }
        var metrics: LayoutMetrics {
            self == .phone
                ? LayoutMetrics(widthClass: .compact, containerWidth: 393, containerHeight: 759)
                : LayoutMetrics(widthClass: .regular, containerWidth: 834, containerHeight: 1210)
        }
    }

    static let paper = CGRect(x: 0, y: 0, width: 360, height: 300)
    /// Where the words may be: designer's spec, as the web's `LABEL_INSET`.
    static let room = paper.insetBy(dx: 12, dy: 8)

    // MARK: The words measured with CoreText

    static func line(_ text: String, bold: Bool, size: CGFloat) -> CTLine {
        let base = Tokens.Typography.captionS
        let font = SKFont.uiFont(Tokens.Typography(
            family: base.family, size: size, weight: bold ? Tokens.FontWeight.textBold : Tokens.FontWeight.textSemibold,
            lineHeight: base.lineHeight, letterSpacing: base.letterSpacing, textCase: nil
        ), size: size)
        return CTLineCreateWithAttributedString(NSAttributedString(string: text, attributes: [.font: font]))
    }

    /// The box of a label's lines around its point, y down (`glyphs`: the ink, else the type's
    /// ascent and descent).
    static func box(_ layer: SceneLayer, scale: Double, device: Device, languages: [ContentLanguage], glyphs: Bool = false) throws -> CGRect {
        let words = try #require(layer.labelText)
        var box = CGRect.null
        for (index, language) in languages.enumerated() {
            let line = line(words.text(in: language), bold: index == 0, size: device.size * scale)
            var ascent: CGFloat = 0, descent: CGFloat = 0
            let width = CGFloat(CTLineGetTypographicBounds(line, &ascent, &descent, nil))
            let x = layer.labelAnchor == .center ? -width / 2 : 0
            let baseline = CGFloat(index) * device.gap * scale
            if glyphs {
                let ink = CTLineGetBoundsWithOptions(line, .useGlyphPathBounds)
                box = box.union(CGRect(x: x + ink.minX, y: baseline - ink.maxY, width: ink.width, height: ink.height))
            } else {
                box = box.union(CGRect(x: x, y: baseline - ascent, width: width, height: ascent + descent))
            }
        }
        return box
    }

    /// How far a box moves to lie in `room`: as much as it lacks, no more.
    static func shift(_ box: CGRect) -> CGVector {
        func into(_ from: CGFloat, _ to: CGFloat, _ low: CGFloat, _ high: CGFloat) -> CGFloat {
            from < low ? low - from : min(high - to, 0)
        }
        return CGVector(dx: into(box.minX, box.maxX, room.minX, room.maxX), dy: into(box.minY, box.maxY, room.minY, room.maxY))
    }

    // MARK: The words drawn

    static func scene(_ layers: [SceneLayer]) -> MotionScene {
        let empty = BilingualText(en: "", vi: "")
        return MotionScene(
            id: UUID(), key: "sk196", afterGroup: "g", title: empty, frame: SceneFrame(width: 360, height: 300),
            axis: SceneAxis(unit: "u", min: 0, max: 1, label: empty), layers: layers, tracks: [], cues: [],
            predict: ScenePredict(question: Spoken(en: "", vi: ""), options: [], explanationCorrect: Spoken(en: "", vi: ""), explanationWrong: Spoken(en: "", vi: ""))
        )
    }

    static func label(_ en: String, _ vi: String, x: Double, y: Double, scale: Double? = nil, anchor: String = "leading", tone: String = "light") -> SceneLayer {
        SceneLayer(key: "l", kind: .label, x: x, y: y, scale: scale, label: BilingualText(en: en, vi: vi), anchor: anchor, tone: tone)
    }

    /// The pixels of the canvas, 360 pt wide, `density` pixels a point.
    struct Drawn {
        static let density = 4
        let width: Int, height: Int
        let rgba: [UInt8]

        @MainActor init(_ layers: [SceneLayer], device: Device, languages: [ContentLanguage]) throws {
            let renderer = ImageRenderer(content: MotionSceneCanvas(scene: SK196SceneLabelTests.scene(layers), t: 0, width: 360, languages: languages)
                .environment(\.layoutMetrics, device.metrics))
            renderer.scale = CGFloat(Self.density)
            let image = try #require(renderer.cgImage)
            width = image.width
            height = image.height
            var bytes = [UInt8](repeating: 0, count: width * height * 4)
            let (w, h) = (width, height)
            try bytes.withUnsafeMutableBytes { buffer in
                let context = try #require(CGContext(
                    data: buffer.baseAddress, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4,
                    space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
                ))
                context.draw(image, in: CGRect(x: 0, y: 0, width: w, height: h))
            }
            rgba = bytes
        }

        /// Rows with ink, as runs (one a line of capitals), in points.
        var rows: [ClosedRange<CGFloat>] {
            var runs: [ClosedRange<CGFloat>] = []
            var start: Int?
            for y in 0...height {
                let ink = y < height && (0..<width).contains { rgba[(y * width + $0) * 4 + 3] > 127 }
                if ink, start == nil { start = y }
                if !ink, let from = start {
                    runs.append(CGFloat(from) / CGFloat(Self.density)...CGFloat(y) / CGFloat(Self.density))
                    start = nil
                }
            }
            return runs
        }

        /// The box of every inked pixel, in points.
        var ink: CGRect {
            var (minX, minY, maxX, maxY) = (width, height, -1, -1)
            rgba.withUnsafeBufferPointer { pixels in
                for y in 0..<height {
                    for x in 0..<width where pixels[(y * width + x) * 4 + 3] > 127 {
                        minX = min(minX, x); maxX = max(maxX, x); minY = min(minY, y); maxY = max(maxY, y)
                    }
                }
            }
            guard maxX >= 0 else { return .null }
            let d = CGFloat(Self.density)
            return CGRect(x: CGFloat(minX) / d, y: CGFloat(minY) / d, width: CGFloat(maxX - minX + 1) / d, height: CGFloat(maxY - minY + 1) / d)
        }

        /// The colour of the solid pixels of the rows `y`: the commonest.
        func colour(in y: ClosedRange<CGFloat>) -> [UInt8] {
            var counts: [[UInt8]: Int] = [:]
            for row in Int(y.lowerBound * CGFloat(Self.density))..<Int(y.upperBound * CGFloat(Self.density)) {
                for x in 0..<width where rgba[(row * width + x) * 4 + 3] == 255 {
                    counts[Array(rgba[(row * width + x) * 4..<(row * width + x) * 4 + 3]), default: 0] += 1
                }
            }
            return counts.max { $0.value < $1.value }?.key ?? []
        }
    }

    static func bytes(_ colour: Color) -> [UInt8] {
        var (r, g, b, a): (CGFloat, CGFloat, CGFloat, CGFloat) = (0, 0, 0, 0)
        UIColor(colour).getRed(&r, green: &g, blue: &b, alpha: &a)
        return [r, g, b].map { UInt8(($0 * 255).rounded()) }
    }

    @Test(arguments: Device.allCases)
    func sizeAndLines(device: Device) throws {
        let drawn = try Drawn([Self.label("HHH", "HHH", x: 100, y: 100)], device: device, languages: [.en, .vi])
        let rows = drawn.rows
        try #require(rows.count == 2)
        let capital = CTLineGetBoundsWithOptions(Self.line("H", bold: true, size: device.size), .useGlyphPathBounds).height
        for row in rows {
            #expect(abs(row.upperBound - row.lowerBound - capital) < 0.4, "\(device): a capital is \(row.upperBound - row.lowerBound) u, not \(capital)")
        }
        #expect(abs(rows[0].upperBound - 100) < 0.3, "the first baseline on the layer's point: \(rows[0].upperBound)")
        #expect(abs(rows[1].upperBound - rows[0].upperBound - device.gap) < 0.4, "\(device): baselines \(rows[1].upperBound - rows[0].upperBound) u apart, not \(device.gap)")
    }

    /// Designer: 9.5 pt at least, in the smallest scene a phone's page shows.
    @Test func leastSceneKeepsTheWordsReadable() {
        let width = ScenePageMetrics.minSceneHeight * 360 / 300
        #expect(width >= 264)
        #expect(Device.phone.size * width / 360 >= 9.5, "\(Device.phone.size * width / 360) pt")
    }

    /// Main session 23/12: over a dark picture both lines are giấy, on every device; over a light
    /// one the second stays dimmer.
    @Test(arguments: Device.allCases)
    func colours(device: Device) throws {
        for (tone, first, second) in [("light", Tokens.Palette.giay, Tokens.Palette.giay), ("dark", Tokens.Palette.thanTre, Tokens.Palette.chuPhu)] {
            let drawn = try Drawn([Self.label("HHH", "HHH", x: 100, y: 100, tone: tone)], device: device, languages: [.en, .vi])
            let rows = drawn.rows
            try #require(rows.count == 2)
            for (row, colour) in zip(rows, [first, second]) {
                let (seen, want) = (drawn.colour(in: row), Self.bytes(colour))
                #expect(seen.count == 3 && zip(seen, want).allSatisfy { abs(Int($0) - Int($1)) <= 2 }, "\(device) \(tone): \(seen), not \(want)")
            }
        }
    }

    /// A label put too near an edge moves back onto the paper by what it lacks; one with room
    /// stays on its point. With the layer's own `scale` too.
    @Test(arguments: Device.allCases)
    func labelsMoveBackOntoThePaper(device: Device) throws {
        let cases: [(String, SceneLayer)] = [
            ("room", Self.label("Magma", "Mác-ma", x: 100, y: 100)),
            ("left", Self.label("Magma", "Mác-ma", x: 2, y: 100)),
            ("right", Self.label("Seen from above", "Nhìn từ trên xuống", x: 300, y: 100)),
            ("top", Self.label("Magma", "Mác-ma", x: 100, y: 6)),
            ("bottom", Self.label("Magma", "Mác-ma", x: 100, y: 296)),
            ("corner, centred", Self.label("Seen from above", "Nhìn từ trên xuống", x: 356, y: 298, anchor: "center")),
            ("left, centred", Self.label("Seen from above", "Nhìn từ trên xuống", x: 10, y: 100, anchor: "center")),
            ("right, scale 1.6", Self.label("Seen from above", "Nhìn từ trên xuống", x: 200, y: 285, scale: 1.6)),
        ]
        for (name, layer) in cases {
            for languages in [[ContentLanguage.en, .vi], [.vi]] {
                let point = CGPoint(x: layer.x, y: layer.y)
                let scale = layer.scale ?? 1
                let shift = Self.shift(try Self.box(layer, scale: scale, device: device, languages: languages).offsetBy(dx: point.x, dy: point.y))
                let want = try Self.box(layer, scale: scale, device: device, languages: languages, glyphs: true)
                    .offsetBy(dx: point.x + shift.dx, dy: point.y + shift.dy)
                let ink = try Drawn([layer], device: device, languages: languages).ink
                #expect(name != "room" || (shift.dx == 0 && shift.dy == 0))
                #expect(Self.near(ink, want), "\(device) \(name), \(languages.count) line(s): drawn \(ink), not \(want)")
                #expect(Self.room.insetBy(dx: -0.6, dy: -0.6).contains(ink), "\(device) \(name): \(ink) off the paper")
            }
        }
    }

    static func near(_ a: CGRect, _ b: CGRect, by slack: CGFloat = 0.8) -> Bool {
        abs(a.minX - b.minX) < slack && abs(a.minY - b.minY) < slack && abs(a.maxX - b.maxX) < slack && abs(a.maxY - b.maxY) < slack
    }

    // MARK: The scenes

    /// The scenes of the fixtures and, when it is built, of `content/.build/pack` (read only).
    static func scenes() throws -> [(name: String, lesson: Lesson, scene: MotionScene)] {
        let decoder = ContentDecoder()
        var lessons: [Lesson] = try ["01-fixture-discoverer-scene-moon", "02-fixture-discoverer-scene-echo", "03-fixture-discoverer-scene-storm"].map {
            try decoder.decodeLesson(from: Data(contentsOf: SK214IPadRuleLayoutTests.repo("apps/ios/TestContent/discoverer/fixture-discoverer-scene/\($0).json")))
        }
        let topics = SK214IPadRuleLayoutTests.repo("content/.build/pack/topics")
        for case let url as URL in FileManager.default.enumerator(at: topics, includingPropertiesForKeys: nil) ?? .init() where url.lastPathComponent == "pack.json" {
            let data = try Data(contentsOf: url)
            guard data.range(of: Data("motion_scene".utf8)) != nil else { continue }
            let pack = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
            for raw in pack["lessons"] as? [[String: Any]] ?? [] where (raw["learn"] as? [[String: Any]] ?? []).contains(where: { $0["type"] as? String == "motion_scene" }) {
                lessons.append(try decoder.decodeLesson(from: JSONSerialization.data(withJSONObject: raw)))
            }
        }
        return lessons.compactMap { lesson in
            let session = LessonSession(lesson: lesson, rules: rules, context: .init(childId: UUID(), timeZone: .current, languageMode: .bilingual, voiceMode: .both), store: nil)
            return session.scenes.first.map { (lesson.slug, lesson, $0) }
        }
    }

    static let rules = try! LessonRules.load(from: Data(contentsOf: SK214IPadRuleLayoutTests.repo("content/rules.json")), ageGroup: "discoverer")

    /// Every label of every scene, at every cue and between them, in Song ngữ: drawn where
    /// CoreText puts it at the device's size, on the paper, on no other label.
    @Test(arguments: Device.allCases)
    func labelsOfTheScenes(device: Device) throws {
        let languages: [ContentLanguage] = [.en, .vi]
        let scenes = try Self.scenes()
        #expect(scenes.count == 3 || scenes.count == 12, "3 fixtures, and 9 of the pack when it is built: \(scenes.map(\.name))")
        for (name, _, scene) in scenes {
            struct Spot: Hashable { let layer: String; let x: Double; let y: Double; let scale: Double }
            var spots: [Spot: SceneLayer] = [:]
            let span = scene.axis.max - scene.axis.min
            for t in scene.cues.map(\.t) + (0...120).map({ scene.axis.min + span * Double($0) / 120 }) {
                var shown: [(key: String, box: CGRect)] = []
                for (layer, state) in zip(scene.layers, scene.states(at: t)) where layer.kind == .label && state.opacity > 0 {
                    let box = try Self.box(layer, scale: state.scale, device: device, languages: languages).offsetBy(dx: state.x, dy: state.y)
                    let shift = Self.shift(box)
                    let final = box.offsetBy(dx: shift.dx, dy: shift.dy)
                    #expect(Self.room.insetBy(dx: -0.01, dy: -0.01).contains(final), "\(name) t \(t): \(layer.key) \(final)")
                    for other in shown {
                        #expect(!other.box.intersects(final), "\(name) t \(t): \(other.key) \(other.box) and \(layer.key) \(final)")
                    }
                    shown.append((layer.key, final))
                    spots[Spot(layer: layer.key, x: state.x, y: state.y, scale: state.scale)] = layer
                }
            }
            for (spot, layer) in spots {
                let still = SceneLayer(key: spot.layer, kind: .label, x: spot.x, y: spot.y, scale: spot.scale, label: layer.label, anchor: layer.anchor, tone: layer.tone)
                let box = try Self.box(layer, scale: spot.scale, device: device, languages: languages).offsetBy(dx: spot.x, dy: spot.y)
                let shift = Self.shift(box)
                let want = try Self.box(layer, scale: spot.scale, device: device, languages: languages, glyphs: true).offsetBy(dx: spot.x + shift.dx, dy: spot.y + shift.dy)
                let ink = try Drawn([still], device: device, languages: languages).ink
                #expect(Self.near(ink, want), "\(device) \(name) \(spot.layer): drawn \(ink), not \(want)")
                #expect(Self.room.insetBy(dx: -0.6, dy: -0.6).contains(ink), "\(device) \(name) \(spot.layer): \(ink) off the paper")
                print("SK-196 label \(device) \(name) '\(layer.labelText?.text(in: .en) ?? "")': \(String(format: "box %.1f × %.1f u, from %.1f,%.1f to %.1f,%.1f, moved %.2f,%.2f", box.width, box.height, box.minX, box.minY, box.maxX, box.maxY, shift.dx, shift.dy))")
            }
        }
    }

    /// Tester: one language only (English, Tiếng Việt). One line on the layer's point, never
    /// moved by the inset rule on a phone, drawn where CoreText puts it.
    @Test(arguments: [ContentLanguage.en, .vi])
    func labelsInOneLanguageStayOnTheirPoint(language: ContentLanguage) throws {
        for (name, _, scene) in try Self.scenes() {
            for t in scene.cues.map(\.t) {
                for (layer, state) in zip(scene.layers, scene.states(at: t)) where layer.kind == .label && state.opacity > 0 {
                    let box = try Self.box(layer, scale: state.scale, device: .phone, languages: [language]).offsetBy(dx: state.x, dy: state.y)
                    let shift = Self.shift(box)
                    #expect(shift.dx == 0 && shift.dy == 0, "\(name) t \(t) \(layer.key) \(language): moved \(shift)")
                    let still = SceneLayer(key: layer.key, kind: .label, x: state.x, y: state.y, scale: state.scale, label: layer.label, anchor: layer.anchor, tone: layer.tone)
                    let want = try Self.box(layer, scale: state.scale, device: .phone, languages: [language], glyphs: true).offsetBy(dx: state.x, dy: state.y)
                    let drawn = try Drawn([still], device: .phone, languages: [language])
                    #expect(Self.near(drawn.ink, want), "\(name) \(layer.key) \(language): drawn \(drawn.ink), not \(want)")
                }
            }
        }
    }

    // MARK: iPad pictures

    /// The pack's pictures by hash, for the pictures below.
    struct PackPictures: PictureLoader {
        let folder: URL
        func url(_ hash: String) -> URL { folder.appendingPathComponent("\(hash).webp") }
        func hasPicture(_ hash: String) -> Bool { FileManager.default.fileExists(atPath: url(hash).path) }
        func pictureData(for hash: String) async throws -> Data { try Data(contentsOf: url(hash)) }
    }

    /// The iPad's scene page, running (first cue) and explained, laid out as `ExplorerLearnStep`
    /// does: to hold against the pictures of before this ticket.
    @Test(.enabled(if: HostedPicture.folder != nil)) func ipadPictures() async throws {
        for slug in ["mat-trang-trang-tron-trang-khuyet", "bong-doi-theo-gio"] {
            guard let (_, lesson, scene) = try Self.scenes().first(where: { $0.name == slug }) else { continue }
            for (name, size) in SK214IPadRuleLayoutTests.sizes.prefix(2) {
                for explained in [false, true] {
                    let session = LessonSession(lesson: lesson, rules: Self.rules, context: .init(childId: UUID(), timeZone: .current, languageMode: .bilingual, voiceMode: .both), store: nil)
                    session.guessScene(scene, option: try #require(scene.predict.options.first { !scene.predict.isCorrect($0.key) }).key)
                    if explained { session.markSceneFinished(scene) }
                    let metrics = SK214IPadRuleLayoutTests.metrics(size)
                    let layout = try #require(ScenePageLayout.ipad(metrics, aspect: CGFloat(scene.frame.aspect)))
                    let view = IPadStepScreen {
                        VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
                            ExplorerStepHeader(session: session, backLabel: Text("lesson.back"), onBack: {}, title: lesson.title.en)
                            ScenePage(session: session, scene: scene, ipad: layout) {
                                Color.clear.frame(height: 66)
                            }
                        }
                    }
                    .environment(\.layoutMetrics, metrics)
                    .environment(\.horizontalSizeClass, .regular)
                    .environment(\.pictureStore, PictureStore(loader: PackPictures(folder: SK214IPadRuleLayoutTests.repo("content/.build/pack/assets"))))
                    try await HostedPicture.write(view, size: size, name: "sk196-\(name)-\(slug.prefix(4))-\(explained ? "explained" : "running")")
                }
            }
        }
    }
}
