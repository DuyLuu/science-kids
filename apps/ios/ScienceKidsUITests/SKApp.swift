import XCTest

/// SK-113: every UI test makes its app here, never with `XCUIApplication()`, so no run makes a
/// sound on the Mac (agents run the tests unattended).
///
/// The app's voice player is muted by `-SKMuteAudio YES` or `SK_MUTE_AUDIO=1` (debug builds
/// only): clips still "play" for their length and end, so lessons go on as with sound. The flag is
/// set as an environment variable because tests assign `launchArguments` wholesale after making
/// the app, which would drop an argument set here; `launchEnvironment` is left alone.
@MainActor
enum SKApp {
    nonisolated static let muteArguments = ["-SKMuteAudio", "YES"]
    nonisolated static let muteEnvironment = ["SK_MUTE_AUDIO": "1"]

    /// SK-124: the app bundles only 4 topics (`content/.build/pack-split/bundle`); the lesson UI
    /// tests of the other topics open the full tree of SK-123 (`pack-split/remote`, every topic,
    /// checked like the bundle) through `SK_CONTENT_PACK` (debug builds only), so they keep
    /// testing lessons, not downloads. Empty when the tree is not built: the app then has its
    /// bundle only. The download tests (`SK124DownloadUITests`) clear it.
    nonisolated static let fullContentPack: String = {
        let root = URL(filePath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
            .appending(path: "../../content/.build/pack-split/remote").standardizedFileURL
        let manifest = root.appending(path: "catalog/v1/manifest.json")
        return FileManager.default.fileExists(atPath: manifest.path) ? root.path : ""
    }()

    static func make() -> XCUIApplication {
        let app = XCUIApplication()
        app.launchEnvironment.merge(muteEnvironment) { _, new in new }
        app.launchEnvironment["SK_CONTENT_PACK"] = fullContentPack
        return app
    }

    /// The app with its bundle only (SK-124): no full tree; `baseURL` sets where topics are
    /// downloaded from (`none`: downloads off); the store starts empty.
    static func makeBundleOnly(baseURL: String) -> XCUIApplication {
        let app = make()
        app.launchEnvironment["SK_CONTENT_PACK"] = ""
        app.launchEnvironment["SK_CONTENT_BASE_URL"] = baseURL
        return app
    }
}
