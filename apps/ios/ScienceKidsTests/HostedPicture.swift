import DesignSystem
import Foundation
import SwiftUI
import Testing
import UIKit

/// A screen shown in the test host at any size (`show`), or written as a picture to look at
/// (`write`, only with `SK_SHOT_DIR` set; SK-214, SK-215). On an iPhone it can draw an iPad's
/// layout: the views and sizes are the app's, but it is not a run on an iPad.
@MainActor
enum HostedPicture {
    nonisolated static var folder: URL? {
        ProcessInfo.processInfo.environment["SK_SHOT_DIR"].flatMap { $0.isEmpty ? nil : URL(fileURLWithPath: $0) }
    }

    /// The view in a window of its own; the caller hides the window when done.
    static func show(_ view: some View, size: CGSize, reduceMotion: Bool = true) throws -> UIWindow {
        let scene = try #require(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        let window = UIWindow(windowScene: scene)
        window.frame = CGRect(origin: .zero, size: size)
        window.rootViewController = UIHostingController(
            rootView: view.environment(\.reduceMotionOverride, reduceMotion).frame(width: size.width, height: size.height)
        )
        window.isHidden = false
        return window
    }

    static func write(_ view: some View, size: CGSize, name: String) async throws {
        let folder = try #require(folder)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let window = try show(view, size: size)
        defer { window.isHidden = true }
        try await Task.sleep(for: .seconds(1.5))
        let image = UIGraphicsImageRenderer(size: size).image { _ in
            window.drawHierarchy(in: window.bounds, afterScreenUpdates: true)
        }
        try #require(image.pngData()).write(to: folder.appendingPathComponent("\(name).png"))
    }
}
