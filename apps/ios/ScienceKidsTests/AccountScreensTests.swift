import Foundation
import Profiles
import Sync
import Testing
@testable import ScienceKids

// SK-182 screens (round 2): what the views lean on, without a simulator run of the views.

@MainActor
@Suite struct AccountScreensTests {
    /// Decision 10: a two-digit number (11–19) times a one-digit one (3–9); the typed answer is
    /// read as digits only.
    @Test func gateProblemsStayInRange() {
        var generator = SystemRandomNumberGenerator()
        for _ in 0..<200 {
            let problem = GateProblem.random(using: &generator)
            #expect((11...19).contains(problem.left))
            #expect((3...9).contains(problem.right))
        }
        let problem = GateProblem(left: 13, right: 7)
        #expect(problem.accepts("91"))
        #expect(problem.accepts(" 9 1 "))
        #expect(!problem.accepts("90"))
        #expect(!problem.accepts(""))
    }

    /// Every account error has a line in the catalog (A4, A5): no raw key on screen.
    @Test func everyErrorHasItsLine() {
        let errors: [AccountError] = [.invalidEmail, .wrongCode, .expiredCode, .tooManyRequests, .offline, .emailTaken, .noAccount, .noSession, .notConfigured, .server("x")]
        for error in errors {
            let key = AccountMessage.keyName(for: error)
            for language in ["en", "vi"] {
                #expect(AccountVoice.text(key, language: language) != key, "\(key) missing in \(language)")
            }
        }
        let adds: [AddProfileError] = [.offline, .limitReached, .needsAccount, .refused("x"), .saveFailed, .unavailable, .needsServer]
        for error in adds {
            let key = AccountMessage.keyName(for: error)
            #expect(AccountVoice.text(key, language: "vi") != key, "\(key)")
        }
    }

    /// The four ui-voice lines read their own language's words; without clips nothing plays.
    @Test func voiceLinesAreSilentWithoutClips() {
        #expect(AccountVoice.text("who.title.discoverer", language: "vi") == "Hôm nay ai học nào?")
        #expect(AccountVoice.text("gate.child_hint", language: "en") != "gate.child_hint")
        let line = AccountVoice.utterance(keys: ["who.title.explorer", "who.hint.explorer"], voice: .both, catalog: nil)
        #expect(line.isEmpty)
    }

    /// Home's avatar opens "Ai đang học?" with a way back; choosing a profile closes it.
    @Test func pickerFromHomeCanClose() throws {
        let device = AccountAppTests.Device()
        defer { device.cleanUp() }
        let minh = try AccountAppTests.profile("Minh")
        let su = try AccountAppTests.profile("Su", avatar: "meo")
        try device.store.save(ProfileLibrary(profiles: [minh, su], activeId: minh.id))
        let model = device.model(server: nil)
        #expect(model.needsProfilePick)
        #expect(!model.pickerCanClose, "on launch the child must choose")
        model.closeProfilePicker()
        #expect(model.needsProfilePick)
        #expect(model.switchProfile(to: minh.id))
        #expect(model.canPickProfile)
        model.showProfilePicker()
        #expect(model.needsProfilePick && model.pickerCanClose)
        model.closeProfilePicker()
        #expect(!model.needsProfilePick && model.profile == minh)
        model.showProfilePicker()
        #expect(model.switchProfile(to: su.id))
        #expect(!model.needsProfilePick && !model.pickerCanClose && model.profile == su)
    }

    /// A9: no profile and accounts on → the waiting screen from the first frame until the
    /// Keychain is read; a guest then goes to Welcome.
    @Test func restoringCoversTheFirstFrame() async {
        let device = AccountAppTests.Device()
        defer { device.cleanUp() }
        let model = device.model(server: AppFakeServer())
        #expect(model.isRestoring)
        await model.restoreAccountIfNeeded()
        #expect(!model.isRestoring)
        #expect(model.profile == nil)

        let off = device.model(server: AppFakeServer(), accounts: false)
        #expect(!off.isRestoring, "accounts off: Welcome at once")
    }

    /// The guest card on sign-up counts the profile's own finished lessons.
    @Test func guestCardCountsOwnLessons() throws {
        let device = AccountAppTests.Device()
        defer { device.cleanUp() }
        let minh = try AccountAppTests.profile("Minh")
        try device.store.save(ProfileLibrary(profiles: [minh]))
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 3, child: minh.id, lesson: SyncAppTests.lesson))
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 2, child: UUID(), lesson: SyncAppTests.lesson))
        let model = device.model(server: nil)
        #expect(model.finishedLessons(of: minh) == 1)
    }
}
