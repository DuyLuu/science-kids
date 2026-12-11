import ContentKit
import ContentModel
import DesignSystem
import Foundation
import Profiles
import SwiftUI
import Testing
import UIKit
@testable import LessonPlayer

/// SK-164 (nợ E1 `sk161-play-gn6` "PLANT-EATER…", E2 `sk162-play-noi6` "EATS LEAVES"): on the
/// one-basket screen (Explorer Chơi) every line the mascot's bubble can show prints whole: each
/// language at full size (no "…", no shrink; no line limit since tester lượt máy 11/12: VI in the
/// first line's size needs 4 lines on iPhone 16/16e, 5 in Slide Over), and the message row, set to
/// the screen's longest line (đề xuất A), fits the page with the open basket ≥ `openLeast`.
///
/// Every Explorer `sort_into_groups` of the embedded pack (`content/.build/pack`) × every line
/// (`SortLine.all`: each basket's name with `pick_group`, card names, `feedback`, `group_done`,
/// `messages.done`, the two hints) × the three text modes, laid out by the views themselves
/// (`OneBasketBubbleText`, `OneBasketMeasuredRow`) with the bundled fonts, on iPhone 16e,
/// iPhone 16 and Slide Over 320. The app lines come from `Localizable.xcstrings` (the package
/// tests have no app bundle). iPad: its words zone is wider than the phone's row (not measured
/// here; SK-112 zones), and its row only grows the same way.
@MainActor
@Suite struct OneBasketBubbleFitTests {
    /// The machines of the phone layout, with their page height for the content (as
    /// `OneBasketSessionTests.layoutFitsThePage`); Slide Over: the iPad's height.
    static let machines: [(machine: Machine, page: CGFloat)] = [
        (.iPhone16e, 745), (.iPhone16, 740), (.slideOver, 1_000),
    ]

    /// The string catalog's lines that have EN and VI, by key.
    nonisolated static let catalog: [String: Spoken] = {
        guard let data = try? Data(contentsOf: Repo.find("apps/ios/ScienceKids/Resources/Localizable.xcstrings")),
              let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let strings = json["strings"] as? [String: [String: Any]] else { return [:] }
        var lines: [String: Spoken] = [:]
        for (key, entry) in strings {
            let localizations = entry["localizations"] as? [String: [String: Any]] ?? [:]
            func text(_ language: String) -> String? {
                (localizations[language]?["stringUnit"] as? [String: Any])?["value"] as? String
            }
            if let en = text("en"), let vi = text("vi") { lines[key] = Spoken(en: en, vi: vi) }
        }
        return lines
    }()

    /// An app line of the string catalog, EN and VI (the key itself when missing).
    nonisolated static func appLine(_ key: String) -> Spoken {
        catalog[key] ?? Spoken(en: key, vi: key)
    }

    static func height(_ view: some View, width: CGFloat) -> CGFloat {
        let host = UIHostingController(rootView: view)
        return host.sizeThatFits(in: CGSize(width: width, height: .greatestFiniteMagnitude)).height
    }

    /// The width of the bubble's lines in a message row `rowWidth` wide (phone).
    static func textWidth(rowWidth: CGFloat) -> CGFloat {
        let insets = OneBasketMetrics.bubbleInsets(ipad: false)
        return rowWidth - OneBasketLayout.mascot - Tokens.Space.s6 - insets.leading - insets.trailing
    }

    struct Basket {
        let site: String
        let sort: SortIntoGroups
    }

    static func baskets(in library: ContentLibrary) -> [Basket] {
        var baskets: [Basket] = []
        for topic in library.topics where topic.topic.ageGroup.rawValue == "explorer" {
            for lesson in topic.lessons {
                if case .sortIntoGroups(let sort)? = lesson.play {
                    baskets.append(Basket(site: "\(topic.topic.slug)/\(lesson.slug)", sort: sort))
                }
            }
        }
        return baskets
    }

    @Test func catalogHasTheAppLines() {
        for key in [SortAppLine.pickGroupKey, SortAppLine.groupDoneKey, SortAppLine.hintKey(.first), SortAppLine.hintKey(.again)] {
            let line = Self.appLine(key)
            #expect(line.en != key && line.vi != key, "\(key) is not in Localizable.xcstrings")
        }
    }

    /// Never skipped (tester vòng 1 #4): without the built pack or the bundled fonts it fails
    /// and says so, instead of passing with nothing measured. The log line
    /// `OneBasketBubbleFitTests: N baskets, M lines measured` is the proof it ran.
    @Test func everyBubbleLinePrintsWhole() async throws {
        try #require(EmbeddedPack.isBuilt, "OneBasketBubbleFitTests: no built pack (content/.build/pack): not measured")
        try #require(BundledFonts.registered, "OneBasketBubbleFitTests: bundled fonts not registered: not measured")
        let baskets = Self.baskets(in: try await EmbeddedPack.library())
        // SK-165: 53 → 50 basket lessons (cay/07, tt/03, lon/04 play an `arrange_board`).
        #expect(baskets.count >= 45, "\(baskets.count) Explorer baskets")
        // The two lessons of the debt must be in the sweep.
        for site in ["goi-ten-va-nhom-dong-vat/con-vat-an-gi", "noi-song-tren-trai-dat/dong-co-xavan"] {
            #expect(baskets.contains { $0.site == site }, "\(site) plays baskets")
        }
        let pickGroup = Self.appLine(SortAppLine.pickGroupKey)
        var cut: [String] = []
        var tall: [String] = []
        var lines = 0
        for (machine, page) in Self.machines {
            let rowWidth = machine.metrics.contentWidth
            let width = Self.textWidth(rowWidth: rowWidth)
            for basket in baskets {
                var need: CGFloat = 0
                for mode in LanguageMode.allCases {
                    let showsSecond = !mode.hidesSentenceSecondLanguage
                    for line in LessonSession.SortLine.all(in: basket.sort, appLine: Self.appLine) {
                        lines += 1
                        let bubble = OneBasketBubbleText(line: line, mode: mode, showsSecond: showsSecond, pickGroup: pickGroup)
                        var pairs: [(shown: CGFloat, whole: CGFloat, which: String)] = [(
                            Self.height(bubble.firstText(drawn: true).fixedSize(horizontal: false, vertical: true), width: width),
                            Self.height(bubble.firstText(drawn: false).fixedSize(horizontal: false, vertical: true), width: width),
                            "first"
                        )]
                        if showsSecond {
                            pairs.append((
                                Self.height(bubble.secondText(drawn: true).fixedSize(horizontal: false, vertical: true), width: width),
                                Self.height(bubble.secondText(drawn: false).fixedSize(horizontal: false, vertical: true), width: width),
                                "second"
                            ))
                        }
                        for (shown, whole, which) in pairs where whole > shown + 1 {
                            cut.append("\(machine) \(basket.site) \(mode.rawValue) \(which) '\(Self.describe(line, mode))' \(Int(shown)) < \(Int(whole))")
                        }
                        let row = Self.height(OneBasketMeasuredRow(line: line, mode: mode, showsSecond: showsSecond, ipad: false,
                                                                   pickGroup: pickGroup), width: rowWidth)
                        need = max(need, row)
                    }
                }
                let layout = OneBasketLayout.of(height: page, itemCount: basket.sort.items.count, isRegular: false, messageNeed: need)
                #expect(layout.messageRow >= need.rounded(.up), "\(machine) \(basket.site): row \(layout.messageRow) < \(need)")
                #expect(layout.open.height >= OneBasketLayout.openLeast, "\(machine) \(basket.site): basket \(layout.open.height)")
                #expect(layout.cell >= 72, "\(machine) \(basket.site): cells \(layout.cell)")
                // No line limit (tester lượt máy 11/12 #3): the page still holds the taller row.
                let count = basket.sort.items.count
                let total = OneBasketLayout.header + layout.messageRow + layout.stage + layout.shelfHeight(itemCount: count)
                    + 3 * OneBasketLayout.gap
                #expect(total <= page + 0.5, "\(machine) \(basket.site): page \(total) > \(page)")
                if need > OneBasketLayout.messageRowMost {
                    tall.append("\(machine) \(basket.site) \(Int(need.rounded(.up)))")
                }
            }
        }
        #expect(cut.isEmpty, "\(cut.count) lines cut: \(cut.prefix(12))")
        print("OneBasketBubbleFitTests: \(baskets.count) baskets, \(lines) lines measured; rows over \(Int(OneBasketLayout.messageRowMost)): \(tall.count)")
        for row in tall { print("OneBasketBubbleFitTests tall row: \(row)") }
    }

    static func describe(_ line: LessonSession.SortLine, _ mode: LanguageMode) -> String {
        switch line {
        case .pickGroup(let group): "pick_group \(mode.sentence(group.label))"
        case .line(let spoken): mode.sentence(spoken)
        }
    }
}
