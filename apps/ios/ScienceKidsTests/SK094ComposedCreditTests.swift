import ContentKit
import Foundation
import Testing
@testable import ScienceKids

/// SK-094: a composed picture (`source: "composed"`) carries `author: "Science Kids"`; the real
/// authors are in `credit.parts`, and CC BY asks to credit each of them. These tests read the
/// packs built in the repo (`content/.build/…`, found from `#filePath`; skipped when not built)
/// and check every CC BY source picture of a composed picture names its author, licence and
/// source, and that "Image credits" shows those lines.
@Suite struct SK094ComposedCreditTests {
    /// The packs the app or the UI tests open: the flat build, the bundle and the full tree.
    static let packFolders = ["pack", "pack-split/bundle", "pack-split/remote"]
    static let hasAnyPack = packFolders.contains { BundledContentTests.repoBuild($0) != nil }

    /// Every CC BY variant (`CC BY 2.0`, `CC BY-SA 4.0`, `CC-BY 3.0`…), not CC0 or public domain.
    static func isCCBY(_ license: String?) -> Bool {
        guard let license else { return false }
        return license.range(of: #"^\s*CC[ -]?BY\b"#, options: [.regularExpression, .caseInsensitive]) != nil
    }

    static func blank(_ text: String?) -> Bool {
        (text?.trimmingCharacters(in: .whitespacesAndNewlines) ?? "").isEmpty
    }

    static func manifest(_ folder: String) throws -> PackManifest? {
        guard let root = BundledContentTests.repoBuild(folder) else { return nil }
        let data = try Data(contentsOf: root.appending(path: "catalog/v1/manifest.json"))
        return try ContentPack.decodeManifest(data)
    }

    /// Composed pictures of a manifest that have at least one CC BY part.
    static func composedWithCCBY(_ manifest: PackManifest) -> [PackManifest.AssetEntry] {
        manifest.assets.filter { entry in
            guard let credit = entry.credit, credit.isComposed else { return false }
            return credit.parts.contains { isCCBY($0.license) }
        }
    }

    /// Each built pack: every composed picture has parts, and every CC BY part has a non-blank
    /// author, licence page and source (name and page). The pack must have some (not vacuous).
    @Test(.enabled(if: hasAnyPack)) func everyCCBYPartNamesItsAuthor() throws {
        for folder in Self.packFolders {
            guard let manifest = try Self.manifest(folder) else { continue }
            let composed = manifest.assets.filter { $0.credit?.isComposed == true }
            let noParts = composed.filter { $0.credit?.parts.isEmpty ?? true }.map { String($0.sha256.prefix(12)) }
            #expect(noParts.isEmpty, "\(folder): composed pictures without parts: \(noParts)")

            let pictures = Self.composedWithCCBY(manifest)
            #expect(!pictures.isEmpty, "\(folder): no composed picture with a CC BY part; the test checks nothing")
            var missing: [String] = []
            var checked = 0
            for entry in pictures {
                for (index, part) in (entry.credit?.parts ?? []).enumerated() where Self.isCCBY(part.license) {
                    checked += 1
                    let name = "\(entry.sha256.prefix(12)) part \(index)"
                    if Self.blank(part.author) { missing.append("\(name): author") }
                    if Self.blank(part.licenseURL) { missing.append("\(name): license_url") }
                    if Self.blank(part.source) { missing.append("\(name): source") }
                    if Self.blank(part.sourceURL) { missing.append("\(name): source_url") }
                }
            }
            #expect(missing.isEmpty, "\(folder): CC BY parts missing credit fields (\(missing.count) of \(checked)): \(missing.prefix(20))")
        }
    }

    /// "Image credits" on the bundle's pictures: each card of a composed picture lists every part,
    /// and each CC BY part shows its author, licence and source lines.
    @Test(.enabled(if: hasAnyPack)) func creditsScreenShowsEveryCCBYPart() throws {
        let folder = try #require(Self.packFolders.first { BundledContentTests.repoBuild($0) != nil })
        let manifest = try #require(try Self.manifest(folder))
        let images = manifest.assets.filter(\.isImage)
        let items = ImageCreditItem.group(images)
        let byID = Dictionary(items.map { ($0.id, $0) }, uniquingKeysWith: { first, _ in first })
        var shownCards = 0
        for entry in Self.composedWithCCBY(manifest) {
            // The card of this picture: the one whose first file is this entry, or that shares its
            // parts (another file of the same picture comes first).
            let item = byID[entry.sha256] ?? items.first { item in
                item.lines.title == entry.credit?.title
                    && item.lines.parts.map(\.author) == (entry.credit?.parts ?? []).map(\.author)
            }
            let card = try #require(item, "no card for \(entry.sha256.prefix(12))")
            let parts = entry.credit?.parts ?? []
            #expect(card.lines.parts.count == parts.count, "\(entry.sha256.prefix(12)): every part on the card")
            for (part, line) in zip(parts, card.lines.parts) where Self.isCCBY(part.license) {
                #expect(line.author == part.author && !Self.blank(line.author))
                #expect(line.license == part.license, "a CC BY part keeps its licence line")
                #expect(line.source == part.source && line.sourceURL == part.sourceURL)
                #expect(line.licenseURL == part.licenseURL)
            }
            if byID[entry.sha256] != nil { shownCards += 1 }
        }
        #expect(shownCards > 0)
    }

    @Test func ccbyMatchesEveryVariant() {
        for license in ["CC BY 2.0", "CC BY 2.5", "CC BY 3.0", "CC BY 4.0", "CC BY-SA 4.0", "cc-by 3.0"] {
            #expect(Self.isCCBY(license), "\(license)")
        }
        for license in ["CC0 1.0", "Public domain", "PDM 1.0", "Science Kids", nil] {
            #expect(!Self.isCCBY(license), "\(license ?? "nil")")
        }
    }

    // MARK: `-SKOpenCredits` (UI test SK094CreditsUITests)

    @Test func launchOptionReadsPrefixes() {
        let options = LaunchOptions(arguments: ["app", "-SKOpenCredits", "0B53f4ef8e59, 277d54fb8beb,"])
        #if DEBUG
        #expect(options.openCredits == ["0b53f4ef8e59", "277d54fb8beb"])
        #else
        #expect(options.openCredits.isEmpty)
        #endif
        #expect(LaunchOptions(arguments: ["app"]).openCredits.isEmpty)
    }

    /// The filter keeps the picked files and the other files of the same picture (only `changes`
    /// differ); nothing picked: every entry.
    @Test func creditsFilterKeepsThePicture() {
        let part = PackManifest.ImageCredit.Part(title: "Rock", author: "Ann", license: "CC BY 2.0", source: "Wikimedia Commons")
        let composed = PackManifest.ImageCredit(title: "Rocks", author: "Science Kids", license: "CC BY 2.0", source: "composed", changes: ["composed"], parts: [part])
        let resized = PackManifest.ImageCredit(title: "Rocks", author: "Science Kids", license: "CC BY 2.0", source: "composed", changes: ["composed", "resized"], parts: [part])
        let other = PackManifest.ImageCredit(title: "Sea", author: "Bo", license: "CC0 1.0", source: "Wikimedia Commons")
        let entries = [
            PackManifest.AssetEntry(sha256: "aa11", size: 1, kind: "image", path: "assets/aa11.webp", credit: composed),
            PackManifest.AssetEntry(sha256: "bb22", size: 1, kind: "image", path: "assets/bb22.webp", credit: resized),
            PackManifest.AssetEntry(sha256: "cc33", size: 1, kind: "image", path: "assets/cc33.webp", credit: other),
        ]
        #expect(AppModel.credits(entries, only: []).map(\.sha256) == ["aa11", "bb22", "cc33"])
        #expect(AppModel.credits(entries, only: ["aa"]).map(\.sha256) == ["aa11", "bb22"])
        #expect(AppModel.credits(entries, only: ["cc3"]).map(\.sha256) == ["cc33"])
        #expect(AppModel.credits(entries, only: ["ff"]).isEmpty)
    }
}
