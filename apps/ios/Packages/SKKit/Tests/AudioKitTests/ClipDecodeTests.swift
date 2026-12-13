import AVFoundation
import Foundation
import Testing
@testable import AudioKit

/// SK-119: clips go from AAC `.m4a` to Opus 16 kbps mono in `.caf`. UI tests run muted (SK-113),
/// so these tests are the proof that the app's player class decodes the new clips: they open real
/// files with `ClipFormat.player(for:)` (what `AVClipBackend` plays and what
/// `AVClipBackend.duration(of:)` and `MutedClipBackend.headerDuration` read) and read a length.
@Suite struct ClipDecodeTests {
    /// `Fixtures/clip-opus-16k-mono.caf`: made from `clip-aac-64k-mono.m4a` (an EN clip of
    /// `content/.audio/en`, 1.375 s) with
    /// `ffmpeg -i clip-aac-64k-mono.m4a -c:a libopus -b:a 16k -application voip -ac 1 -f caf`.
    static func fixture(_ name: String) throws -> Data {
        let url = try #require(Bundle.module.url(forResource: name, withExtension: nil, subdirectory: "Fixtures"))
        return try Data(contentsOf: url)
    }

    @Test func sniffsTheContainer() throws {
        #expect(ClipFormat(sniffing: try Self.fixture("clip-opus-16k-mono.caf")) == .caf)
        #expect(ClipFormat(sniffing: try Self.fixture("clip-aac-64k-mono.m4a")) == .m4a)
        #expect(ClipFormat(sniffing: Data("not audio".utf8)) == .unknown)
        #expect(ClipFormat(sniffing: Data()) == .unknown)
        #expect(ClipFormat.caf.fileTypeHint == AVFileType.caf.rawValue)
        #expect(ClipFormat.unknown.fileTypeHint == nil)
    }

    @Test func decodesOpusInCaf() throws {
        let data = try Self.fixture("clip-opus-16k-mono.caf")
        let player = try ClipFormat.player(for: data)
        #expect(player.prepareToPlay(), "Core Audio opens an Opus decoder")
        #expect(player.numberOfChannels == 1)
        #expect((player.format.settings[AVFormatIDKey] as? NSNumber)?.uint32Value == kAudioFormatOpus)
        // 1.375 s of speech; the caf from ffmpeg carries no priming count, so ~1.42 s.
        #expect(player.duration > 1.2 && player.duration < 1.6, "duration \(player.duration)")
    }

    @Test func stillDecodesAacInM4a() throws {
        let data = try Self.fixture("clip-aac-64k-mono.m4a")
        let player = try ClipFormat.player(for: data)
        #expect(player.prepareToPlay())
        #expect(abs(player.duration - 1.375) < 0.05, "duration \(player.duration)")
    }

    @MainActor
    @Test func backendsReadTheLengthOfBothFormats() throws {
        for name in ["clip-opus-16k-mono.caf", "clip-aac-64k-mono.m4a"] {
            let data = try Self.fixture(name)
            let fromPlayer = try #require(AVClipBackend().duration(of: data), "\(name)")
            #expect(fromPlayer > 1.2 && fromPlayer < 1.6, "\(name): \(fromPlayer)")
            #if DEBUG
            let fromMuted = try #require(MutedClipBackend.headerDuration(data), "\(name)")
            #expect(fromMuted == fromPlayer, "\(name)")
            #endif
        }
    }
}

/// SK-119: one `.caf` clip of the pack built by content-cli (`content/.build/pack`, not in git).
/// Skipped when there is no pack or the pack still holds `.m4a` clips (before the SK-119 build).
@Suite struct PackClipDecodeTests {
    /// `content/.build/pack`, seven levels up from this file (AudioKitTests, Tests, SKKit, Packages, ios, apps).
    static let packRoot: URL = URL(fileURLWithPath: #filePath)
        .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        .deletingLastPathComponent()
        .appendingPathComponent("content/.build/pack")

    struct AudioAsset {
        let path: String
        let size: Int
        let lang: String
    }

    /// The first audio asset of each language whose path ends in `.caf`, from the manifest.
    static func cafAssets() -> [AudioAsset] {
        let manifest = packRoot.appendingPathComponent("catalog/v1/manifest.json")
        guard let data = try? Data(contentsOf: manifest),
              let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let assets = json["assets"] as? [[String: Any]] else { return [] }
        var found: [String: AudioAsset] = [:]
        for asset in assets {
            guard asset["kind"] as? String == "audio", let path = asset["path"] as? String,
                  path.hasSuffix(".caf"), let lang = asset["lang"] as? String, found[lang] == nil else { continue }
            found[lang] = AudioAsset(path: path, size: (asset["size"] as? NSNumber)?.intValue ?? -1, lang: lang)
            if found.count == 2 { break }
        }
        return found.values.sorted { $0.lang < $1.lang }
    }

    @Test(.enabled(if: !PackClipDecodeTests.cafAssets().isEmpty, "no SK-119 pack with .caf clips in content/.build/pack"))
    func decodesACafClipOfThePack() throws {
        for asset in Self.cafAssets() {
            let data = try Data(contentsOf: Self.packRoot.appendingPathComponent(asset.path))
            #expect(data.count == asset.size, "\(asset.path): size as in the manifest")
            #expect(ClipFormat(sniffing: data) == .caf, "\(asset.path)")
            let player = try ClipFormat.player(for: data)
            #expect(player.prepareToPlay(), "\(asset.path)")
            #expect((player.format.settings[AVFormatIDKey] as? NSNumber)?.uint32Value == kAudioFormatOpus, "\(asset.path)")
            #expect(player.duration > 0, "\(asset.lang) \(asset.path): duration \(player.duration)")
        }
    }
}
