import ContentModel
import DesignSystem
import SwiftUI

/// SK-071 (designer 27/11, `x71-states`): a basket of paper, no stroke. Its mouth is an oval as
/// wide as the basket (`2 · dip` high, giấy lõm đậm, sunken shadow); the body starts at `dip`, its
/// top edge the lower half of the oval (the front rim), bottom corners 20, in the group's colour,
/// a band 8 % darker 34 high at the bottom, the sheet's drop shadow. On the body: the sample
/// photo on light paper, then the group's name (one language, two lines kept). Cards already in
/// the basket sit in the mouth as discs, the front rim hiding their lower part.
struct SortBasketFace: View {
    let group: SortGroup
    let name: String
    /// SK-079 B: the Discoverer basket's Vietnamese name under the English one ("Cả hai").
    var secondName: String? = nil
    /// The cards in the basket, in the order they went in (none on the small baskets).
    var cards: [SortItem] = []
    let look: SortBasketLook
    /// A card is dragged over this basket: the mouth turns vàng hoè nhạt.
    var mouthLit = false
    /// The card that just went in: its disc has a lá tre ring for a moment.
    var newCard: String?
    /// A card is flying in (Duy 30/11): the discs already stand where they will be with it, its
    /// slot (the last) empty until it lands, so nothing jumps sideways when it goes in.
    var reserved = false
    /// SK-090 (2): cards that arrived by a flight (no `pop`, the card already shrank to the disc).
    var flownIn: Set<String> = []
    @ReducedMotion private var reduced

    var body: some View {
        ZStack(alignment: .top) {
            Ellipse()
                .fill(mouthLit ? Tokens.Palette.vangHoeLight : Tokens.Palette.giayLomDeep)
                .paperShadow(Tokens.Shadow.sunken, in: Ellipse())
                .frame(height: 2 * look.dip)
            if !cards.isEmpty { discs }
            bodyLayer
        }
        .frame(height: look.height)
    }

    /// The discs, centred, overlapping (−14 up to three, −22 from four; closer when they would
    /// not fit the basket's width).
    private var discs: some View {
        let slots = cards.count + (reserved ? 1 : 0)
        return GeometryReader { proxy in
            ZStack(alignment: .topLeading) {
                ForEach(Array(cards.enumerated()), id: \.element.key) { index, card in
                    disc(card)
                        .modifier(DiscArrival(flew: flownIn.contains(card.key)))
                        .position(x: Self.discCenter(index: index, count: slots, width: proxy.size.width, look: look).x, y: look.disc / 2)
                }
            }
            .frame(width: proxy.size.width, height: look.disc, alignment: .topLeading)
            .offset(y: -look.discLift)
        }
        .frame(height: look.disc)
        // The discs slide to their new places while a card flies in (Reduce Motion: at once).
        .animation(reduced ? nil : .easeInOut(duration: SortBasketLook.discShift), value: slots)
    }

    /// The centre of disc `index` of `count` in a basket `width` wide, from the basket's top
    /// left (the discs' top is `discLift` above the basket's top).
    static func discCenter(index: Int, count: Int, width: CGFloat, look: SortBasketLook) -> CGPoint {
        let n = CGFloat(max(count, 1))
        let wanted = count >= SortBasketLook.denseDiscCount ? SortBasketLook.discOverlapDense : SortBasketLook.discOverlap
        let room = n > 1 ? (width - look.disc) / (n - 1) - look.disc : 0
        let spacing = n > 1 ? min(-wanted, room) : 0
        let total = look.disc * n + spacing * (n - 1)
        let x = (width - total) / 2 + look.disc / 2 + CGFloat(index) * (look.disc + spacing)
        return CGPoint(x: x, y: look.disc / 2 - look.discLift)
    }

    private func disc(_ card: SortItem) -> some View {
        let side = look.disc - 2 * SortBasketLook.discRing
        let ring = newCard == card.key ? Tokens.Role.feedbackCorrect : Tokens.Role.surfacePaper
        return ContentPicture(image: card.image, color: nil, size: side)
            .frame(width: side, height: side)
            .clipShape(Circle())
            .padding(SortBasketLook.discRing)
            .paperSurface(ring, shadow: Tokens.Shadow.onDark, in: Circle())
    }

    private var bodyLayer: some View {
        let shape = SortBasketBody(dip: look.dip, corner: look.corner)
        return VStack(spacing: look.nameGap) {
            ContentPicture(image: group.image, color: nil, size: look.photo, box: .fillWidth)
                .clipShape(RoundedRectangle(cornerRadius: look.photoRadius, style: .continuous))
                .padding(look.photoPaper)
                .background(RoundedRectangle(cornerRadius: look.photoPaperRadius, style: .continuous).fill(Tokens.Role.surfacePaper))
            names
                .foregroundStyle(group.color.textColor)
                .multilineTextAlignment(.center)
                .frame(maxWidth: .infinity, minHeight: look.nameHeight, maxHeight: look.nameHeight)
        }
        .padding(.top, look.dip + look.photoTop)
        .padding(.horizontal, look.sideInset)
        .padding(.bottom, look.bottomInset)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .background {
            ZStack(alignment: .bottom) {
                shape.fill(group.color.color)
                Rectangle()
                    .fill(Tokens.Palette.thanTre.opacity(SortBasketLook.bandOpacity))
                    .frame(height: look.band)
                    .clipShape(shape)
            }
            .overlay(alignment: .top) {
                // SK-079 B (designer §2): the front rim, `<colour>_deep`, under the mouth.
                if look.rim > 0 {
                    SortBasketRim(dip: look.dip, thickness: look.rim).fill(group.color.deepColor)
                }
            }
            .clipShape(shape)
            .paperDropShadow(Tokens.Shadow.dropSheet)
        }
        .clipShape(shape)
        .frame(height: look.height)
    }

    /// One language: the name (two lines kept). SK-079 B, Discoverer "Cả hai": the English name
    /// in Phudu, the Vietnamese one under it, two lines each at most.
    @ViewBuilder private var names: some View {
        VStack(spacing: SortBasketLook.namesGap) {
            Text(verbatim: name)
                .typography(look.nameStyle, fixedBox: true)
                .lineLimit(2)
                .minimumScaleFactor(PlayLayout.minimumScale)
            if let secondName, let style = look.secondNameStyle {
                Text(verbatim: secondName)
                    .typography(style, fixedBox: true)
                    .lineLimit(2)
                    .minimumScaleFactor(PlayLayout.minimumScale)
            }
        }
    }
}

/// SK-079 B: the band of the front rim, `thickness` high, along the lower half of the mouth.
struct SortBasketRim: Shape {
    let dip: CGFloat
    let thickness: CGFloat

    func path(in rect: CGRect) -> Path {
        var path = Path()
        let w = rect.width, k: CGFloat = 0.5523
        func lowerHalf(top: CGFloat, reversed: Bool) {
            let left = CGPoint(x: rect.minX, y: top), right = CGPoint(x: rect.maxX, y: top)
            let bottom = CGPoint(x: rect.minX + w / 2, y: top + dip)
            if !reversed {
                path.addCurve(to: bottom, control1: CGPoint(x: left.x, y: top + k * dip), control2: CGPoint(x: bottom.x - k * w / 2, y: bottom.y))
                path.addCurve(to: right, control1: CGPoint(x: bottom.x + k * w / 2, y: bottom.y), control2: CGPoint(x: right.x, y: top + k * dip))
            } else {
                path.addCurve(to: bottom, control1: CGPoint(x: right.x, y: top + k * dip), control2: CGPoint(x: bottom.x + k * w / 2, y: bottom.y))
                path.addCurve(to: left, control1: CGPoint(x: bottom.x - k * w / 2, y: bottom.y), control2: CGPoint(x: left.x, y: top + k * dip))
            }
        }
        path.move(to: CGPoint(x: rect.minX, y: rect.minY + dip))
        lowerHalf(top: rect.minY + dip, reversed: false)
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.minY + dip + thickness))
        lowerHalf(top: rect.minY + dip + thickness, reversed: true)
        path.closeSubpath()
        return path
    }
}

/// The body of a basket: from `dip` down, its top edge the lower half of the mouth's oval.
struct SortBasketBody: Shape {
    let dip: CGFloat
    var corner: CGFloat = SortBasketLook.corner

    func path(in rect: CGRect) -> Path {
        var path = Path()
        let w = rect.width, h = rect.height, k: CGFloat = 0.5523
        let r = min(corner, w / 2, max(0, h - 2 * dip))
        path.move(to: CGPoint(x: rect.minX, y: rect.minY + dip))
        path.addCurve(to: CGPoint(x: rect.minX + w / 2, y: rect.minY + 2 * dip),
                      control1: CGPoint(x: rect.minX, y: rect.minY + dip + k * dip),
                      control2: CGPoint(x: rect.minX + w / 2 - k * w / 2, y: rect.minY + 2 * dip))
        path.addCurve(to: CGPoint(x: rect.maxX, y: rect.minY + dip),
                      control1: CGPoint(x: rect.minX + w / 2 + k * w / 2, y: rect.minY + 2 * dip),
                      control2: CGPoint(x: rect.maxX, y: rect.minY + dip + k * dip))
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY - r))
        path.addQuadCurve(to: CGPoint(x: rect.maxX - r, y: rect.maxY), control: CGPoint(x: rect.maxX, y: rect.maxY))
        path.addLine(to: CGPoint(x: rect.minX + r, y: rect.maxY))
        path.addQuadCurve(to: CGPoint(x: rect.minX, y: rect.maxY - r), control: CGPoint(x: rect.minX, y: rect.maxY))
        path.closeSubpath()
        return path
    }
}

/// The whole outline of a basket (mouth and body): the vàng hoè layer behind a lit basket.
struct SortBasketOutline: Shape {
    let dip: CGFloat
    var corner: CGFloat = SortBasketLook.corner

    func path(in rect: CGRect) -> Path {
        var path = Path()
        let w = rect.width, k: CGFloat = 0.5523
        let r = min(corner, w / 2)
        path.move(to: CGPoint(x: rect.minX, y: rect.minY + dip))
        path.addCurve(to: CGPoint(x: rect.minX + w / 2, y: rect.minY),
                      control1: CGPoint(x: rect.minX, y: rect.minY + dip - k * dip),
                      control2: CGPoint(x: rect.minX + w / 2 - k * w / 2, y: rect.minY))
        path.addCurve(to: CGPoint(x: rect.maxX, y: rect.minY + dip),
                      control1: CGPoint(x: rect.minX + w / 2 + k * w / 2, y: rect.minY),
                      control2: CGPoint(x: rect.maxX, y: rect.minY + dip - k * dip))
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY - r))
        path.addQuadCurve(to: CGPoint(x: rect.maxX - r, y: rect.maxY), control: CGPoint(x: rect.maxX, y: rect.maxY))
        path.addLine(to: CGPoint(x: rect.minX + r, y: rect.maxY))
        path.addQuadCurve(to: CGPoint(x: rect.minX, y: rect.maxY - r), control: CGPoint(x: rect.minX, y: rect.maxY))
        path.closeSubpath()
        return path
    }
}

/// Sizes of a basket (designer 27/11 §1, §2, §4, §8; SK-079 B designer 28–29/11 §2 for Discoverer).
struct SortBasketLook: Equatable {
    var height: CGFloat
    var dip: CGFloat
    /// The sample photo's height.
    var photo: CGFloat
    var disc: CGFloat
    var nameStyle: Tokens.Typography
    /// Two lines of the name, always kept so every basket is as high.
    var nameHeight: CGFloat
    var nameGap: CGFloat
    var bottomInset: CGFloat
    /// Bottom corners: Explorer 20, Discoverer 10 (`radius.discoverer`).
    var corner: CGFloat = SortBasketLook.corner
    /// SK-079 B: the `<colour>_deep` front rim under the mouth (Discoverer 8; Explorer none).
    var rim: CGFloat = 0
    /// From the mouth's middle line to the photo's paper.
    var photoTop: CGFloat = SortBasketLook.photoTopExplorer
    var photoPaper: CGFloat = SortBasketLook.photoPaperExplorer
    var photoPaperRadius: CGFloat = SortBasketLook.photoPaperRadiusExplorer
    var photoRadius: CGFloat = SortBasketLook.photoRadiusExplorer
    var sideInset: CGFloat = SortBasketLook.sideInsetExplorer
    var band: CGFloat = SortBasketLook.band
    /// The discs' top is this much above the basket's top.
    var discLift: CGFloat = SortBasketLook.discLiftExplorer
    /// SK-079 B: the Vietnamese name's style under the English one (Discoverer "Cả hai").
    var secondNameStyle: Tokens.Typography? = nil

    static let corner: CGFloat = 20
    static let photoTopExplorer: CGFloat = 6
    static let sideInsetExplorer: CGFloat = 8
    static let photoPaperExplorer: CGFloat = 4
    static let photoPaperRadiusExplorer: CGFloat = 12
    static let photoRadiusExplorer: CGFloat = 8
    static let band: CGFloat = 34
    static let bandOpacity: Double = 0.08
    static let discRing: CGFloat = 3
    static let discLiftExplorer: CGFloat = 4
    static let discOverlap: CGFloat = 14
    static let discOverlapDense: CGFloat = 22
    static let denseDiscCount = 4
    /// Between the English and the Vietnamese name.
    static let namesGap: CGFloat = 2
    /// Between baskets on the screen's row; the small baskets of the big view: 8 (iPad 12).
    static let gap: CGFloat = 10
    static let miniGap: CGFloat = 8
    static let miniGapRegular: CGFloat = 12
    /// A hint lights one basket; the others fade to this (designer: the vàng hoè layer does not
    /// show on a vàng hoè basket).
    static let dimmedOpacity: Double = 0.4
    static let dimDuration: Double = 0.16
    /// The lit basket's single bounce.
    static let bounceDuration: Double = 0.38
    /// The holes on the shelf fade when the last card is in.
    static let holesFade: Double = 0.16
    /// The new disc's lá tre ring.
    static let newRing: Double = 0.9
    /// The discs make room for a card on its way in.
    static let discShift: Double = 0.24

    /// The row of baskets on the screen: 3 baskets 109 × 174, 2 baskets 169 × 190; iPad 173 × 244.
    static func screen(groupCount: Int, isRegular: Bool) -> SortBasketLook {
        if isRegular {
            return SortBasketLook(height: 244, dip: 22, photo: 120, disc: 56, nameStyle: Tokens.Typography.buttonS,
                                  nameHeight: 46, nameGap: 8, bottomInset: 12)
        }
        if groupCount <= 2 {
            return SortBasketLook(height: 190, dip: 18, photo: 90, disc: 48, nameStyle: Tokens.Typography.label,
                                  nameHeight: 36, nameGap: 6, bottomInset: 10)
        }
        return SortBasketLook(height: 174, dip: 18, photo: 74, disc: 48, nameStyle: Tokens.Typography.label,
                              nameHeight: 36, nameGap: 6, bottomInset: 10)
    }

    /// The small baskets of the big view (≈ 104 × 130, photo 50; iPad photo 80).
    static func mini(isRegular: Bool) -> SortBasketLook {
        SortBasketLook(height: isRegular ? 166 : 130, dip: 12, photo: isRegular ? 80 : 50, disc: 0,
                       nameStyle: Tokens.Typography.label, nameHeight: 36, nameGap: 4, bottomInset: 8)
    }

    // MARK: Discoverer (SK-079 B)

    /// Discoverer names (designer §2): "Cả hai" EN Phudu 15/1.13 then VI Be Vietnam Pro 12/1.22
    /// semibold; one language Phudu 16/1.13. iPad: EN 19 (`button_s`), VI 14.
    static func discovererName(both: Bool, isRegular: Bool) -> Tokens.Typography {
        let base = isRegular ? Tokens.Typography.buttonS : Tokens.Typography.label
        let size: CGFloat = isRegular ? base.size : (both ? base.size : base.size + 1)
        return Tokens.Typography(family: base.family, size: size, weight: base.weight, lineHeight: 1.13,
                                 letterSpacing: base.letterSpacing, textCase: base.textCase)
    }

    static func discovererSecondName(isRegular: Bool) -> Tokens.Typography {
        Tokens.Typography(family: Tokens.FontFamily.text, size: isRegular ? 14 : 12, weight: Tokens.FontWeight.textSemibold,
                          lineHeight: 1.22, letterSpacing: 0, textCase: nil)
    }

    /// The row of baskets, `height` from `DiscovererSortLayout` (iPhone 110 × 210: mouth 26, photo
    /// paper 96 × 84 at y 30, names y 120–186; iPad 175 × 280, photo up to 132, names 80).
    static func discoverer(height: CGFloat, both: Bool, isRegular: Bool) -> SortBasketLook {
        let dip: CGFloat = 13
        let paper: CGFloat = 3
        let nameHeight: CGFloat = isRegular ? 80 : 66
        let bottomInset: CGFloat = isRegular ? 26 : 24
        let photoTop: CGFloat = 30 - dip
        let nameGap: CGFloat = 6
        let photo = max(0, height - (dip + photoTop) - 2 * paper - nameGap - nameHeight - bottomInset)
        return SortBasketLook(
            height: height, dip: dip, photo: photo, disc: isRegular ? 48 : 40,
            nameStyle: discovererName(both: both, isRegular: isRegular), nameHeight: nameHeight, nameGap: nameGap,
            bottomInset: bottomInset, corner: Tokens.Radius.discoverer, rim: 8, photoTop: photoTop, photoPaper: paper,
            photoPaperRadius: 8, photoRadius: 6, sideInset: 7, band: 26, discLift: 8,
            secondNameStyle: both ? discovererSecondName(isRegular: isRegular) : nil
        )
    }

    /// The small baskets of the big view (designer §4: ≈ 104 × 150, photo 52, EN 14 / VI 12;
    /// iPad photo 80). "Cả hai": the names take 64 so two lines of each fit (58 cut the English
    /// name of "Think and remember" on iPhone 16, 29/11).
    static func discovererMini(both: Bool, isRegular: Bool) -> SortBasketLook {
        let name = Tokens.Typography(family: Tokens.FontFamily.display, size: 14, weight: Tokens.FontWeight.displayBold,
                                     lineHeight: 1.12, letterSpacing: 0, textCase: Tokens.Typography.label.textCase)
        return SortBasketLook(
            height: isRegular ? 180 : 150, dip: 9, photo: isRegular ? 80 : 52, disc: 0, nameStyle: name,
            nameHeight: both ? 64 : 58, nameGap: 4, bottomInset: 6, corner: Tokens.Radius.discoverer, rim: 6, photoTop: 4,
            photoPaper: 3, photoPaperRadius: 7, photoRadius: 5, sideInset: 8, band: 20, discLift: 0,
            secondNameStyle: both ? discovererSecondName(isRegular: false) : nil
        )
    }
}

/// SK-090 (2, designer 01/12): a disc that a card became at the end of its flight shows at once,
/// full size; the flight already shrank the card to the disc, so a `pop` from 0.4 read as a second
/// landing. A card that went in without a flight (no frames yet) still pops in.
struct DiscArrival: ViewModifier {
    let flew: Bool

    func body(content: Content) -> some View {
        if flew {
            content
        } else {
            content.motion(Tokens.Motion.Preset.pop)
        }
    }
}
