import ContentModel
import DesignSystem
import Foundation
import LessonPlayer
import Profiles
import SwiftUI
import Testing
@testable import ScienceKids

/// SK-215, pictures to look at (`SK_SHOT_DIR`, see `HostedPicture`). The rules themselves are
/// checked in `MultiCheckTests` and `AppModelTests.settingsRowSaysWhatIsHeard`, the taps in
/// `SK213DoubleCheckUITests` and `OnboardingUITests`.
@MainActor
@Suite(.enabled(if: HostedPicture.folder != nil)) struct SK215PictureTests {
    static let phone = CGSize(width: 393, height: 852)

    /// Cài đặt with each voice that is not the row's own, in both interfaces.
    @Test func settingsRows() async throws {
        for mode in LanguageMode.allCases {
            for voice in VoiceMode.allCases where voice != .matching(mode) {
                let (store, dir) = AppModelTests.tempStore()
                defer { try? FileManager.default.removeItem(at: dir) }
                let app = AppModel(store: store, library: .empty)
                try app.createProfile(ChildProfile.create(displayName: "Minh", avatar: "ech", grade: 3, languageMode: mode, voiceMode: voice))
                let profile = try #require(app.profile)
                for language in ["vi", "en"] {
                    let view = SettingsScreen(app: app, profile: profile)
                        .environment(\.locale, Locale(identifier: language))
                        .environment(\.layoutMetrics, LayoutMetrics(widthClass: .compact, containerWidth: Self.phone.width, containerHeight: Self.phone.height))
                    try await HostedPicture.write(view, size: Self.phone, name: "sk215-settings-\(mode.rawValue)-voice_\(voice.rawValue)-\(language)")
                }
            }
        }
    }

    /// w1 opened again after wells (right) and cars (wrong): wells is chosen, the button is open.
    /// iPhone and the two iPad layouts.
    @Test func reopenedQuestion() async throws {
        let dir = FileManager.default.temporaryDirectory.appendingPathComponent("SK215-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: dir) }
        let lesson = try SK214IPadRuleLayoutTests.lesson()
        let rules = try LessonRules.load(from: Data(contentsOf: SK214IPadRuleLayoutTests.repo("content/rules.json")), ageGroup: "discoverer")
        let child = UUID()
        func open() -> LessonSession {
            LessonSession(
                lesson: lesson, rules: rules,
                context: .init(childId: child, timeZone: .current, languageMode: .bilingual, voiceMode: .both),
                store: AttemptStore(directory: dir)
            )
        }
        let first = open()
        first.submit(.selectedSet(["w1_wells", "w1_cars"]), for: first.warmupItems[0], in: .warmup)
        let phone = LayoutMetrics(widthClass: .compact, containerWidth: Self.phone.width, containerHeight: Self.phone.height)
        let screens = [("iphone16", Self.phone, phone)]
            + SK214IPadRuleLayoutTests.sizes.prefix(2).map { ($0.name, $0.size, SK214IPadRuleLayoutTests.metrics($0.size)) }
        for (name, size, metrics) in screens {
            let again = open()
            #expect(again.tries(for: again.warmupItems[0], in: .warmup).count == 1)
            let view = LessonPlayerView(
                session: again, heading: LessonHeading(topicTitle: lesson.title, lessonNumber: 1, lessonCount: 1),
                onExit: {}, onShowCards: {}
            )
            .environment(\.layoutMetrics, metrics)
            .environment(\.horizontalSizeClass, metrics.isRegular ? .regular : .compact)
            try await HostedPicture.write(view, size: size, name: "sk215-reopened-\(name)")
        }
    }
}
