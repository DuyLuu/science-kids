import ContentModel
import DesignSystem
import Profiles
import SwiftUI

/// The lines of the one-basket bubble (designer 28–29/11 §1): EN 18 bold; VI 14 under it in
/// "Cả hai". Each prints whole (SK-164: no line limit, the row grows to the longest line). With a basket's name (`pickGroup`), the name stands
/// first on a slip in the basket's colour, in the same flow as the line (canvas: inline slip),
/// and the VI line starts with the VI name.
///
/// SK-164: one view for the bubble drawn and for the rows measured to set the message row's
/// height (`OneBasketSortStep.messageMeasures`, `OneBasketBubbleFitTests`), so both always agree.
struct OneBasketBubbleText: View {
    enum Which: Sendable { case first, second }

    let line: LessonSession.SortLine
    let mode: LanguageMode
    let showsSecond: Bool
    /// `pick_group`, said after the open basket's name (the string catalog; tests pass theirs).
    var pickGroup: Spoken = SortAppLine.pickGroup()
    /// DEBUG (`-SKPlayProbe YES`): measure each line as drawn against its whole height.
    var probes = false
    var onMeasure: ((Which, OneBasketLineMeasure) -> Void)? = nil

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            firstText(drawn: true)
                #if DEBUG
                .background { if probes { OneBasketLineProbe(whole: firstText(drawn: false)) { onMeasure?(.first, $0) } } }
                #endif
                .layoutPriority(1)
            if showsSecond {
                secondText(drawn: true)
                    #if DEBUG
                    .background { if probes { OneBasketLineProbe(whole: secondText(drawn: false)) { onMeasure?(.second, $0) } } }
                    #endif
            }
        }
        .multilineTextAlignment(.leading)
    }

    private var spoken: Spoken {
        switch line {
        case .pickGroup: pickGroup
        case .line(let spoken): spoken
        }
    }

    private var group: SortGroup? {
        if case .pickGroup(let group) = line { return group }
        return nil
    }

    /// The EN line (VI in "Tiếng Việt trước"): as drawn (`drawn`), or whole (no shrink: what the
    /// probe measures it against). SK-164 (tester lượt máy 11/12 #2, #3): no line limit. The
    /// message row is as tall as the screen's longest line, measured with this same view, so a
    /// limit could only cut: VI in the first line's size (18 bold, "Tiếng Việt trước") needs 4
    /// lines for the hint on iPhone 16/16e, 5 in Slide Over. The row bounds the bubble instead.
    func firstText(drawn: Bool) -> some View {
        Text(Self.firstLine(spoken, name: group, mode: mode))
            .typography(OneBasketMetrics.firstLine)
            .foregroundStyle(Tokens.Role.textPrimary)
            .minimumScaleFactor(drawn ? PlayLayout.minimumScale : 1)
    }

    /// The second language's line, as drawn or whole.
    func secondText(drawn: Bool) -> some View {
        Text(verbatim: Self.secondLine(spoken, name: group, mode: mode))
            .typography(OneBasketMetrics.secondLine)
            .foregroundStyle(Tokens.Role.textSecondary)
            .minimumScaleFactor(drawn ? PlayLayout.minimumScale : 1)
    }

    static func firstLine(_ spoken: Spoken, name group: SortGroup?, mode: LanguageMode) -> AttributedString {
        var line = AttributedString(mode.sentence(spoken))
        guard let group else { return line }
        var slip = AttributedString("\u{2009}\(mode.sentence(group.label))\u{2009}")
        slip.font = SKFont.font(OneBasketMetrics.chip)
        slip.foregroundColor = group.color.textColor
        slip.backgroundColor = group.color.color
        line = slip + AttributedString(" ") + line
        return line
    }

    static func secondLine(_ spoken: Spoken, name group: SortGroup?, mode: LanguageMode) -> String {
        [group.map { "\(mode.secondSentence($0.label))." }, mode.secondSentence(spoken)].compactMap { $0 }.joined(separator: " ")
    }
}

/// SK-164: the message row as it lays out one line (the mascot's room, the gap, the bubble's
/// lines and paddings) at the row's width, at its own height: the row's need for that line.
struct OneBasketMeasuredRow: View {
    let line: LessonSession.SortLine
    let mode: LanguageMode
    let showsSecond: Bool
    let ipad: Bool
    var pickGroup: Spoken = SortAppLine.pickGroup()
    /// DEBUG probe (`-SKPlayProbe YES`): each line of this row as drawn against its whole height.
    var probes = false
    var onMeasure: ((OneBasketBubbleText.Which, OneBasketLineMeasure) -> Void)? = nil

    var body: some View {
        HStack(alignment: .top, spacing: Tokens.Space.s6) {
            Color.clear.frame(width: OneBasketLayout.mascot, height: 1)
            OneBasketBubbleText(line: line, mode: mode, showsSecond: showsSecond, pickGroup: pickGroup, probes: probes, onMeasure: onMeasure)
                .padding(OneBasketMetrics.bubbleInsets(ipad: ipad))
                .frame(maxWidth: .infinity, alignment: .leading)
                .fixedSize(horizontal: false, vertical: true)
        }
    }
}

extension LessonSession.SortLine {
    /// SK-164: every line the one-basket bubble can show for `sort`: each basket's name with
    /// `pick_group`, each card's name (in) and `feedback` (wrong), `group_done`, `messages.done`,
    /// the two hint lines. `appLine` reads an app line by its catalog key.
    static func all(in sort: SortIntoGroups, appLine: (String) -> Spoken = { SortAppLine.spoken($0) }) -> [Self] {
        var lines: [Self] = sort.groups.map { .pickGroup($0) }
        lines += sort.items.map { .line($0.label) }
        lines += sort.items.compactMap { $0.feedback.map(Self.line) }
        lines += [.line(appLine(SortAppLine.groupDoneKey)), .line(sort.messages.done)]
        lines += [PlayHintState.Line.first, .again].map { Self.line(appLine(SortAppLine.hintKey($0))) }
        return lines
    }
}

/// SK-164 probe: a bubble line's height as drawn (`shown`) against the height it needs whole at
/// 1.0 with no line limit (`needs`), and at 0.85 (`needs85`: the line laid out at 1.0 in
/// `width / 0.85`, times 0.85). `whole`: nothing cut and nothing shrunk.
struct OneBasketLineMeasure: Equatable, Sendable {
    var shown: CGFloat
    var needs: CGFloat
    var needs85: CGFloat
    var fits: Bool { needs <= shown + 1 }
    var fits85: Bool { fits || needs85 <= shown + 1 }

    /// `whole|cut;fit85=whole|cut;second=<bool>;shown=<pt>;needs=<pt>` (as the SK-116 bubble probe).
    func value(second: Bool) -> String {
        "\(fits ? "whole" : "cut");fit85=\(fits85 ? "whole" : "cut");second=\(second)"
            + ";shown=\(Int(shown.rounded()));needs=\(Int(needs.rounded(.up)))"
    }
}

#if DEBUG
/// Sits behind a bubble line: reads the line's drawn size, and lays out hidden copies of the
/// whole line (no line limit, no shrink) at its width and at `width / 0.85`.
struct OneBasketLineProbe<Line: View>: View {
    let whole: Line
    let report: (OneBasketLineMeasure) -> Void
    @State private var heights: [Int: CGFloat] = [:]

    var body: some View {
        GeometryReader { proxy in
            let size = proxy.size
            ZStack(alignment: .topLeading) {
                measured(width: size.width, slot: 1)
                measured(width: size.width / PlayLayout.minimumScale, slot: 2)
            }
            .frame(width: 1, height: 1, alignment: .topLeading)
            .clipped()
            .hidden()
            .onChange(of: size.height, initial: true) { _, height in note(0, height) }
        }
        .accessibilityHidden(true)
        .allowsHitTesting(false)
    }

    private func measured(width: CGFloat, slot: Int) -> some View {
        whole
            .fixedSize(horizontal: false, vertical: true)
            .frame(width: width, alignment: .leading)
            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { note(slot, $0) }
    }

    private func note(_ slot: Int, _ height: CGFloat) {
        heights[slot] = height
        guard let shown = heights[0], let needs = heights[1], let wide = heights[2] else { return }
        report(OneBasketLineMeasure(shown: shown, needs: needs, needs85: wide * PlayLayout.minimumScale))
    }
}
#endif
