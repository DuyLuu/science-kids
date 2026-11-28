import ContentKit
import ContentModel
import Foundation
import LessonEngine
import Testing
@testable import LessonPlayer

// SK-047, tester 16/11: in `SK047ShotsUITests`, the Chơi tray of Explorer `/07`
// (`con-trung-va-con-vat-nhieu-chan`) never showed its arrow after the harness tapped ant, spider
// and crab. On the real lesson the engine balances that tray; the UI hierarchy at the failure
// shows spider and crab on the tray, "You still need an animal with six legs.", and the ant on the
// shelf's third row at y 831–927 of an 852 pt screen: the tap on the ant landed under the bottom
// strip and never reached the app (see the ticket, "ios-dev 16/11 · sửa sau kiểm lại").

@MainActor
@Suite struct PlayTrayPackTests {
    /// `/07` as the harness played it: one animal of each required group balances the tray, in any
    /// order; without the ant the message is the one the screenshot showed.
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func insectTrayBalancesWithOneOfEachRequiredGroup() async throws {
        let library = try await EmbeddedPack.library()
        let lesson = try EmbeddedPack.lesson("goi-ten-va-nhom-dong-vat", "con-trung-va-con-vat-nhieu-chan", in: library)
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("PlayTrayPackTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let session = try packSession(lesson, presentation: .explorer, directory: directory)
        // SK-071 bước 1 (SK-074 đợt 4, pack of 27/11): Explorer #1 plays baskets now, no tray.
        // The tray checks below stay for a pack built before that.
        if session.tray == nil {
            let sort = try #require(session.sort, "\(lesson.slug): neither a tray nor baskets")
            #expect(sort.groups.count == 2 && sort.items.count == 4, "baskets Six legs · More than six legs, 4 cards")
            return
        }
        let tray = try #require(session.tray)
        #expect(tray.capacity == 3)
        #expect(tray.groups.filter { $0.role.rawValue == "required" }.map(\.key) == ["tray_six", "tray_eight", "tray_lots"])
        #expect(tray.items.count == 8, "eight pictures: three rows of the three-column shelf")
        #expect(Set(session.shelfItems.map(\.key)) == Set(tray.items.map(\.key)))

        for key in ["tray_ant", "tray_spider", "tray_crab"] { session.tapTrayItem(key) }
        let state = try #require(session.trayState)
        #expect(state.tray == ["tray_ant", "tray_spider", "tray_crab"])
        #expect(state.success, "the arrow `lesson.play.done` shows on success")
        #expect(state.message == .balanced)
        #expect(session.trayMessage == tray.messages.balanced)

        for order in [["tray_crab", "tray_ant", "tray_spider"], ["tray_spider", "tray_crab", "tray_ant"]] {
            #expect(try buildTray(block: tray.trayRules, tray: [], taps: order).get().success, "\(order)")
        }
        // The screen of the failure: the ant's tap lost, spider and crab on the tray. SK-072: with
        // `fill_no_limit` (the pack after SK-072) the message is `start`, no group is "missing".
        let withoutAnt = try buildTray(block: tray.trayRules, tray: [], taps: ["tray_spider", "tray_crab"]).get()
        #expect(!withoutAnt.success)
        if tray.successWhen == .fillNoLimit {
            #expect(withoutAnt.message == .start)
            #expect(withoutAnt.missing.isEmpty)
        } else {
            #expect(withoutAnt.message == .missing(group: "tray_six"))
            #expect(tray.text(for: withoutAnt.message)?.en == "You still need an animal with six legs.")
        }
        // A tap on a picture already on the tray takes it off (a resumed attempt the harness taps again).
        #expect(try buildTray(block: tray.trayRules, tray: ["tray_ant"], taps: ["tray_ant"]).get().tray.isEmpty)
    }

    /// Every tray of the pack (25/11, SK-068 pack: 131 trays, 64 Explorer, 67 Discoverer, 8 of them
    /// Discoverer #7 *Hệ Mặt Trời*, 8 Discoverer #8 *Đại dương*, 7 Discoverer #9 *Nước đổi dạng* and
    /// 7 Discoverer #10 *Sông, hồ và vòng tuần hoàn nước*, the archived lessons left out; counted from
    /// `content/.build/pack`; was 124 on the SK-067 pack of 24/11, 117 on the SK-066 pack of 23/11, 109 on the SK-065 pack of 23/11, 101 on the pack of 22/11, SK-062/SK-063, and 104 on
    /// the pack of 20/11, SK-061): one item
    /// of each required group, in the
    /// content's order or the other way round, balances; no required group is empty and the tray
    /// has room for one of each. So the harness' choice is right for every lesson.
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func everyPackTrayBalancesWithOneOfEachRequiredGroup() async throws {
        let library = try await EmbeddedPack.library()
        var trays = 0
        var explorer = 0
        var solarSystem = 0
        var ocean = 0
        var water = 0
        var rivers = 0
        for topic in library.topics {
            for lesson in topic.lessons {
                guard case .buildTray(let tray) = lesson.play else { continue }
                trays += 1
                if topic.topic.ageGroup.rawValue == "explorer" { explorer += 1 }
                if topic.topic.slug == "he-mat-troi" { solarSystem += 1 }
                if topic.topic.slug == "dai-duong" { ocean += 1 }
                if topic.topic.slug == "nuoc-doi-dang" { water += 1 }
                if topic.topic.slug == "song-ho-va-vong-tuan-hoan-nuoc" { rivers += 1 }
                let required = tray.groups.filter { $0.role.rawValue == "required" }
                #expect(required.count <= tray.capacity, "\(lesson.slug)")
                var picks = required.compactMap { group in tray.items.first { $0.group == group.key }?.key }
                #expect(picks.count == required.count, "\(lesson.slug): a required group with no item")
                // SK-072: Explorer `fill_no_limit` needs `capacity` items, whatever their groups.
                let limitGroups = Set(tray.groups.filter { $0.role.rawValue == "limit" }.map(\.key))
                let right = tray.items.filter { !limitGroups.contains($0.group) }.map(\.key)
                if tray.successWhen == .fillNoLimit {
                    picks += right.filter { !picks.contains($0) }.prefix(max(0, tray.capacity - picks.count))
                }
                for taps in [picks, Array(picks.reversed())] {
                    let state = try buildTray(block: tray.trayRules, tray: [], taps: taps).get()
                    #expect(state.success, "\(lesson.slug) \(taps): \(state.message.code)")
                }
                // SK-072: every `limit` item is refused, on an empty tray and on a done one.
                for item in tray.items where limitGroups.contains(item.group) {
                    let empty = try buildTray(block: tray.trayRules, tray: [], taps: [item.key]).get()
                    #expect(empty.refused && empty.tray.isEmpty && empty.message == .hasLimited, "\(lesson.slug) \(item.key)")
                    let done = try buildTray(block: tray.trayRules, tray: [], taps: picks + [item.key]).get()
                    #expect(done.refused && done.success && done.message == .balanced, "\(lesson.slug) \(item.key)")
                }
            }
        }
        // SK-074 đợt 4 (27/11): the 8 lessons of Explorer #1 play baskets (`sort_into_groups`), no tray.
        #expect(trays == 123, "pack of 27/11 (SK-071 bước 1): 131 of SK-068 minus the 8 of Explorer #1")
        #expect(solarSystem == 8, "pack of 23/11 (SK-065): Discoverer #7 Hệ Mặt Trời, 8 lessons")
        #expect(ocean == 8, "pack of 23/11 (SK-066): Discoverer #8 Đại dương, 8 lessons")
        #expect(water == 7, "pack of 24/11 (SK-067): Discoverer #9 Nước đổi dạng, 7 lessons")
        #expect(rivers == 7, "pack of 25/11 (SK-068): Discoverer #10 Sông, hồ và vòng tuần hoàn nước, 7 lessons")
        #expect(explorer == 56, "pack of 27/11: 64 Explorer lessons, the 8 of #1 on baskets")
    }
}
