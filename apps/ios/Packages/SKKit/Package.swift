// swift-tools-version: 6.0
// SKKit: the in-house modules of the Science Kids iOS app (technical-plan B7.1).
// One package, one target per module, each with its own test target.
// One external dependency, approved in docs/ios-test-build.md section 5: supabase-swift, only its
// Auth and PostgREST products, used by `Sync` alone (SK-022). Pinned to an exact version; the
// resolved versions of its own dependencies are kept in apps/ios/Package.resolved (bootstrap.sh).
import Foundation
import PackageDescription

let package = Package(
    name: "SKKit",
    // The app is iOS 17+. macOS 14 (SK-166) only lets `swift build` / `swift test` resolve the
    // package on a Mac: supabase-swift's Auth needs macOS 13, `@Observable` macOS 14. It changes
    // nothing on iOS; which targets build on macOS is written in SK-166 (ios-dev 11/12).
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [
        .library(name: "DesignSystem", targets: ["DesignSystem"]),
        .library(name: "ContentModel", targets: ["ContentModel"]),
        .library(name: "LessonEngine", targets: ["LessonEngine"]),
        .library(name: "ContentKit", targets: ["ContentKit"]),
        .library(name: "LessonPlayer", targets: ["LessonPlayer"]),
        .library(name: "AudioKit", targets: ["AudioKit"]),
        .library(name: "Profiles", targets: ["Profiles"]),
        .library(name: "Sync", targets: ["Sync"]),
        .library(name: "Reports", targets: ["Reports"]),
    ],
    dependencies: [
        .package(url: "https://github.com/supabase/supabase-swift.git", exact: "2.55.4"),
    ],
    targets: [
        // Style E tokens, paper components, motion presets, LayoutMetrics (SK-007, SK-008).
        .target(name: "DesignSystem"),
        // Hand-written Codable models matching content schema v1 (SK-009).
        .target(name: "ContentModel"),
        // Pure scoring rules: no I/O, no dependencies; checked against shared test vectors (SK-010).
        .target(name: "LessonEngine"),
        // Reads content: a folder of schema files (SK-011) or a content pack checked against its
        // manifest, sha256 and size of pack.json and of each asset (SK-016).
        .target(name: "ContentKit", dependencies: ["ContentModel"]),
        // Plays a lesson step by step (SK-012).
        .target(
            name: "LessonPlayer",
            dependencies: ["DesignSystem", "ContentModel", "LessonEngine", "AudioKit", "Profiles"]
        ),
        // EN / VI clip playback: one utterance at a time, AVAudioPlayer, session .ambient for now,
        // no autoplay under VoiceOver, preloading (SK-016).
        .target(name: "AudioKit"),
        // Child profile on the device: fields of `child_profiles` (B5.3), JSON file store,
        // language_mode → voice_mode suggestion (B4.1). Foundation only (SK-011).
        .target(name: "Profiles"),
        // Guest session, child profile on the server, offline queue of lesson attempts, home data
        // (SK-022). The only module that talks to the network.
        .target(
            name: "Sync",
            dependencies: [
                "Profiles",
                .product(name: "Auth", package: "supabase-swift"),
                .product(name: "PostgREST", package: "supabase-swift"),
            ]
        ),
        // SK-185: the parent report as the parent reads it: the server's numbers and ids
        // (`Sync.ParentReport`) with the syllabus and `report-index.json` laid over them. Pure.
        .target(name: "Reports", dependencies: ["ContentModel", "Sync"]),

        .testTarget(name: "DesignSystemTests", dependencies: ["DesignSystem"]),
        .testTarget(name: "ContentModelTests", dependencies: ["ContentModel"]),
        .testTarget(name: "LessonEngineTests", dependencies: ["LessonEngine"]),
        .testTarget(name: "ContentKitTests", dependencies: ["ContentKit"]),
        .testTarget(name: "LessonPlayerTests", dependencies: ["LessonPlayer", "LessonEngine", "ContentModel", "ContentKit", "Profiles", "AudioKit", "DesignSystem"]),
        // SK-119: real clips (Opus `.caf`, AAC `.m4a`) decoded by the app's player class.
        .testTarget(name: "AudioKitTests", dependencies: ["AudioKit"], resources: [.copy("Fixtures")]),
        .testTarget(name: "ProfilesTests", dependencies: ["Profiles"]),
        .testTarget(name: "SyncTests", dependencies: ["Sync", "Profiles", .product(name: "Auth", package: "supabase-swift")]),
        .testTarget(name: "ReportsTests", dependencies: ["Reports", "ContentModel", "Sync"], resources: [.copy("Fixtures")]),
    ]
)

// SK-166: `SKKIT_PORTABLE=1 swift test` on a Mac runs the modules that use no UIKit (ContentModel,
// LessonEngine, ContentKit, Profiles, Sync, Reports) and their tests. DesignSystem, AudioKit and
// LessonPlayer draw with UIKit / AVAudioSession and are built and tested for iOS only
// (`xcodebuild … -destination 'generic/platform=iOS Simulator'`). Xcode never sets the variable,
// so the app's package is unchanged.
if ProcessInfo.processInfo.environment["SKKIT_PORTABLE"] == "1" {
    let iOSOnly: Set<String> = ["DesignSystem", "AudioKit", "LessonPlayer"]
    package.targets.removeAll { target in
        iOSOnly.contains(target.name) || iOSOnly.contains(where: { target.name == "\($0)Tests" })
    }
    package.products.removeAll { iOSOnly.contains($0.name) }
}
