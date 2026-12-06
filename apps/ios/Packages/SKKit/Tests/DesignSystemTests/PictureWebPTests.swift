import CoreGraphics
import Foundation
import ImageIO
import Testing
@testable import DesignSystem

/// SK-120: the pack's pictures are lossy WebP (8 bit sRGB, no alpha, 512/640/800 px). ImageIO
/// decodes WebP by content (iOS 14+), through the same thumbnail path as the JPEGs before.
@Suite struct PictureWebPTests {
    /// 640 × 480 lossy WebP (`cwebp -q 75`, 1916 bytes): a vertical gradient from #C04020 (top)
    /// to #2060A0 (bottom), so a decode that turns or flips the picture is caught. ImageIO cannot
    /// write WebP, hence the embedded bytes.
    static let webp640x480 = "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"

    @Test("SK-120: a WebP decodes, keeps its size when asked for more, and is not turned")
    func decodesWebP() throws {
        let data = try #require(Data(base64Encoded: Self.webp640x480))
        let full = try #require(PictureStore.decode(data, shortSide: 1024))
        #expect(full.pixelWidth == 640 && full.pixelHeight == 480, "never larger than the file")
        let top = try PictureRender.pixel(of: full.cgImage, x: 320, y: 4)
        let bottom = try PictureRender.pixel(of: full.cgImage, x: 320, y: 475)
        #expect(top.red > top.blue && top.red > 150, "top is red: \(top)")
        #expect(bottom.blue > bottom.red && bottom.blue > 120, "bottom is blue: \(bottom)")
    }

    @Test("SK-120: a WebP is downsampled to the box (maxPixelSize), keeping its aspect")
    func downsamplesWebP() throws {
        let data = try #require(Data(base64Encoded: Self.webp640x480))
        // A Chơi shelf cell (96 pt at @3x = 288 px, rounded to 384).
        let side = PictureStore.pixelSide(for: CGSize(width: 96, height: 96), scale: 3)
        #expect(side == 384)
        let cell = try #require(PictureStore.decode(data, shortSide: side))
        #expect(min(cell.pixelWidth, cell.pixelHeight) >= side, "covers the box")
        #expect(cell.pixelWidth < 640, "smaller than the file: \(cell.pixelWidth) × \(cell.pixelHeight)")
        #expect(abs(Double(cell.pixelWidth) / Double(cell.pixelHeight) - 4.0 / 3.0) < 0.02)
        let small = try #require(PictureStore.decode(data, shortSide: 128))
        #expect(small.pixelHeight >= 128 && small.pixelHeight <= 130 && (170...172).contains(small.pixelWidth),
                "\(small.pixelWidth) × \(small.pixelHeight)")
        let whole = try full(data)
        #expect(small.cost < whole.cost / 8, "the decoded bitmap is the small one")
    }

    @Test("SK-120: the store serves a WebP from its loader like a JPEG")
    func storeServesWebP() async throws {
        let data = try #require(Data(base64Encoded: Self.webp640x480))
        let loader = FakePictures(["leaf": data])
        let store = PictureStore(loader: loader)
        let picture = try #require(await store.picture("leaf", side: 256))
        #expect(min(picture.pixelWidth, picture.pixelHeight) >= 256)
        #expect(store.hasPicture("leaf"))
        #expect(store.cachedPicture("leaf", side: 256) === picture)
    }

    private func full(_ data: Data) throws -> DecodedPicture {
        try #require(PictureStore.decode(data, shortSide: 1024))
    }
}

/// SK-120: pictures of the pack built by content-cli (`content/.build/pack`, not in git), read
/// straight from disk as the app reads them (manifest `path`, sha256) and decoded by
/// `PictureStore.decode`. Skipped when there is no pack or it still holds JPEGs.
@Suite struct PackPictureDecodeTests {
    /// `content/.build/pack`, seven levels up from this file (DesignSystemTests, Tests, SKKit, Packages, ios, apps).
    static let packRoot: URL = URL(fileURLWithPath: #filePath)
        .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        .deletingLastPathComponent()
        .appendingPathComponent("content/.build/pack")

    struct ImageAsset {
        let path: String
        let size: Int
        let width: Int
        let height: Int
    }

    /// Every image asset of the manifest whose path ends in `.webp`, in manifest order.
    static func webpAssets() -> [ImageAsset] {
        let manifest = packRoot.appendingPathComponent("catalog/v1/manifest.json")
        guard let data = try? Data(contentsOf: manifest),
              let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let assets = json["assets"] as? [[String: Any]] else { return [] }
        return assets.compactMap { asset in
            guard asset["kind"] as? String == "image", let path = asset["path"] as? String, path.hasSuffix(".webp") else { return nil }
            return ImageAsset(path: path, size: (asset["size"] as? NSNumber)?.intValue ?? -1,
                              width: (asset["width"] as? NSNumber)?.intValue ?? 0,
                              height: (asset["height"] as? NSNumber)?.intValue ?? 0)
        }
    }

    /// `count` assets spread evenly over the manifest (first, last and in between).
    static func spread(_ all: [ImageAsset], count: Int) -> [ImageAsset] {
        guard all.count > count else { return all }
        return (0..<count).map { all[$0 * (all.count - 1) / (count - 1)] }
    }

    static var hasWebPPack: Bool { !webpAssets().isEmpty }

    @Test(.enabled(if: PackPictureDecodeTests.hasWebPPack, "no SK-120 pack with .webp pictures in content/.build/pack"))
    func decodesPicturesOfThePack() throws {
        let sample = Self.spread(Self.webpAssets(), count: 24)
        #expect(sample.count >= 20)
        for asset in sample {
            let data = try Data(contentsOf: Self.packRoot.appendingPathComponent(asset.path))
            #expect(data.count == asset.size, "\(asset.path): size as in the manifest")
            let full = try #require(PictureStore.decode(data, shortSide: 2048), "\(asset.path)")
            #expect(full.pixelWidth == asset.width && full.pixelHeight == asset.height,
                    "\(asset.path): \(full.pixelWidth) × \(full.pixelHeight), manifest \(asset.width) × \(asset.height)")
            #expect(max(full.pixelWidth, full.pixelHeight) <= 800, "\(asset.path): longest side at most 800 (SK-120)")
            #expect(full.cgImage.bitsPerComponent == 8, "\(asset.path): 8 bit")
            let cell = try #require(PictureStore.decode(data, shortSide: 256), "\(asset.path)")
            let wanted = min(256, min(asset.width, asset.height))
            let short = min(cell.pixelWidth, cell.pixelHeight)
            #expect(short >= wanted && short <= wanted + 2, "\(asset.path): short side \(short), wanted \(wanted)")
        }
    }

    /// SK-120 scroll cost: the median time to decode one pack picture (640/512 px WebP) down to a
    /// Chơi shelf cell (96 pt @3x → 384 px), the work each cell does on first show. Measured on
    /// the simulator (host CPU); a loose bound only catches a decode path gone wrong (full size
    /// decode then scale, no ImageIO). The number is printed for the ticket.
    @Test(.enabled(if: PackPictureDecodeTests.hasWebPPack, "no SK-120 pack with .webp pictures in content/.build/pack"))
    func shelfDecodeTime() throws {
        let sample = Self.spread(Self.webpAssets().filter { max($0.width, $0.height) <= 640 }, count: 40)
        #expect(sample.count >= 20)
        let files = try sample.map { try Data(contentsOf: Self.packRoot.appendingPathComponent($0.path)) }
        let side = PictureStore.pixelSide(for: CGSize(width: 96, height: 96), scale: 3)
        var times: [Double] = []
        let clock = ContinuousClock()
        for data in files {
            let elapsed = clock.measure { _ = PictureStore.decode(data, shortSide: side) }
            times.append(Double(elapsed.components.attoseconds) / 1e15 + Double(elapsed.components.seconds) * 1000)
        }
        times.sort()
        let median = times[times.count / 2]
        let p90 = times[times.count * 9 / 10]
        print("SK-120 shelf decode (\(files.count) WebP to \(side) px): median \(String(format: "%.2f", median)) ms, p90 \(String(format: "%.2f", p90)) ms, max \(String(format: "%.2f", times.last ?? 0)) ms")
        #expect(median < 20, "median decode \(median) ms (budget: 12 cells within a few frames)")
    }
}
