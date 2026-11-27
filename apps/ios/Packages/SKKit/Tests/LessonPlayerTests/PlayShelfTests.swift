import CoreGraphics
import Foundation
import Profiles
import Testing
@testable import LessonPlayer

/// SK-059: the Chơi shelf (columns), the drag (payload, drop zone, what a drop does), the
/// first-time hint and its flag, and the session's add / remove used by drops and VoiceOver.
@Suite struct PlayShelfLayoutTests {
    /// iPhone, ≤ 6 items: 2 columns as high as the room allows (96…132); too little room: 3 × 96.
    @Test func compactTwoColumnsWhenTheyFit() {
        // `nui-song-va-bien/03` on iPhone 16: 6 items, about 400 pt under the chips.
        #expect(PlayShelfLayout.shelf(itemCount: 6, isRegular: false, room: 400) == .init(columns: 2, cell: 126.66666666666667))
        #expect(PlayShelfLayout.shelf(itemCount: 6, isRegular: false, room: 600) == .init(columns: 2, cell: 132), "at most 132")
        #expect(PlayShelfLayout.shelf(itemCount: 6, isRegular: false, room: 300) == .init(columns: 3, cell: 96), "below 96: three columns")
        #expect(PlayShelfLayout.shelf(itemCount: 4, isRegular: false, room: 220) == .init(columns: 2, cell: 105), "4 items: two rows")
        #expect(PlayShelfLayout.shelf(itemCount: 6, isRegular: false, room: nil) == .init(columns: 2, cell: 112), "not measured yet")
    }

    @Test func compactThreeColumnsAboveSix() {
        for count in [7, 8, 9] {
            #expect(PlayShelfLayout.shelf(itemCount: count, isRegular: false, room: 900) == .init(columns: 3, cell: 96))
        }
    }

    /// iPad (Duy 19/11): ≤ 6 items 3 columns of 150, more 4 columns of 124.
    @Test func regularColumns() {
        #expect(PlayShelfLayout.shelf(itemCount: 6, isRegular: true, room: nil) == .init(columns: 3, cell: 150))
        #expect(PlayShelfLayout.shelf(itemCount: 8, isRegular: true, room: 300) == .init(columns: 4, cell: 124))
    }
}

@Suite struct PlayDragTests {
    @Test func payloadRoundTrip() {
        let payload = PlayDragPayload(key: "tray_rice", source: .shelf)
        #expect(payload.encoded == "shelf:tray_rice")
        #expect(PlayDragPayload(encoded: payload.encoded) == payload)
        #expect(PlayDragPayload(encoded: "tray:a:b") == PlayDragPayload(key: "a:b", source: .tray))
        #expect(PlayDragPayload(encoded: "rice") == nil)
        #expect(PlayDragPayload(encoded: "shelf:") == nil)
        #expect(PlayDragPayload(encoded: "other:rice") == nil)
    }

    /// The drop zone is the tray grown by 16 pt.
    @Test func dropZone() {
        let tray = CGRect(x: 20, y: 200, width: 350, height: 120)
        #expect(PlayDrop.at(CGPoint(x: 190, y: 260), trayFrame: tray) == .tray)
        #expect(PlayDrop.at(CGPoint(x: 10, y: 190), trayFrame: tray) == .tray, "within 16 pt of the edge")
        #expect(PlayDrop.at(CGPoint(x: 190, y: 340), trayFrame: tray) == .outside)
        #expect(PlayDrop.at(CGPoint(x: 190, y: 600), trayFrame: tray) == .outside)
    }

    /// Shelf → tray adds; tray → outside removes; anything else slides back.
    @Test func dropEffects() {
        let shelf = PlayDragPayload(key: "k", source: .shelf)
        let tray = PlayDragPayload(key: "k", source: .tray)
        #expect(PlayDrop.tray.effect(of: shelf, onTray: false) == .add)
        #expect(PlayDrop.tray.effect(of: shelf, onTray: true) == .none)
        #expect(PlayDrop.outside.effect(of: shelf, onTray: false) == .none)
        #expect(PlayDrop.outside.effect(of: tray, onTray: true) == .remove)
        #expect(PlayDrop.tray.effect(of: tray, onTray: true) == .none, "dropped back on the tray: no change")
        #expect(PlayDrop.outside.effect(of: tray, onTray: false) == .none)
    }
}

@Suite struct PlayHintTests {
    @Test func firstTimeThenGone() {
        var hint = PlayHintState(firstTime: true)
        #expect(hint.showing == .first)
        hint.dismiss()
        #expect(hint.showing == nil)
        #expect(PlayHintState(firstTime: false).showing == nil)
    }

    /// Three big views closed with no pick: the reminder, once.
    @Test func reminderAfterThreeZoomsOnce() {
        var hint = PlayHintState(firstTime: false)
        hint.zoomClosed()
        hint.zoomClosed()
        #expect(hint.showing == nil)
        hint.zoomClosed()
        #expect(hint.showing == .again)
        hint.dismiss()
        for _ in 0..<5 { hint.zoomClosed() }
        #expect(hint.showing == nil, "not again in this attempt")
    }

    @Test func noReminderAfterAPick() {
        var hint = PlayHintState(firstTime: false)
        hint.zoomClosed()
        hint.didPick()
        hint.zoomClosed()
        hint.zoomClosed()
        #expect(hint.showing == nil)
    }

    /// The flag is per child, on this device; another child still sees the hint.
    @Test func storeIsPerChild() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("PlayHint-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let store = PlayHintStore(directory: directory)
        let an = UUID(), binh = UUID()
        #expect(!store.seen(childId: an))
        store.markSeen(childId: an)
        #expect(store.seen(childId: an))
        #expect(!store.seen(childId: binh))
        #expect(PlayHintStore(directory: directory).seen(childId: an), "kept in the file")
        store.markSeen(childId: an)
        let ids = try JSONDecoder().decode([String].self, from: Data(contentsOf: store.url))
        #expect(ids == [an.uuidString.lowercased()], "once, ids only")
    }

    /// SK-073 D3: new hint lines, so a new flag file; a child who saw the SK-059 hint sees the new
    /// one once, and the old file goes when the new flag is saved.
    /// D2 after T5: the first hint's words only say "tap, then the tick": its hand only taps.
    /// The reminder still says "or drag": its hand taps, then drags.
    @Test func handFollowsTheWords() {
        #expect(!PlayHintState.Line.first.handDrags)
        #expect(PlayHintState.Line.again.handDrags)
    }

    @Test func storeIsVersioned() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("PlayHint-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let an = UUID()
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        let old = directory.appendingPathComponent("play_hint_seen.json")
        try JSONEncoder().encode([an.uuidString.lowercased()]).write(to: old)
        let store = PlayHintStore(directory: directory)
        #expect(store.url.lastPathComponent == "play_hint_seen_v2.json")
        #expect(!store.seen(childId: an), "saw the old hint: sees the new one once")
        store.markSeen(childId: an)
        #expect(store.seen(childId: an))
        #expect(!FileManager.default.fileExists(atPath: old.path), "the old flag is removed")
    }

    /// The hint lines come from the app's string catalog, both languages.
    @Test func hintKeys() {
        #expect(PlayHintText.key(.first, explorer: true) == "lesson.play.hint.first.explorer")
        #expect(PlayHintText.key(.again, explorer: false) == "lesson.play.hint.again.discoverer")
    }
}

/// The session side of drops and VoiceOver actions: the engine's tap, never a toggle by mistake.
@MainActor
@Suite struct PlayTraySessionTests {
    @Test func addRemoveAndFull() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        let tray = try #require(session.tray)
        #expect(session.addToTray("tray_rice") == .added)
        #expect(session.addToTray("tray_rice") == .unchanged, "already in: no change (the old tap would take it out)")
        #expect(session.trayState?.tray == ["tray_rice"])
        session.removeFromTray("tray_fish")
        #expect(session.trayState?.tray == ["tray_rice"], "not in: no change")
        session.removeFromTray("tray_rice")
        #expect(session.trayState?.tray == [])
        // Fill the tray, then one more: the tray stays, the engine says `full`.
        let limitGroups = Set(tray.groups.filter { $0.role == .limit }.map(\.key))
        let keys = tray.items.filter { !limitGroups.contains($0.group) }.map(\.key)
        for key in keys.prefix(tray.capacity) { #expect(session.addToTray(key) == .added) }
        let full = session.trayState?.tray
        #expect(full?.count == tray.capacity)
        if let extra = keys.dropFirst(tray.capacity).first {
            #expect(session.addOutcome(extra) == .full)
            #expect(session.addToTray(extra) == .full)
            #expect(session.trayState?.tray == full)
            #expect(session.trayState?.message == .full)
        }
    }

    /// SK-072: a `limit` item never goes on the tray, before any room check, and is never ticked;
    /// the flag is about the last tap only, and a tray that already succeeded stays `balanced`.
    @Test func limitItemIsRefused() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        let tray = try #require(session.tray)
        #expect(tray.successWhen == .allRequiredAndNoLimit)
        #expect(session.addOutcome("tray_candy") == .refused)
        #expect(session.trayState?.refused == false, "addOutcome only looks")
        #expect(session.addToTray("tray_candy") == .refused)
        #expect(session.trayState?.tray == [])
        #expect(session.trayState?.refused == true)
        #expect(session.trayState?.full == false)
        #expect(session.trayState?.hasLimited == false, "nothing of the limit group is on the tray")
        #expect(session.trayState?.message == .hasLimited)
        #expect(session.trayMessage == tray.messages.hasLimited)
        #expect(session.progress.tray == [])
        #expect(session.addToTray("tray_candy") == .refused, "twice: still refused, tray unchanged")
        #expect(session.trayState?.tray == [])
        #expect(session.addToTray("tray_rice") == .added)
        #expect(session.trayState?.refused == false)
        // Fill to the tray's capacity and success, then try the limit item again.
        for key in ["tray_fish", "tray_greens"] { session.addToTray(key) }
        #expect(session.trayState?.success == true)
        #expect(session.addToTray("tray_soda") == .refused)
        #expect(session.trayState?.success == true)
        #expect(session.trayState?.refused == true)
        #expect(session.trayState?.message == .balanced, "T2: the tray's message stays balanced")
        #expect(session.trayState?.tray == ["tray_rice", "tray_fish", "tray_greens"])
        // The voice for the refused item is always `has_limited`, after its name.
        let soda = try #require(tray.items.first { $0.key == "tray_soda" })
        #expect(session.trayRefusedUtterance(soda).id == "play.refused.tray_soda")
        #expect(session.trayRefusedUtterance(soda).clips
                == session.utterance("x", soda.label, tray.messages.hasLimited).clips)
    }

    /// The hint flag goes in the attempts' folder, per child.
    @Test func hintFlagPerChild() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        #expect(session.playHintFirstTime)
        session.markPlayHintSeen()
        #expect(!session.playHintFirstTime)
        #expect(!harness.session().playHintFirstTime, "the next lesson or a new launch: not again")
    }
}

/// SK-073 A: the touch lock around a drag and the clean-tap rule (`PlayTouchGate`). XCUITest
/// cannot put two fingers on two cells, so the rule is tested here with times from outside.
@Suite struct PlayTouchGateTests {
    private let targets = PlayTouchGate.Target.allCases

    @Test func openWhenNothingMoves() {
        let gate = PlayTouchGate()
        for target in targets {
            #expect(gate.accepts(target, at: 10))
            #expect(gate.acceptsTap(target, at: 10))
        }
    }

    /// While a picture is lifted (and while it flies, slides or bounces home), every other button
    /// is ignored: shelf cells, picks on the tray, chips, the speaker, the arrow, the header.
    @Test func lockedWhileDragging() {
        var gate = PlayTouchGate()
        gate.lifted()
        for target in targets {
            #expect(!gate.accepts(target, at: 10), "\(target) during the drag")
            #expect(!gate.acceptsTap(target, at: 100), "\(target): still moving, however late")
        }
        gate.dropped(at: 11, reduceMotion: false)
        #expect(!gate.accepts(.shelfCell, at: 11.5), "dropped, still sliding home")
        #expect(gate.opensAt == nil)
    }

    /// 0.29 s after the picture is still: still ignored; 0.31 s: taken.
    @Test func lockLasts0_3sAfterSettling() {
        var gate = PlayTouchGate()
        gate.lifted()
        gate.dropped(at: 20, reduceMotion: false)
        gate.settled(at: 20.28)
        for target in targets {
            #expect(!gate.accepts(target, at: 20.28 + 0.29), "\(target) at 0.29 s")
            #expect(gate.accepts(target, at: 20.28 + 0.31), "\(target) at 0.31 s")
        }
        #expect(gate.opensAt == 20.28 + 0.3)
    }

    /// Reduce Motion: nothing slides, the lock counts from the drop.
    @Test func reduceMotionCountsFromTheDrop() {
        var gate = PlayTouchGate()
        gate.lifted()
        gate.dropped(at: 5, reduceMotion: true)
        #expect(!gate.accepts(.trayItem, at: 5.29))
        #expect(gate.accepts(.trayItem, at: 5.31))
    }

    /// A new lift during the lock locks again until that picture settles.
    @Test func newLiftLocksAgain() {
        var gate = PlayTouchGate()
        gate.lifted()
        gate.settled(at: 1)
        gate.lifted()
        #expect(!gate.accepts(.shelfCell, at: 3))
    }

    /// Clean tap: the finger moved less than 12 pt, any direction.
    @Test func cleanTapSlop() {
        #expect(PlayTouchGate.isCleanTap(translation: .zero))
        #expect(PlayTouchGate.isCleanTap(translation: CGSize(width: 11.9, height: 0)))
        #expect(!PlayTouchGate.isCleanTap(translation: CGSize(width: 12, height: 0)))
        #expect(!PlayTouchGate.isCleanTap(translation: CGSize(width: 0, height: -12)))
        #expect(!PlayTouchGate.isCleanTap(translation: CGSize(width: 9, height: 9)), "12.7 pt diagonally")
        #expect(PlayTouchGate.isCleanTap(translation: CGSize(width: 8, height: 8)), "11.3 pt diagonally")
    }

    /// A touch that moved 12 pt is not a tap, whether the button's action comes before or just
    /// after the finger-up; a later clean tap counts again.
    @Test func movedTouchIsNotATap() {
        var gate = PlayTouchGate()
        gate.fingerMoved(at: 0.9)
        #expect(!gate.acceptsTap(.shelfCell, at: 1), "action before the gesture's end")
        #expect(gate.accepts(.shelfCell, at: 1), "the lock itself is open (no picture lifted)")
        gate.fingerUp(at: 2)
        #expect(!gate.acceptsTap(.shelfCell, at: 2.05), "action just after the gesture's end")
        #expect(gate.acceptsTap(.shelfCell, at: 2.2), "the next, clean tap")
        gate.fingerUp(at: 5)
        #expect(gate.acceptsTap(.shelfCell, at: 5), "a finger-up with no move changes nothing")
    }

    /// T6: the "finger moved" mark can never stay on. Its finger-up reported twice (the gesture's
    /// state reset and its end) is one finger-up; never reported, the mark expires 1.5 s after the
    /// finger last moved; a finger still moving keeps it (refreshed at most every 0.5 s).
    @Test func movedTouchNeverSticks() {
        #expect(PlayTouchGate.movedTouchExpiry == 1.5)
        #expect(PlayTouchGate.movedTouchRefresh == 0.5)

        // Both roads report the finger-up: the second changes nothing.
        var gate = PlayTouchGate()
        gate.fingerMoved(at: 0)
        gate.fingerUp(at: 1)
        gate.fingerUp(at: 1.1)
        #expect(gate.movedTouchEnded == 1)
        #expect(gate.acceptsTap(.shelfCell, at: 1.2))

        // The finger-up never came: refused while it may still be moving, accepted after 1.5 s.
        var stuck = PlayTouchGate()
        stuck.fingerMoved(at: 10)
        #expect(stuck.fingerMoving)
        #expect(!stuck.acceptsTap(.shelfCell, at: 11.49))
        #expect(stuck.acceptsTap(.shelfCell, at: 11.5), "the mark expired: the screen is not dead")
        #expect(stuck.acceptsTap(.trayItem, at: 60))

        // A finger that keeps moving keeps its mark.
        var moving = PlayTouchGate()
        moving.fingerMoved(at: 20)
        #expect(!moving.needsMoveRefresh(at: 20.4))
        #expect(moving.needsMoveRefresh(at: 20.5))
        moving.fingerMoved(at: 21.5)
        #expect(!moving.acceptsTap(.shelfCell, at: 22.75), "moved 1.25 s ago")
        #expect(moving.acceptsTap(.shelfCell, at: 23))
        moving.fingerUp(at: 23.5)
        #expect(!moving.needsMoveRefresh(at: 30), "no mark, nothing to refresh")
        #expect(!moving.acceptsTap(.shelfCell, at: 23.625), "the finger-up window still holds")
        #expect(moving.acceptsTap(.shelfCell, at: 23.75))

        // The expiry never opens the lock of a lifted picture.
        var lifted = PlayTouchGate()
        lifted.fingerMoved(at: 0)
        lifted.lifted()
        #expect(!lifted.acceptsTap(.shelfCell, at: 5))
    }
}

/// SK-073 B: the drag's numbers and the choice of the drag mode.
@Suite struct PlayDragModeTests {
    @Test func metrics() {
        #expect(PlayDragMetrics.holdDuration == 0.2)
        #expect(PlayDragMetrics.holdSlop == 20)
        #expect(PlayDragMetrics.dragStart == 12)
        #expect(PlayDragMetrics.touchLock == 0.3)
        #expect(PlayTouchGate.cleanTapSlop == PlayDragMetrics.dragStart, "one number for the drag start and the clean tap")
        #expect(PlayTouchGate.lockAfterSettle == 0.3)
    }

    @Test func modeNumbers() {
        #expect(PlayDragMode.immediate.liftsOnMove)
        #expect(PlayDragMode.immediate.disablesScroll)
        #expect(PlayDragMode.immediate.holdSlop == 12)
        #expect(PlayDragMode.immediate.holdDuration == 0.2)
        #expect(!PlayDragMode.hold.liftsOnMove)
        #expect(!PlayDragMode.hold.disablesScroll)
        #expect(PlayDragMode.hold.holdSlop == 20)
        #expect(PlayDragMode.hold.holdDuration == 0.2)
    }

    /// The grid's height: rows of `cell`, 10 pt between them.
    @Test func shelfHeight() {
        #expect(PlayShelfLayout.Shelf(columns: 2, cell: 120).height(itemCount: 6) == 380)
        #expect(PlayShelfLayout.Shelf(columns: 3, cell: 96).height(itemCount: 10) == 414)
        #expect(PlayShelfLayout.Shelf(columns: 3, cell: 96).height(itemCount: 9) == 308)
        #expect(PlayShelfLayout.Shelf(columns: 4, cell: 124).height(itemCount: 8) == 258)
    }

    /// The shelf fits the room left on the first screen: immediate; it does not: hold; not
    /// measured yet: hold (never steals a scroll).
    @Test func modeFromTheRoom() {
        // `nui-song-va-bien/03` on iPhone 16: 6 items, about 400 pt: two columns that fill it.
        let room: CGFloat = 400
        let fits = PlayShelfLayout.shelf(itemCount: 6, isRegular: false, room: room)
        #expect(PlayDragMode.of(shelf: fits, itemCount: 6, room: room) == .immediate)
        // Two columns at their tallest (132) leave room: still immediate.
        let tall = PlayShelfLayout.shelf(itemCount: 4, isRegular: false, room: 600)
        #expect(PlayDragMode.of(shelf: tall, itemCount: 4, room: 600) == .immediate)
        // Little room (large text): three columns of 96 do not fit two rows in 150.
        let dense = PlayShelfLayout.shelf(itemCount: 6, isRegular: false, room: 150)
        #expect(dense.columns == 3)
        #expect(PlayDragMode.of(shelf: dense, itemCount: 6, room: 150) == .hold)
        // 10 items, iPhone: four rows of 96 (414) in 380: hold.
        let ten = PlayShelfLayout.shelf(itemCount: 10, isRegular: false, room: 380)
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: 380) == .hold)
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: 414) == .immediate)
        // iPad portrait, 6 items of 150 in two rows (310) under a 250 pt room: hold.
        let pad = PlayShelfLayout.shelf(itemCount: 6, isRegular: true, room: 250)
        #expect(PlayDragMode.of(shelf: pad, itemCount: 6, room: 250) == .hold)
        #expect(PlayDragMode.of(shelf: fits, itemCount: 6, room: nil) == .hold)
    }

    /// T4: while the hint makes the bubble taller, a page that no longer fits drags by holding
    /// (a swipe scrolls); one that still fits stays immediate; not measured: hold.
    @Test func modeWhileTheHintShows() {
        let ten = PlayShelfLayout.Shelf(columns: 3, cell: 96)  // 414 pt
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: 420, hintExtra: 0) == .immediate, "no hint")
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: 420, hintExtra: 6) == .immediate, "still fits, 1 pt rounding")
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: 420, hintExtra: 30) == .hold, "the hint pushes it out")
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: 420, hintExtra: -40) == .immediate, "a shorter hint gives nothing")
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: 420, hintExtra: nil) == .hold, "hint not measured")
        #expect(PlayDragMode.of(shelf: ten, itemCount: 10, room: nil, hintExtra: 0) == .hold)
        #expect(PlayDragMode.immediate.name == "immediate")
        #expect(PlayDragMode.hold.name == "hold")
    }
}

/// SK-073 C3: the Pick button's printed words follow the profile's language mode.
@Suite struct PlayPickTitleTests {
    @Test func titles() {
        #expect(PlayPickTitle.key == "lesson.play.zoom.pick")
        #expect(PlayPickTitle.title(en: "Pick it", vi: "Chọn", mode: .enFirst, isExplorer: true) == "Pick it")
        #expect(PlayPickTitle.title(en: "Pick it", vi: "Chọn", mode: .viFirst, isExplorer: true) == "Chọn")
        #expect(PlayPickTitle.title(en: "Pick it", vi: "Chọn", mode: .bilingual, isExplorer: true) == "Pick it · Chọn")
        #expect(PlayPickTitle.title(en: "Pick it", vi: "Chọn", mode: .bilingual, isExplorer: false) == "Pick it", "Discoverer A2")
        #expect(PlayPickTitle.title(en: "Pick it", vi: "Chọn", mode: .viFirst, isExplorer: false) == "Chọn")
    }
}
