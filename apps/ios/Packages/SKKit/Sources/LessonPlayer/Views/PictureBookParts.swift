import ContentModel
import DesignSystem
import Profiles
import SwiftUI

// SK-043 · hướng A "Sách tranh" (Duy 13/11): one idea per screen, big pictures, text only as a
// subtitle with a speaker. Design: design/play-ui/options/lesson-less-text/A-final.html. Shared
// pieces; the Explorer screens use them first (test topic *Gọi tên và nhóm động vật*),
// Discoverer follows in a later round.

/// Canvas sizes of the picture-book screens with no token.
enum PictureBookMetrics {
    /// Explorer · Học: the page picture (`322 × 380`, the only part that grows or shrinks).
    static let pagePictureMax: CGFloat = 380
    /// Discoverer A2 · Học (`learn-2`): the picture up to `440` (the sentence is under it).
    static let pagePictureMaxDiscoverer: CGFloat = 440
    /// Discoverer A2 · Từ mới (`learn-words`): the word's picture (`150 × 124`).
    static let wordPicture: CGFloat = 104
    static let pagePictureMin: CGFloat = 180
    /// Explorer · Chơi: a shelf cell (`110 × 96`), three columns; iPad four columns of `124`.
    static let shelfPicture: CGFloat = 96
    static let shelfColumns = 3
    static let shelfPictureRegular: CGFloat = 124
    static let shelfColumnsRegular = 4
    /// Explorer · Chơi: the group chips (`height: 40px`, dot `16`).
    static let chipHeight: CGFloat = 40
    static let chipDot: CGFloat = 16
    /// Explorer order: the number tag on a filled place (`24 × 24`).
    static let orderTag: CGFloat = 24
    /// Page dots (`10 × 10`, current `22 × 10`).
    static let pageDot: CGFloat = 10
    static let pageDotCurrent: CGFloat = 22
}

/// Explorer header (SK-043 Explorer-A, "header bước giữ như SK-040"): back and the four step
/// squares, no title (the child does not read it; the voice says what to do).
///
/// Discoverer A2 (SK-043, Duy 14/11): the same header, without the "VI" switch ("Cả hai" prints
/// English only; Vietnamese is on the speakers' "VI" button).
struct ExplorerStepHeader: View {
    let session: LessonSession
    let backLabel: Text
    let onBack: () -> Void
    /// SK-079 B (designer §1): Discoverer Chơi shows the game's XP (`xp_game_complete`) on the
    /// right in place of the empty slot; it stamps once when the last card is in (`playDone`).
    var playXP: Int? = nil
    var playDone = false
    /// SK-112 (designer quyết định 11): Học Discoverer on iPad prints the lesson's title after the
    /// back button; the step squares then sit on the right.
    var title: String? = nil
    @Environment(\.ageGroup) private var ageGroup
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        if metrics.ipadZones != nil {
            ipadBody
        } else {
            phoneBody
        }
    }

    /// SK-112 T2a (canvas `header()` / `steps()`): back, the title (Học Discoverer) or room, then
    /// the step squares with their names on the right, and the XP chip (Chơi Discoverer).
    private var ipadBody: some View {
        HStack(spacing: Tokens.Space.s16) {
            PaperIconButton(.arrowBack, accessibilityLabel: backLabel, action: onBack)
                .accessibilityIdentifier("lesson.back")
            Group {
                if let title {
                    Text(verbatim: title)
                        .typography(Tokens.Typography.titleS)
                        .lineLimit(2)
                        .accessibilityAddTraits(.isHeader)
                        .accessibilityIdentifier("lesson.title")
                } else {
                    Color.clear.frame(height: 1).accessibilityHidden(true)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            if session.isExplorer {
                SecondLanguageSwitch(session: session)
            }
            IPadStepSquares(phases: session.phases, current: session.phaseIndex)
            if let playXP {
                Group {
                    if playDone {
                        PlayXPChip(xp: playXP, height: PlayXPChip.heightIPad).motion(Tokens.Motion.Preset.stamp)
                    } else {
                        PlayXPChip(xp: playXP, height: PlayXPChip.heightIPad)
                    }
                }
                .padding(.leading, Tokens.Space.s8)
            }
        }
        .frame(height: IPadMetrics.header(explorer: session.isExplorer))
    }

    private var phoneBody: some View {
        HStack(spacing: Tokens.Space.s12) {
            PaperIconButton(.arrowBack, accessibilityLabel: backLabel, action: onBack)
                .accessibilityIdentifier("lesson.back")
            if let title {
                Text(verbatim: title)
                    .typography(Tokens.Typography.titleS)
                    .lineLimit(2)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("lesson.title")
                StepSquaresPlain(phases: session.phases, current: session.phaseIndex)
            } else {
                StepSquaresPlain(phases: session.phases, current: session.phaseIndex)
                    .frame(maxWidth: .infinity)
            }
            if session.isExplorer {
                SecondLanguageSwitch(session: session)
            }
            if let playXP {
                if playDone {
                    PlayXPChip(xp: playXP).motion(Tokens.Motion.Preset.stamp)
                } else {
                    PlayXPChip(xp: playXP)
                }
            } else {
                Color.clear.frame(width: ageGroup.touchTarget, height: 1)
            }
        }
    }
}

/// SK-079 B (canvas `Discoverer-Play-Sort`, header): "+10 XP" on a paper tag (40 high, `tag`
/// corners, `paper_2`), the star in vàng hoè. Not a button.
struct PlayXPChip: View {
    let xp: Int
    var height: CGFloat = PlayXPChip.height

    var body: some View {
        HStack(spacing: Tokens.Space.s4) {
            PaperIconView(.star, size: PaperMetrics.headerChipIcon, color: Tokens.Role.stateCurrent)
            Text("lesson.xp_plus \(xp)", bundle: .main)
                .typography(Tokens.Typography.number, fixedBox: true)
                .foregroundStyle(Tokens.Role.textPrimary)
                .lineLimit(1)
                .fixedSize()
        }
        .padding(.leading, Tokens.Space.s8)
        .padding(.trailing, Tokens.Space.s10)
        .frame(height: height)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text("lesson.play.xp_chip_a11y \(xp)", bundle: .main))
        .accessibilityIdentifier("lesson.play.xp")
    }

    static let height: CGFloat = 40
    /// SK-112 C (canvas `xp_chip`): `56` high on iPad.
    static let heightIPad: CGFloat = 56
}

/// The steps as packed squares, no names (Explorer): four, or three when the lesson has no Chơi
/// (SK-078).
struct StepSquaresPlain: View {
    let phases: [LessonSession.Phase]
    let current: Int

    private static func label(_ phase: LessonSession.Phase) -> LocalizedStringKey {
        switch phase {
        case .warmup: "lesson.step.warmup"
        case .learn: "lesson.step.learn"
        case .play: "lesson.step.play"
        case .quiz: "lesson.step.quiz"
        }
    }

    var body: some View {
        let shown = phases.isEmpty ? [LessonSession.Phase.quiz] : phases
        let index = min(max(current, 0), shown.count - 1)
        ProgressSquares(
            count: shown.count, current: index,
            accessibilityLabel: Text("lesson.step_a11y \(index + 1) \(shown.count) \(Text(Self.label(shown[index])))")
        )
        .accessibilityIdentifier("lesson.steps")
    }
}

/// The page bar of the picture book: one small piece per page in its colour, the current one long.
struct PageBar: View {
    let colors: [Color]
    let current: Int

    var body: some View {
        HStack(spacing: Tokens.Space.s6) {
            ForEach(colors.indices, id: \.self) { index in
                RoundedRectangle(cornerRadius: Tokens.Radius.bar, style: .continuous)
                    .fill(index <= current ? colors[index] : Tokens.Role.surfaceInactive)
                    .frame(width: index == current ? PictureBookMetrics.pageDotCurrent : PictureBookMetrics.pageDot, height: PictureBookMetrics.pageDot)
            }
            Text(verbatim: "\(current + 1)/\(colors.count)")
                .typography(Tokens.Typography.captionS, fixedBox: true)
                .foregroundStyle(Tokens.Role.textSecondary)
                .padding(.leading, Tokens.Space.s4)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text("lesson.learn.page_a11y \(current + 1) \(colors.count)"))
        // SK-060 (finding 3): a page count read aloud, not a control (no hit-region audit).
        .accessibilityAddTraits(.isStaticText)
        .accessibilityIdentifier("lesson.learn.page")
    }
}

/// The mascot saying an app line (string catalog, no clip yet): the bubble only.
struct ExplorerAppLineRow: View {
    let line: LocalizedStringKey

    var body: some View {
        HStack(alignment: .center, spacing: Tokens.Space.s8) {
            Image(ExplorerMood.talk.imageName, bundle: .main)
                .resizable()
                .scaledToFit()
                .frame(width: ExplorerMetrics.mascot, height: ExplorerMetrics.mascot)
                .paperDropShadow(Tokens.Shadow.dropTag)
                .accessibilityHidden(true)
            Text(line)
                .typography(Tokens.Typography.itemTitle)
                .fixedSize(horizontal: false, vertical: true)
                .padding(EdgeInsets(top: Tokens.Space.s12, leading: Tokens.Space.s14, bottom: Tokens.Space.s12, trailing: Tokens.Space.s14))
                .frame(maxWidth: .infinity, minHeight: ExplorerMetrics.bubbleMinHeight, alignment: .leading)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: UnevenRoundedRectangle(
                    topLeadingRadius: Tokens.Radius.explorer, bottomLeadingRadius: Tokens.Radius.bubbleTail,
                    bottomTrailingRadius: Tokens.Radius.explorer, topTrailingRadius: Tokens.Radius.explorer, style: .continuous
                ))
        }
    }
}
