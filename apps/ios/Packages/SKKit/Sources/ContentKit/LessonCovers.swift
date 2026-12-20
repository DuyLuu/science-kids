import ContentModel
import Foundation

/// The thumbnail of each lesson on the Topic screen's list (designer `topic-lessons-spec.md` 2.4,
/// 30/11). Pure: no I/O; reads only the lessons already decoded in the library.
///
/// 1. The lesson's own `cover_image` when the content has one (and it is a picture), used as is.
/// 2. Else the pictures of the Học part in order: in each block the groups' pictures in group
///    order, then the block's other pictures (a `sentence_card`'s). Audio is never a candidate.
/// 3. The first of them no lesson before it in the same topic took as its thumbnail (so two
///    lessons side by side do not show the same photo); when all are taken, the first one.
/// 4. No picture at all: `nil` (the row draws the sunken square with the lesson's number).
///
/// The rule matches `design/play-ui/export/topic-thumbs/check-coverage.py` on the built pack.
public enum LessonCovers {
    /// The candidate pictures of `lesson`'s Học part, in the rule's order (step 2).
    public static func candidates(of lesson: Lesson) -> [AssetHash] {
        var pictures: [AssetHash] = []
        for block in lesson.learn {
            switch block {
            case .exploreGroups(let groups):
                pictures += groups.groups.compactMap { $0.image?.asset }
            case .sentenceCard(let card):
                if let asset = card.image?.asset { pictures.append(asset) }
            case .readPassage(let read):
                // SK-101: a Scientist lesson's Đọc, its paragraphs' pictures in reading order.
                pictures += read.paragraphs.compactMap { $0.image?.asset }
            case .wordList, .unknown, .motionScene:
                // SK-188: a scene's layers are cut-out pieces with no background, never a cover.
                break
            }
        }
        return pictures.filter { !$0.isEmpty }
    }

    /// The thumbnail of each lesson, by lesson id, for `lessons` in the order the list shows them.
    /// `isPicture` says whether the pack can draw a hash as a picture (`PictureStore.hasPicture`);
    /// a hash it cannot draw is not a candidate.
    public static func covers(
        for lessons: [Lesson], isPicture: (AssetHash) -> Bool = { _ in true }
    ) -> [UUID: AssetHash] {
        let picks = pick(lessons.map { lesson in
            Choice(cover: lesson.coverImage.flatMap { isPicture($0) ? $0 : nil },
                   candidates: candidates(of: lesson).filter(isPicture))
        })
        var covers: [UUID: AssetHash] = [:]
        for (lesson, pick) in zip(lessons, picks) {
            if let pick { covers[lesson.id] = pick }
        }
        return covers
    }

    /// One lesson's input to the rule: its `cover_image` and its candidates.
    public struct Choice: Sendable, Equatable {
        public let cover: AssetHash?
        public let candidates: [AssetHash]

        public init(cover: AssetHash? = nil, candidates: [AssetHash]) {
            self.cover = cover
            self.candidates = candidates
        }
    }

    /// Steps 1, 3 and 4 over the lessons of one topic, in list order. A `cover_image` counts as
    /// taken for the lessons after it.
    public static func pick(_ choices: [Choice]) -> [AssetHash?] {
        var taken = Set<AssetHash>()
        return choices.map { choice in
            let pick = choice.cover
                ?? choice.candidates.first { !taken.contains($0) }
                ?? choice.candidates.first
            if let pick { taken.insert(pick) }
            return pick
        }
    }
}
