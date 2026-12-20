import Foundation

/// SK-188 vòng 2 (tester lỗi 4): the app's version, read from its one source,
/// `apps/ios/Config/Base.xcconfig` (`MARKETING_VERSION`, what Info.plist gets), so the tests
/// that open the built pack "as this app" follow the app when it moves on (0.4.0 → 0.5.0 broke
/// them when the numbers were written here).
enum MarketingVersion {
    static let current: String = {
        var dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let file = dir.appendingPathComponent("apps/ios/Config/Base.xcconfig")
            if let text = try? String(contentsOf: file, encoding: .utf8) {
                for line in text.split(separator: "\n") {
                    let parts = line.split(separator: "=", maxSplits: 1).map { $0.trimmingCharacters(in: .whitespaces) }
                    if parts.count == 2, parts[0] == "MARKETING_VERSION", !parts[1].isEmpty { return parts[1] }
                }
            }
            dir.deleteLastPathComponent()
        }
        preconditionFailure("MARKETING_VERSION not found in apps/ios/Config/Base.xcconfig above \(#filePath)")
    }()
}
