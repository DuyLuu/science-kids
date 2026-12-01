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

    static func make() -> XCUIApplication {
        let app = XCUIApplication()
        app.launchEnvironment.merge(muteEnvironment) { _, new in new }
        return app
    }
}
