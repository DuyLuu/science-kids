import ContentModel
import DesignSystem
import SwiftUI

// SK-183: the pieces the deletion, merge and profile screens share (designer decisions 15, 17).

/// The small glyph of a button that removes data, cut from paper (filled shapes, no outline).
enum DestructiveGlyph {
    case trash
    case archive

    func path(in rect: CGRect) -> Path {
        let u = rect.width / 24
        func r(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat) -> CGRect {
            CGRect(x: rect.minX + x * u, y: rect.minY + y * u, width: w * u, height: h * u)
        }
        switch self {
        case .trash:
            var body = Path()
            body.move(to: CGPoint(x: rect.minX + 5.5 * u, y: rect.minY + 8 * u))
            body.addLine(to: CGPoint(x: rect.minX + 18.5 * u, y: rect.minY + 8 * u))
            body.addLine(to: CGPoint(x: rect.minX + 17.2 * u, y: rect.minY + 21 * u))
            body.addLine(to: CGPoint(x: rect.minX + 6.8 * u, y: rect.minY + 21 * u))
            body.closeSubpath()
            let slots = Path(roundedRect: r(9, 10.5, 1.6, 8), cornerRadius: 0.8 * u)
                .union(Path(roundedRect: r(13.4, 10.5, 1.6, 8), cornerRadius: 0.8 * u))
            return Path(roundedRect: r(4, 4.6, 16, 2.4), cornerRadius: 1 * u)
                .union(Path(roundedRect: r(9.5, 2.6, 5, 2.6), cornerRadius: 1 * u))
                .union(body.subtracting(slots))
        case .archive:
            let slot = Path(roundedRect: r(9, 11, 6, 2), cornerRadius: 1 * u)
            return Path(roundedRect: r(3.5, 4, 17, 4.4), cornerRadius: 1 * u)
                .union(Path(roundedRect: r(5, 9.4, 14, 11), cornerRadius: 1.2 * u).subtracting(slot))
        }
    }
}

private struct GlyphShape: Shape {
    let glyph: DestructiveGlyph
    func path(in rect: CGRect) -> Path { glyph.path(in: rect) }
}

/// A button that removes data (decision 15): light paper, a gỉ đồng strip down its left edge, a
/// small glyph, the title in deep gỉ đồng; never đỏ son (that is the safe, default button). It sits
/// under the safe button. Disabled: giấy lõm, no strip.
struct DestructiveButton: View {
    let title: LocalizedStringKey
    var glyph: DestructiveGlyph? = .trash
    var identifier: String
    let action: () -> Void

    @Environment(\.isEnabled) private var isEnabled

    static let typography = Tokens.Typography(
        family: Tokens.FontFamily.display, size: 17, weight: Tokens.FontWeight.displayBold,
        lineHeight: 1.2, letterSpacing: 0, textCase: nil
    )
    static let minHeight: CGFloat = 52
    static let strip: CGFloat = 9

    var body: some View {
        Button(action: action) {
            HStack(spacing: Tokens.Space.s10) {
                if let glyph {
                    GlyphShape(glyph: glyph)
                        .fill(isEnabled ? Tokens.Palette.giDongDeep : Tokens.Role.textSecondary)
                        .frame(width: 20, height: 20)
                        .accessibilityHidden(true)
                }
                Text(title)
                    .typography(Self.typography)
                    .multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 0)
            }
            .foregroundStyle(isEnabled ? Tokens.Palette.giDongDeep : Tokens.Role.textSecondary)
            .padding(.leading, Self.strip + Tokens.Space.s14)
            .padding(.trailing, Tokens.Space.s16)
            .padding(.vertical, Tokens.Space.s10)
            .frame(maxWidth: .infinity, minHeight: Self.minHeight, alignment: .leading)
            .background(alignment: .leading) {
                if isEnabled {
                    Rectangle().fill(Tokens.Palette.giDong).frame(width: Self.strip)
                }
            }
            .background(isEnabled ? Tokens.Role.surfacePaper : Tokens.Role.surfaceInactive)
            .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.tag))
            .compositingGroup()
            .paperSurface(.clear, shadow: isEnabled ? Tokens.Shadow.paper2 : nil, cornerRadius: Tokens.Radius.tag)
            .contentShape(RoundedRectangle(cornerRadius: Tokens.Radius.tag))
        }
        .buttonStyle(.paperPress)
        .accessibilityIdentifier(identifier)
    }
}

/// "Đang xoá… / Đang lưu…": one gỉ đồng square nudging (the screen's one loop; off with reduce
/// motion), the line, and "keep the app open".
struct AccountBusyView: View {
    let title: LocalizedStringKey
    var identifier = "account.busy"

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            RoundedRectangle(cornerRadius: Tokens.Radius.tag)
                .fill(Tokens.Palette.giDong)
                .frame(width: 28, height: 28)
                .motion(Tokens.Motion.Preset.nudge)
                .accessibilityHidden(true)
            Text(title)
                .typography(Tokens.Typography.title)
                .accessibilityAddTraits(.isHeader)
                .accessibilityIdentifier(identifier)
            Text("account.busy.note")
                .typography(Tokens.Typography.body)
                .foregroundStyle(Tokens.Role.textSecondary)
                .fixedSize(horizontal: false, vertical: true)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .reveal(order: 0)
    }
}

/// A row of a profile on the grown-up screens: avatar, name, world · year.
struct AccountProfileRow<Trailing: View>: View {
    let name: String
    let avatar: String
    let detail: Text
    @ViewBuilder var trailing: Trailing

    var body: some View {
        HStack(spacing: Tokens.Space.s12) {
            AvatarArt(avatar: .of(avatar), size: AccountMetrics.rowAvatar)
            VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                Text(verbatim: name)
                    .typography(Tokens.Typography.itemTitle)
                detail
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
            }
            .accessibilityElement(children: .combine)
            Spacer(minLength: 0)
            trailing
        }
    }
}

/// The world name the parents read for an age group string (`merge.into.group`).
enum AgeGroupName {
    static func key(_ raw: String) -> LocalizedStringKey {
        WorldName.key(.init(rawValue: raw) ?? .discoverer)
    }

    /// The group's ages (`syllabus.md` mục 1): Explorer 5–7, Discoverer 7–9, Scientist 9–11.
    static func ages(_ raw: String) -> String {
        switch raw {
        case "explorer": "5–7"
        case "scientist": "9–11"
        default: "7–9"
        }
    }
}
