import ContentModel
import DesignSystem
import SwiftUI
import UIKit

/// SK-101 D7: a paragraph of Đọc with its vocabulary words in bold on giấy lõm (vàng hoè while
/// its slip is open). Drawn by a read-only `UITextView` (TextKit 1), because SwiftUI `Text` can
/// neither tell where a word is nor widen its touch area:
///
/// - each word is a link, so VoiceOver lists the words in its Links rotor and reads the
///   paragraph as one text (D7);
/// - a tap anywhere on a word's line, from the line above's bottom to the line below's top and a
///   few points either side, opens that word (the touch area is widened to its line, never into
///   another word's);
/// - positions are UTF-16 offsets in `text.en` (`ReadTerm`, `NSRange`).
struct ReadingText: UIViewRepresentable {
    let text: String
    let terms: [ReadTerm]
    /// The word whose slip is open (vàng hoè).
    let openTerm: String?
    let style: Tokens.Typography
    let onTerm: (ReadTerm) -> Void

    /// Room either side of a word that still opens it.
    static let horizontalSlop: CGFloat = 6

    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> UITextView {
        let view = UITextView(usingTextLayoutManager: false)
        view.isEditable = false
        view.isScrollEnabled = false
        view.isSelectable = true
        view.backgroundColor = .clear
        view.textContainerInset = .zero
        view.textContainer.lineFragmentPadding = 0
        view.adjustsFontForContentSizeCategory = false
        view.dataDetectorTypes = []
        view.delegate = context.coordinator
        view.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        view.setContentHuggingPriority(.defaultHigh, for: .vertical)
        let tap = UITapGestureRecognizer(target: context.coordinator, action: #selector(Coordinator.tapped(_:)))
        tap.cancelsTouchesInView = false
        view.addGestureRecognizer(tap)
        view.accessibilityIdentifier = "lesson.read.text"
        return view
    }

    func updateUIView(_ view: UITextView, context: Context) {
        context.coordinator.terms = terms
        context.coordinator.onTerm = onTerm
        let size = SKFont.scaledSize(style.size, dynamicTypeSize: context.environment.dynamicTypeSize)
        let attributed = Self.attributed(text: text, terms: terms, openTerm: openTerm, style: style, size: size)
        // Half the line spacing above the first line and below the last, so their words get the
        // same widened area as the lines between (the area never reaches another line's).
        let half = Self.lineSpacing(style: style, size: size) / 2
        context.coordinator.halfSpacing = half
        if view.textContainerInset.top != half {
            view.textContainerInset = UIEdgeInsets(top: half, left: 0, bottom: half, right: 0)
        }
        if view.attributedText != attributed {
            view.attributedText = attributed
        }
        view.linkTextAttributes = [.foregroundColor: UIColor(Tokens.Role.textPrimary)]
        view.invalidateIntrinsicContentSize()
    }

    func sizeThatFits(_ proposal: ProposedViewSize, uiView: UITextView, context: Context) -> CGSize? {
        let width = proposal.width ?? uiView.bounds.width
        guard width > 0, width.isFinite else { return nil }
        let fitted = uiView.sizeThatFits(CGSize(width: width, height: .greatestFiniteMagnitude))
        return CGSize(width: width, height: ceil(fitted.height))
    }

    /// The paragraph's attributed text: the reading style, the words bold with a paper background
    /// and a link `skterm://<index>` (the index in `terms`).
    static func attributed(text: String, terms: [ReadTerm], openTerm: String?, style: Tokens.Typography, size: CGFloat) -> NSAttributedString {
        let font = SKFont.uiFont(style, size: size)
        let bold = SKFont.uiFont(Tokens.Typography(
            family: style.family, size: style.size, weight: Tokens.FontWeight.textBold,
            lineHeight: style.lineHeight, letterSpacing: style.letterSpacing, textCase: nil
        ), size: size)
        let paragraph = NSMutableParagraphStyle()
        paragraph.lineSpacing = lineSpacing(style: style, size: size)
        let result = NSMutableAttributedString(string: text, attributes: [
            .font: font,
            .foregroundColor: UIColor(Tokens.Role.textPrimary),
            .paragraphStyle: paragraph,
        ])
        let length = (text as NSString).length
        for (index, term) in terms.enumerated() where term.start >= 0 && term.start + term.length <= length {
            let open = term.termKey == openTerm
            result.addAttributes([
                .font: bold,
                .backgroundColor: UIColor(open ? Tokens.Role.stateCurrent : Tokens.Role.surfaceInactive),
                .link: URL(string: "skterm://\(index)") as Any,
            ], range: term.range)
        }
        return result
    }

    @MainActor
    /// The space between two lines: the style's line height less the font's own.
    static func lineSpacing(style: Tokens.Typography, size: CGFloat) -> CGFloat {
        max(style.lineHeight * size - SKFont.uiFont(style, size: size).lineHeight, 0)
    }

    final class Coordinator: NSObject, UITextViewDelegate {
        var terms: [ReadTerm] = []
        var halfSpacing: CGFloat = 0
        var onTerm: ((ReadTerm) -> Void)?

        private func term(for url: URL) -> ReadTerm? {
            guard url.scheme == "skterm", let index = Int(url.host() ?? ""), terms.indices.contains(index) else { return nil }
            return terms[index]
        }

        /// A link tapped or activated with VoiceOver: open the word, never Safari.
        func textView(_ textView: UITextView, primaryActionFor textItem: UITextItem, defaultAction: UIAction) -> UIAction? {
            guard case .link(let url) = textItem.content, let term = term(for: url) else { return nil }
            return UIAction { [weak self] _ in self?.onTerm?(term) }
        }

        /// No preview menu on a long press.
        func textView(_ textView: UITextView, menuConfigurationFor textItem: UITextItem, defaultMenu: UIMenu) -> UITextItem.MenuConfiguration? {
            nil
        }

        /// No text selection: the paragraph is read, not copied.
        func textViewDidChangeSelection(_ textView: UITextView) {
            if textView.selectedRange.length > 0 { textView.selectedRange = NSRange(location: 0, length: 0) }
        }

        /// D7: a tap on a word's line, within its widened area.
        @objc func tapped(_ gesture: UITapGestureRecognizer) {
            guard let view = gesture.view as? UITextView else { return }
            var point = gesture.location(in: view)
            point.x -= view.textContainerInset.left
            point.y -= view.textContainerInset.top
            if let term = Self.hit(point, in: view, terms: terms, halfSpacing: halfSpacing) { onTerm?(term) }
        }

        /// The word whose area holds `point` (text container coordinates): its glyph boxes, each
        /// widened by half the line spacing above and below (to the middle of the gap with the
        /// next line) and `horizontalSlop` each side.
        static func hit(_ point: CGPoint, in view: UITextView, terms: [ReadTerm], halfSpacing: CGFloat) -> ReadTerm? {
            let manager = view.layoutManager
            let container = view.textContainer
            let length = view.textStorage.length
            for term in terms where term.start + term.length <= length {
                let glyphs = manager.glyphRange(forCharacterRange: term.range, actualCharacterRange: nil)
                var found = false
                manager.enumerateEnclosingRects(forGlyphRange: glyphs, withinSelectedGlyphRange: NSRange(location: NSNotFound, length: 0), in: container) { rect, stop in
                    let glyph = manager.glyphIndex(for: CGPoint(x: rect.midX, y: rect.midY), in: container)
                    // Line fragments tile down the text, each with its line spacing at the bottom:
                    // the border between two lines is the middle of that spacing.
                    let line = manager.lineFragmentRect(forGlyphAt: glyph, effectiveRange: nil)
                    var area = rect.insetBy(dx: -ReadingText.horizontalSlop, dy: 0)
                    let top = min(line.minY - halfSpacing, rect.minY)
                    let bottom = max(line.maxY - halfSpacing, rect.maxY)
                    area.origin.y = top
                    area.size.height = bottom - top
                    if area.contains(point) {
                        found = true
                        stop.pointee = true
                    }
                }
                if found { return term }
            }
            return nil
        }
    }
}
