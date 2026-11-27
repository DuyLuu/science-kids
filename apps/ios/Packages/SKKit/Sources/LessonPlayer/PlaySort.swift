import AudioKit
import ContentModel
import CoreGraphics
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

    /// The hint of the baskets (designer 27/11 §9): "tap a picture, then tap its group"; the hand
    /// only taps (SK-073 D2).
    public static func hintKey(_ line: PlayHintState.Line) -> String {
        "lesson.play.hint.\(line == .first ? "first" : "again").sort"
    }

    public static func spoken(_ key: String, bundle: Bundle = .main) -> Spoken {
        let voice = UIVoiceCatalog.main
        let audio = SpokenAudio(en: voice?.hash(for: key, language: "en"), vi: voice?.hash(for: key, language: "vi"))
        return Spoken(en: PlayHintText.text(key, language: "en", bundle: bundle),
                      vi: PlayHintText.text(key, language: "vi", bundle: bundle), audio: audio)
    }
}
