import Foundation
import LessonPlayer
import Profiles
import Sync
import Testing
@testable import ScienceKids

// SK-183, tester: criteria no other test covered. D7 (the explain screen counts the lessons not
// sent yet) and D9 (the account gone while a lesson is open: the lesson is not cut, the account
// goes when it closes).

@MainActor
@Suite struct AccountManageGapTests {
    /// D7: two finished lessons the server has not got (offline) → `deletionSummary().unsent` = 2;
    /// once they are sent → 0.
    @Test func explainCountsTheLessonsNotSentYet() async throws {
        let device = AccountAppTests.Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await AccountManageAppTests.parentDevice(["Lan"], server: server, device: device)
        await server.setOffline(true)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 2, child: kids[0].id))
        try device.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 1, child: kids[0].id))
        await model.syncNow()
        #expect(model.deletionSummary().unsent == 2)
        await server.setOffline(false)
        await model.sync?.sendEverything()
        #expect(model.deletionSummary().unsent == 0)
    }

    /// D9: `account_not_found` while a lesson is open → nothing changes on screen (the profile and
    /// the lesson stay, no slip); when the lesson closes the account leaves the device.
    @Test func accountGoneWaitsForTheLessonToClose() async throws {
        let device = AccountAppTests.Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await AccountManageAppTests.parentDevice(["Lan"], server: server, device: device)
        model.path = [.lesson(topicID: UUID(), lessonID: UUID())]
        #expect(model.isLessonOpen)
        await server.deleteElsewhere("parent-1")
        try device.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids[0].id))
        await model.syncNow()
        await AccountManageAppTests.settle { model.welcomeNotice != nil }
        #expect(model.welcomeNotice == nil, "no slip while the child is in the lesson")
        #expect(model.profile != nil, "the profile stays while the lesson is open")
        #expect(model.pendingAccountLoss == .accountNotFound)

        model.path = []
        model.lessonClosed()
        await AccountManageAppTests.settle { model.welcomeNotice != nil }
        #expect(model.welcomeNotice == .accountGone)
        #expect(model.profile == nil)
        #expect(model.pendingAccountLoss == nil)
    }
}
