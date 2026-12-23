import ContentKit
import ContentModel
import DesignSystem
import Foundation
import LessonEngine
import LessonPlayer
import Profiles
import SwiftUI
import Testing
import UIKit

/// SK-214: the rule under a multi choice's bubble has room in the iPad words zone, portrait and
/// landscape. Laid out with the iPad's `LayoutMetrics` inside the app's test host, so it runs on
/// an iPhone simulator: it checks the text against the zone's width, not an iPad. The run on an
/// iPad is `SK112QuizIPadUITests`.
///
/// With `SK_SHOT_DIR` set it also writes each whole screen as a picture, to look at.
@MainActor
@Suite struct SK214IPadRuleLayoutTests {
    static let sizes: [(name: String, size: CGSize)] = [
        ("ipad11-portrait", CGSize(width: 834, height: 1210)),
        ("ipad11-landscape", CGSize(width: 1210, height: 834)),
        ("mini-portrait", CGSize(width: 744, height: 1133)),
        ("mini-landscape", CGSize(width: 1133, height: 744)),
    ]

    static func repo(_ relative: String) -> URL {
        // <repo>/apps/ios/ScienceKidsTests/<this file>
        (0..<4).reduce(URL(fileURLWithPath: #filePath)) { url, _ in url.deletingLastPathComponent() }
            .appendingPathComponent(relative)
    }

    static func lesson() throws -> Lesson {
        try ContentDecoder().decodeLesson(from: Data(contentsOf: repo(
            "apps/ios/TestContent/discoverer/fixture-discoverer-multi/01-fixture-discoverer-multi-lesson.json"
        )))
    }

    static func metrics(_ size: CGSize) -> LayoutMetrics {
        LayoutMetrics(widthClass: .regular, containerWidth: size.width, containerHeight: size.height)
    }

    /// The longest `instruction` of a multi choice in pack 173d488466f4 (5 questions).
    static let longest = "Em chọn đáp án đúng (có thể nhiều hơn một)."

    /// The instructions of the fixture and the longest of the pack: one line in portrait, at most
    /// two in the landscape column.
    @Test func theRuleHasRoomInTheWordsZone() throws {
        let rules = try Self.lesson().warmup.compactMap(\.instruction).flatMap { [$0.en, $0.vi] } + [Self.longest]
        #expect(rules.count == 5)
        for (name, size) in Self.sizes {
            let metrics = Self.metrics(size)
            let landscape = metrics.ipadZones == .landscape
            let zone = landscape ? metrics.ipadLeadWidth : metrics.ipadContentWidth
            for rule in rules {
                let text = Text(verbatim: rule).typography(Tokens.Typography.body).fixedSize(horizontal: false, vertical: true)
                let host = UIHostingController(rootView: text)
                let oneLine = host.sizeThatFits(in: CGSize(width: 10_000, height: 10_000))
                let shown = host.sizeThatFits(in: CGSize(width: zone, height: 10_000))
                print("SK-214 \(name): zone \(zone), '\(rule)' needs \(oneLine.width), height \(shown.height) of one line \(oneLine.height)")
                #expect(shown.width <= zone, "\(name): '\(rule)' is wider than the zone")
                #expect(shown.height < oneLine.height * (landscape ? 2.5 : 1.5), "\(name): '\(rule)' takes too many lines")
            }
        }
    }

    @Test(.enabled(if: ProcessInfo.processInfo.environment["SK_SHOT_DIR"] != nil), arguments: LanguageMode.allCases)
    func pictures(mode: LanguageMode) async throws {
        let folder = URL(fileURLWithPath: try #require(ProcessInfo.processInfo.environment["SK_SHOT_DIR"]))
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let rules = try LessonRules.load(from: Data(contentsOf: Self.repo("content/rules.json")), ageGroup: "discoverer")
        let scene = try #require(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        for (name, size) in Self.sizes.prefix(2) {
            let session = LessonSession(
                lesson: try Self.lesson(), rules: rules,
                context: .init(childId: UUID(), timeZone: .current, languageMode: mode, voiceMode: .both),
                store: nil
            )
            let view = LessonPlayerView(
                session: session,
                heading: LessonHeading(topicTitle: try Self.lesson().title, lessonNumber: 1, lessonCount: 1),
                onExit: {}, onShowCards: {}
            )
            .environment(\.layoutMetrics, Self.metrics(size))
            .environment(\.horizontalSizeClass, .regular)
            .environment(\.reduceMotionOverride, true)
            .frame(width: size.width, height: size.height)
            let window = UIWindow(windowScene: scene)
            window.frame = CGRect(origin: .zero, size: size)
            window.rootViewController = UIHostingController(rootView: view)
            window.isHidden = false
            try await Task.sleep(for: .seconds(1.5))
            let image = UIGraphicsImageRenderer(size: size).image { _ in
                window.drawHierarchy(in: window.bounds, afterScreenUpdates: true)
            }
            window.isHidden = true
            try #require(image.pngData()).write(to: folder.appendingPathComponent("sk214-layout-\(name)-\(mode.rawValue).png"))
        }
    }
}
