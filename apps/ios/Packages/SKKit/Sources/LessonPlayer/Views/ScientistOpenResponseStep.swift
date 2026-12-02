import AudioKit
import ContentModel
import DesignSystem
import LessonEngine
import Profiles
import SwiftUI

/// Câu hỏi mở (SK-101, canvas `Scientist-OpenResponse`, `-iPad-Portrait`, `-iPad-Landscape`, note
/// `sk101OpenResponse`), the last question of the quiz, after the 6.
///
/// - Nghĩ: "Câu hỏi mở · không chấm điểm" (picture, question, speaker), "Gợi ý nghĩ", the folded
///   note "Nói to câu trả lời của em cho người lớn nghe", and "Xem câu trả lời mẫu" (never waits).
/// - Câu mẫu (`rise`): the model answer with its speaker, "Em đã nghĩ tới ý nào?", the "+XP" chip
///   (`pop`, fixed, whatever is marked), 2–3 ideas the child ticks (`stamp`); "Tiếp" works with 0.
///   Designer lượt 3 (fits 844 with VI on): the phone's question card drops its picture and its
///   speaker (the speaker is on Nghĩ), idea rows 48; iPad portrait drops the question's picture.
/// - No text box, no recording, no photo. Kept on the device: `revealed` and the number of ideas
///   ticked (for Tổng kết); not in the stars (D6).
struct ScientistOpenResponseStep: View {
    let session: LessonSession
    let open: OpenResponse
    let heading: LessonHeading
    let onBack: () -> Void

    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.speechPlayer) private var speech
    @ReducedMotion private var reduced

    private var mode: LanguageMode { session.languageMode }
    private var showsVI: Bool { session.scientistShowsVI }
    private var revealed: Bool { session.openRevealed }

    var body: some View {
        ScientistScreen {
            ScientistHeader(session: session, heading: heading, onBack: onBack) { counter }
        } content: {
            if let zones = metrics.ipadZones {
                IPadZonesStack(zones: zones) {
                    questionCard
                    if !revealed { thinking }
                } content: {
                    if revealed {
                        answer
                    } else {
                        answerPlaceholder
                    }
                }
            } else {
                VStack(alignment: .leading, spacing: Tokens.Space.s16) {
                    questionCard
                    if revealed { answer } else { thinking }
                }
            }
        } bottom: {
            ScientistBottomRow {
                EmptyView()
            } main: {
                if revealed {
                    ScientistMainButton("lesson.open.next") { session.advance() }
                        .accessibilityLabel(Text("lesson.open.next_a11y"))
                        .accessibilityIdentifier("lesson.open.next")
                } else {
                    ScientistMainButton("lesson.open.reveal", icon: nil) {
                        speech?.stop()
                        withAnimation(reduced ? nil : .easeOut(duration: Tokens.Motion.Preset.rise.duration)) { session.revealOpenAnswer() }
                    }
                    .accessibilityIdentifier("lesson.open.reveal")
                }
            }
        }
    }

    /// Canvas: the six quiz squares (giấy lõm sẫm, no right or wrong colours) and a vàng hoè
    /// circle for the open question.
    private var counter: some View {
        HStack(spacing: PaperMetrics.progressGap) {
            ForEach(0..<session.quizItems.count, id: \.self) { _ in
                RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous)
                    .fill(Tokens.Palette.giayLomDeep)
                    .frame(width: PaperMetrics.progressSquare, height: PaperMetrics.progressSquare)
            }
            Circle()
                .fill(Tokens.Role.stateCurrent)
                .frame(width: PaperMetrics.progressSquare, height: PaperMetrics.progressSquare)
            Text("lesson.open.counter_caption")
                .typography(Tokens.Typography.captionS, fixedBox: true)
                .foregroundStyle(Tokens.Role.textSecondary)
                .lineLimit(1)
                .padding(.leading, Tokens.Space.s4)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text("lesson.open.counter_a11y \(session.quizItems.count)"))
        .accessibilityIdentifier("lesson.progress")
    }

    private var questionCard: some View {
        FolderCard(tab: Text("lesson.open.tab")) {
            // Once the answer shows, the phone and iPad portrait drop the picture (fits with VI on).
            if open.image != nil, !revealed || metrics.ipadZones == .landscape {
                let side = ScientistMetrics.openPicture(regular: metrics.ipadZones != nil)
                ContentPicture(image: open.image, color: nil, size: side, box: .fillWidth)
                    .frame(maxWidth: .infinity)
                    .frame(height: side)
                    .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.scientist, style: .continuous))
            }
            ScientistLine(spoken: open.prompt, mode: mode, showsSecond: showsVI,
                          style: revealed && metrics.ipadZones == nil ? Tokens.Typography.itemTitle : Tokens.Typography.sentence,
                          listen: revealed && metrics.ipadZones == nil ? nil : session.utterance("open.prompt", open.prompt),
                          listenLabel: "lesson.open.listen",
                          identifier: "lesson.open.prompt")
        }
        .accessibilityIdentifier("lesson.open.question")
    }

    private var thinking: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s12) {
            if !open.hints.isEmpty {
                Text("lesson.open.hints")
                    .typography(Tokens.Typography.eyebrow)
                    .accessibilityAddTraits(.isHeader)
                ForEach(Array(open.hints.enumerated()), id: \.offset) { index, hint in
                    HStack(alignment: .top, spacing: Tokens.Space.s8) {
                        Circle()
                            .fill(Tokens.Role.textAccent)
                            .frame(width: Tokens.Space.s8, height: Tokens.Space.s8)
                            .padding(.top, Tokens.Space.s8)
                            .accessibilityHidden(true)
                        ScientistLine(spoken: hint, mode: mode, showsSecond: showsVI, style: Tokens.Typography.bodyStrong,
                                      listen: session.utterance("open.hint.\(index)", hint))
                    }
                    .padding(Tokens.Space.s10)
                    .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
                    .accessibilityIdentifier("lesson.open.hint.\(index + 1)")
                }
            }
            // The folded-corner note (canvas): say the answer to a grown-up; nothing is recorded.
            Text("lesson.open.say_aloud")
                .typography(Tokens.Typography.bodyStrong)
                .fixedSize(horizontal: false, vertical: true)
                .padding(EdgeInsets(top: Tokens.Space.s14, leading: Tokens.Space.s16, bottom: Tokens.Space.s14, trailing: Tokens.Space.s24))
                .frame(maxWidth: .infinity, alignment: .leading)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: FoldCornerShape())
                .accessibilityIdentifier("lesson.open.say_aloud")
        }
    }

    /// iPad: the answer's place, kept by a sunken sheet so opening it does not push the layout.
    private var answerPlaceholder: some View {
        VStack(spacing: Tokens.Space.s10) {
            PaperIconView(.book, size: PaperMetrics.iconSize, color: Tokens.Role.textSecondary)
            Text("lesson.open.placeholder")
                .typography(Tokens.Typography.bodyStrong)
                .foregroundStyle(Tokens.Role.textSecondary)
                .multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity, minHeight: ScientistMetrics.answerPlaceholder)
        .paperSurface(Tokens.Role.surfaceInactive, shadow: Tokens.Shadow.sunken, cornerRadius: Tokens.Shape.folderCorner)
        .accessibilityElement(children: .combine)
    }

    private var answer: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s12) {
            FolderCard(tab: Text("lesson.open.sample_tab")) {
                ScientistLine(spoken: open.sampleAnswer, mode: mode, showsSecond: showsVI,
                              listen: session.utterance("open.sample", open.sampleAnswer), listenLabel: "lesson.open.sample_listen",
                              identifier: "lesson.open.sample")
            }
            .accessibilityLabel(Text("lesson.open.sample_a11y"))
            HStack(alignment: .center, spacing: Tokens.Space.s10) {
                Text("lesson.open.points_title")
                    .typography(Tokens.Typography.bodyStrong)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: .infinity, alignment: .leading)
                if let xp = session.openResponseXP {
                    PlayXPChip(xp: xp)
                        .motion(Tokens.Motion.Preset.pop)
                        .accessibilityLabel(Text("lesson.open.xp_a11y \(xp)"))
                        .accessibilityIdentifier("lesson.open.xp")
                }
            }
            VStack(spacing: Tokens.Space.s10) {
                ForEach(open.points, id: \.key) { point in
                    ScientistCheckRow(
                        checked: session.openChecked.contains(point.key),
                        label: Text(verbatim: mode.scientistLine(point.text)),
                        detail: showsVI ? Text(verbatim: mode.scientistSecond(point.text)) : nil,
                        minHeight: metrics.ipadZones != nil ? Tokens.Layout.Scientist.optionRowMinHeight : Tokens.TouchTarget.scientist,
                        identifier: "lesson.open.point.\(point.key)"
                    ) {
                        session.toggleOpenPoint(point.key)
                    }
                }
            }
            .accessibilityElement(children: .contain)
            .accessibilityLabel(Text("lesson.open.points_group"))
            if metrics.ipadZones != nil {
                let checked = session.openChecked.count
                Group {
                    if checked > 0 {
                        Text("lesson.open.feedback \(checked) \(open.points.count)")
                    } else {
                        Text("lesson.open.feedback_none")
                    }
                }
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .accessibilityIdentifier("lesson.open.feedback")
            }
        }
        .motion(Tokens.Motion.Preset.rise)
    }
}
