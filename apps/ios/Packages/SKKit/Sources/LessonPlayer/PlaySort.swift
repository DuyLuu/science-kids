import AudioKit
import ContentModel
import CoreGraphics
import DesignSystem
import Foundation
import LessonEngine
import os

// SK-071 (Duy 25/11, designer 27/11 direction 1): the pieces of the "sort into baskets" Chơi that
// have no SwiftUI, so they can be tested. The engine (`sortIntoGroups`) decides every move.

extension SortIntoGroups {
    /// The block's `type`, also its key in `max_tries_by_format` (PM decision 9).
    public static let format = "sort_into_groups"

    /// Every card has a basket of the block (and there is a card): otherwise a card could never
    /// go in and the game would never end. `validate` refuses such content (refs); the app skips
    /// the Chơi step instead of trapping the child (`LessonSession`).
    public var isPlayable: Bool {
        let keys = Set(groups.map(\.key))
        return !items.isEmpty && items.allSatisfy { keys.contains($0.group) }
    }

    /// The rules part of the block, baskets in screen order.
    public var sortRules: SortRules {
        SortRules(groups: groups.map(\.key), items: items.map { SortRules.Item(key: $0.key, group: $0.group) })
    }
}

/// PM decision 10: one basket lit at a time, the right basket of the card in focus (dragged or
/// open big) when that card is `hinted`; with no card in focus, the right basket of the card last
/// touched (lifted, opened or dropped wrong) when it is `hinted`. Lifting or opening a card not
/// hinted turns the light off (it becomes the last touched); a card in its basket leaves `hinted`.
public enum SortHighlight {
    public static func group(hinted: [String], focus: String?, lastTouched: String?, groupOf: (String) -> String?) -> String? {
        guard let card = focus ?? lastTouched, hinted.contains(card) else { return nil }
        return groupOf(card)
    }
}

/// Where a dragged card is dropped: on a basket (its frame grown by half the gap between
/// baskets, so two baskets never share a point), or outside every basket (`nil`).
public enum SortDropTarget {
    public static let outset: CGFloat = 5

    public static func group(at point: CGPoint, frames: [(key: String, frame: CGRect)]) -> String? {
        frames.first { $0.frame.insetBy(dx: -outset, dy: -outset).contains(point) }?.key
    }
}

/// SK-071 "Số lần sai lưu cục bộ để PM xem lại sau playtest, không gửi đi" (PM decision 12): one
/// JSON line per wrong drop, next to the attempts, separate from the engine's state. Never sent;
/// no child id (the attempt id ties the lines of one play together).
public struct SortMistakeLog: Sendable {
    public static let fileName = "play_sort_mistakes.jsonl"
    public let url: URL
    private static let log = Logger(subsystem: "vn.sciencekids.app", category: "lesson")

    public init(directory: URL) {
        url = directory.appendingPathComponent(Self.fileName)
    }

    public struct Line: Codable, Equatable, Sendable {
        public var at: Date
        public var lessonId: UUID
        public var attemptId: UUID
        public var item: String
        public var group: String

        enum CodingKeys: String, CodingKey {
            case at
            case lessonId = "lesson_id"
            case attemptId = "attempt_id"
            case item, group
        }
    }

    public func append(lessonId: UUID, attemptId: UUID, item: String, group: String, at: Date) {
        let line = Line(at: at, lessonId: lessonId, attemptId: attemptId, item: item, group: group)
        do {
            let encoder = JSONEncoder()
            encoder.dateEncodingStrategy = .iso8601
            encoder.outputFormatting = .sortedKeys
            var data = try encoder.encode(line)
            data.append(0x0A)
            try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            if FileManager.default.fileExists(atPath: url.path) {
                let handle = try FileHandle(forWritingTo: url)
                defer { try? handle.close() }
                try handle.seekToEnd()
                try handle.write(contentsOf: data)
            } else {
                try data.write(to: url, options: .atomic)
            }
        } catch {
            Self.log.error("sort mistake not logged: \(error.localizedDescription, privacy: .public)")
        }
    }

    public func lines() -> [Line] {
        guard let text = try? String(contentsOf: url, encoding: .utf8) else { return [] }
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        return text.split(separator: "\n").compactMap { try? decoder.decode(Line.self, from: Data($0.utf8)) }
    }
}

/// App lines of the baskets (string catalog, both languages from their `.lproj` like the hint;
/// clips of `ui-voice/` by the same key when the build has them, else printed only).
public enum SortAppLine {
    /// PM decision 6: "Tap a picture first." · "Em chạm một hình trước nhé."
    public static let pickFirstKey = "lesson.play.sort.pick_first"

    public static func pickFirst(bundle: Bundle = .main) -> Spoken { spoken(pickFirstKey, bundle: bundle) }

    /// SK-071 step 2 (content-editor 28–29/11 §1): said after the open basket's name, which
    /// stands alone before it: "Walks. Tap the pictures for this basket."
    public static let pickGroupKey = "lesson.play.sort.pick_group"
    /// SK-071 step 2 (§2): a basket full, not the last one: "Basket done! Great job!"
    public static let groupDoneKey = "lesson.play.sort.group_done"

    public static func pickGroup(bundle: Bundle = .main) -> Spoken { spoken(pickGroupKey, bundle: bundle) }
    public static func groupDone(bundle: Bundle = .main) -> Spoken { spoken(groupDoneKey, bundle: bundle) }

    /// The hint of the baskets. SK-071 step 2 (content-editor §3): "Look at the basket. Tap a
    /// picture that fits."; the hand only taps (SK-073 D2).
    ///
    /// SK-079 (content-editor 29/11 "Câu gợi ý Chơi Discoverer"): the Discoverer baskets (three
    /// open at once, word labels, tap to see up close, then tap or drag into a basket) have their
    /// own lines, `….sort_discoverer`; the Explorer lines stay for one basket at a time.
    public static func hintKey(_ line: PlayHintState.Line, discoverer: Bool = false) -> String {
        "lesson.play.hint.\(line == .first ? "first" : "again").sort\(discoverer ? "_discoverer" : "")"
    }

    /// The line in both languages, with the `ui-voice` clip of each language when the build has
    /// one that says these very words (a line rewritten before its clip is made again prints
    /// only).
    public static func spoken(_ key: String, bundle: Bundle = .main) -> Spoken {
        let voice = UIVoiceCatalog.main
        let en = PlayHintText.text(key, language: "en", bundle: bundle)
        let vi = PlayHintText.text(key, language: "vi", bundle: bundle)
        let audio = SpokenAudio(en: voice?.hash(for: key, language: "en", saying: en),
                                vi: voice?.hash(for: key, language: "vi", saying: vi))
        return Spoken(en: en, vi: vi, audio: audio)
    }
}

/// SK-071 step 2 (designer 28–29/11, `Explorer-Play-OneBasket`): the sizes of the one-basket
/// screen, from the height the page has, so it fits one screen without scrolling (the canvas is
/// 804 high; an iPhone 16 page has less). The canvas sizes are the most: shelf cells shrink
/// first (120 → 104), then the message row (122 → 108), then the basket stage. SK-164: a row
/// taller than that for its longest line takes the room from the open basket (down to
/// `openLeast`), never from the shelf.
///
/// iPhone: header 72 · 12 · message row 122 · 12 · stage 308 (open basket 190 × 300 at the
/// bottom, 8 above it, `openTop`; small baskets × 0.368 in a column each side) · 12 · shelf (4 cards: 2
/// columns; 5–6: 3 columns; 2 rows, cells 120). iPad: open basket 240 × 360, small 88 × 138,
/// shelf 3 columns of 150; never shrinks (touch targets do not shrink on iPad).
public struct OneBasketLayout: Equatable, Sendable {
    public var messageRow: CGFloat
    public var stage: CGFloat
    public var open: CGSize
    public var mini: CGSize
    public var columns: Int
    public var cell: CGFloat
    /// Space between the open basket and the small ones (each side).
    public var sideGap: CGFloat
    /// SK-112 C (iPad): the done row's baskets (`120` / `160`) and their gap; `nil` on the phone
    /// (`finishedScale` of the open basket, as wide as the stage allows).
    public var finishedWidth: CGFloat? = nil
    public var finishedGap: CGFloat? = nil
    /// SK-112 C (iPad): the shelf's cell width (`190` / `200`) and gap (`18`); `nil` on the phone.
    public var cellWidth: CGFloat? = nil
    public var shelfGap: CGFloat? = nil

    public static let header: CGFloat = 72
    public static let gap: CGFloat = 12
    public static let mascot: CGFloat = 88
    /// The baskets are drawn on a 190 × 300 sheet, then scaled.
    public static let sheet = CGSize(width: 190, height: 300)
    public static let miniScale: CGFloat = 0.368
    public static let messageRowMost: CGFloat = 122
    public static let messageRowLeast: CGFloat = 108
    public static let cellMost: CGFloat = 120
    public static let cellLeast: CGFloat = 104
    /// Above the open basket in the stage. SK-166 (designer 11/12): 22 → 8, the stage 322 → 308
    /// (the discs rise at most 22 over the rim from y 6 of the sheet; the lid's fall stays in `gap`).
    /// Shared with the iPad stage (`360 + openTop`).
    public static let openTop: CGFloat = 8
    /// The open basket is never smaller than this (the name and photo stay readable).
    public static let openLeast: CGFloat = 200

    /// The measured need, rounded up (`0` before it is measured).
    static func measured(_ messageNeed: CGFloat?) -> CGFloat { (messageNeed ?? 0).rounded(.up) }

    public func rows(itemCount: Int) -> Int { max(1, Int((Double(itemCount) / Double(columns)).rounded(.up))) }

    public func shelfHeight(itemCount: Int) -> CGFloat {
        let rows = rows(itemCount: itemCount)
        return CGFloat(rows) * cell + CGFloat(rows - 1) * PlayShelfLayout.gapOneBasket
    }

    /// SK-112 C (canvas `iPad-Play-OneBasket-*`, `layout.ipad.basket_*_explorer`): the canvas
    /// sizes, nothing shrinks (the iPad has the room). Open basket `240 × 379`, small `88 × 139`,
    /// shelf three columns of `cellWidth × 180`.
    /// SK-164: `messageNeed` (the longest line's height) only ever makes the message row taller.
    public static func ipad(sideGap: CGFloat, cellWidth: CGFloat, finishedWidth: CGFloat, finishedGap: CGFloat,
                            messageNeed: CGFloat? = nil) -> OneBasketLayout {
        let open = Tokens.Layout.Ipad.basketOpenExplorer
        let mini = Tokens.Layout.Ipad.basketMiniExplorer
        let ratio = sheet.height / sheet.width
        var layout = OneBasketLayout(
            messageRow: max(messageRowMost, measured(messageNeed)), stage: (open * ratio).rounded() + openTop,
            open: CGSize(width: open, height: (open * ratio).rounded()), mini: CGSize(width: mini, height: (mini * ratio).rounded()),
            columns: Tokens.Layout.Ipad.Grid.shelfExplorer.columns, cell: Tokens.Layout.Ipad.Grid.shelfExplorer.cellHeight, sideGap: sideGap
        )
        layout.finishedWidth = finishedWidth
        layout.finishedGap = finishedGap
        layout.cellWidth = cellWidth
        layout.shelfGap = Tokens.Layout.Ipad.Grid.shelfExplorer.columnGap
        return layout
    }

    /// `height`: the page's height for the content (`nil` before it is measured: canvas sizes).
    /// SK-164 (đề xuất A, designer 11/12): `messageNeed`, the height of the longest line the
    /// bubble can show on the screen; the message row is never lower (no line is cut), the open
    /// basket gives the room (down to `openLeast`). The shelf's cells still shrink first.
    public static func of(height: CGFloat?, itemCount: Int, isRegular: Bool, messageNeed: CGFloat? = nil) -> OneBasketLayout {
        let need = measured(messageNeed)
        if isRegular {
            return OneBasketLayout(messageRow: max(messageRowMost, need), stage: 360 + openTop, open: CGSize(width: 240, height: 360),
                                   mini: CGSize(width: 88, height: 138), columns: 3, cell: PlayShelfLayout.regularCellBig, sideGap: 24)
        }
        let columns = itemCount <= 4 ? 2 : 3
        var layout = OneBasketLayout(messageRow: messageRowMost, stage: sheet.height + openTop, open: sheet,
                                     mini: CGSize(width: sheet.width * miniScale, height: sheet.height * miniScale),
                                     columns: columns, cell: cellMost, sideGap: 10)
        guard let height, height > 0 else {
            layout.messageRow = max(messageRowMost, need)
            return layout
        }
        func stageRoom() -> CGFloat {
            height - header - layout.messageRow - 3 * gap - layout.shelfHeight(itemCount: itemCount)
        }
        let wanted = sheet.height + openTop
        let rows = CGFloat(layout.rows(itemCount: itemCount))
        // SK-071 order, sized as if every line were short: cells (120 → 104), then the row (→ 108).
        if stageRoom() < wanted { layout.cell = max(cellLeast, cellMost - (wanted - stageRoom()) / rows) }
        if stageRoom() < wanted { layout.messageRow = max(messageRowLeast, layout.messageRow - (wanted - stageRoom())) }
        // SK-164 (đề xuất A; tester lượt máy 11/12 #4): what a long line needs above that comes
        // from the open basket, not the shelf: the cells keep their size. Only if the basket would
        // go under `openLeast` do the cells give the rest (never under `cellLeast`).
        layout.messageRow = max(layout.messageRow, need)
        let least = openLeast + openTop
        if stageRoom() < least, layout.cell > cellLeast {
            layout.cell = max(cellLeast, layout.cell - (least - stageRoom()) / rows)
        }
        let stage = min(wanted, max(least, stageRoom()))
        let scale = (stage - openTop) / sheet.height
        layout.stage = stage
        layout.open = CGSize(width: sheet.width * scale, height: sheet.height * scale)
        layout.mini = CGSize(width: layout.open.width * miniScale, height: layout.open.height * miniScale)
        return layout
    }
}

extension PlayShelfLayout {
    /// The one-basket shelf's gap (designer 28–29/11 §1: 12).
    public static let gapOneBasket: CGFloat = 12
}
