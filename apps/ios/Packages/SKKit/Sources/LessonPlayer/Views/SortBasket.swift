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
    /// The cards in the basket, in the order they went in (none on the small baskets).
    var cards: [SortItem] = []
    let look: SortBasketLook
    /// A card is dragged over this basket: the mouth turns vàng hoè nhạt.
    var mouthLit = false
    /// The card that just went in: its disc has a lá tre ring for a moment.
    var newCard: String?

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
        GeometryReader { proxy in
            let count = CGFloat(cards.count)
            let wanted = cards.count >= SortBasketLook.denseDiscCount ? SortBasketLook.discOverlapDense : SortBasketLook.discOverlap
            let room = count > 1 ? (proxy.size.width - look.disc) / (count - 1) - look.disc : 0
            let spacing = min(-wanted, room)
            HStack(spacing: spacing) {
                ForEach(cards, id: \.key) { card in
                    disc(card).motion(Tokens.Motion.Preset.pop)
                }
            }
            .frame(width: proxy.size.width)
            .offset(y: -SortBasketLook.discLift)
        }
        .frame(height: look.disc)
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
        let shape = SortBasketBody(dip: look.dip)
        return VStack(spacing: look.nameGap) {
            ContentPicture(image: group.image, color: nil, size: look.photo, box: .fillWidth)
                .clipShape(RoundedRectangle(cornerRadius: SortBasketLook.photoRadius, style: .continuous))
                .padding(SortBasketLook.photoPaper)
                .background(RoundedRectangle(cornerRadius: SortBasketLook.photoPaperRadius, style: .continuous).fill(Tokens.Role.surfacePaper))
            Text(verbatim: name)
                .typography(look.nameStyle, fixedBox: true)
                .foregroundStyle(group.color.textColor)
                .multilineTextAlignment(.center)
                .lineLimit(2)
                .minimumScaleFactor(PlayLayout.minimumScale)
                .frame(maxWidth: .infinity, minHeight: look.nameHeight, maxHeight: look.nameHeight)
        }
        .padding(.top, look.dip + SortBasketLook.photoTop)
        .padding(.horizontal, SortBasketLook.sideInset)
        .padding(.bottom, look.bottomInset)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .background {
            ZStack(alignment: .bottom) {
                shape.fill(group.color.color)
                Rectangle()
                    .fill(Tokens.Palette.thanTre.opacity(SortBasketLook.bandOpacity))
                    .frame(height: SortBasketLook.band)
                    .clipShape(shape)
            }
            .clipShape(shape)
            .paperDropShadow(Tokens.Shadow.dropSheet)
        }
        .clipShape(shape)
        .frame(height: look.height)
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

/// Sizes of a basket (designer 27/11 §1, §2, §4, §8).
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

    static let corner: CGFloat = 20
    static let photoTop: CGFloat = 6
    static let sideInset: CGFloat = 8
    static let photoPaper: CGFloat = 4
    static let photoPaperRadius: CGFloat = 12
    static let photoRadius: CGFloat = 8
    static let band: CGFloat = 34
    static let bandOpacity: Double = 0.08
    static let discRing: CGFloat = 3
    /// The discs' top is this much above the basket's top.
    static let discLift: CGFloat = 4
    static let discOverlap: CGFloat = 14
    static let discOverlapDense: CGFloat = 22
    static let denseDiscCount = 4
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
}
