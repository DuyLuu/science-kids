import Foundation
import Testing
import UIKit

/// SK-101 (D4): the experiment material icons in the asset catalog (`Material-<id>`,
/// `scripts/import-material-icons.sh` from `design/icons/materials/`).
@Suite struct MaterialIconTests {
    static func materialIds() throws -> [String] {
        let url = try #require(Bundle.main.url(forResource: "rules", withExtension: "json"), "rules.json is bundled")
        let object = try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
        let scientist = try #require(object["scientist"] as? [String: Any])
        let authoring = try #require(scientist["authoring"] as? [String: Any])
        let experiment = try #require(authoring["home_experiment"] as? [String: Any])
        return try #require(experiment["material_ids"] as? [String])
    }

    /// Every `material_ids` of `rules.json › scientist` has its icon; `scissors` is in (pm (a)),
    /// `peanut` is out (pm (b)) and has no image set left.
    @Test func everyMaterialIdHasItsIcon() throws {
        let ids = try Self.materialIds()
        #expect(ids.count >= 44)
        for id in ids {
            #expect(UIImage(named: "Material-\(id)") != nil, "Material-\(id)")
        }
        #expect(ids.contains("scissors"))
        #expect(!ids.contains("peanut"))
        #expect(UIImage(named: "Material-peanut") == nil, "no icon for an id that left the list")
    }

    /// SK-107: the materials of *Đa dạng sự sống* (lesson 1 "Sort your leaves": leaf, paper,
    /// pencil; lesson 7 "Build a seed key": seeds, plate, paper, pencil) are listed and drawn.
    @Test func varietyOfLifeMaterials() throws {
        let ids = Set(try Self.materialIds())
        for id in ["leaf", "paper", "pencil", "seeds", "plate"] {
            #expect(ids.contains(id), "\(id) in rules.json material_ids")
            #expect(UIImage(named: "Material-\(id)") != nil, "Material-\(id)")
        }
    }

    /// SK-108: the materials of *Lịch sử Trái Đất và sự sống* as the pack `cc7854f05ce4` has them
    /// (lesson 3: glass_jar, soil, rice, seeds; lesson 5 "Melting land ice": glass_jar, cup, water,
    /// ice, sticky_tape) are listed and drawn (all icons already in the catalog, none new).
    @Test func earthHistoryMaterials() throws {
        let ids = Set(try Self.materialIds())
        for id in ["glass_jar", "soil", "rice", "seeds", "cup", "water", "ice", "sticky_tape"] {
            #expect(ids.contains(id), "\(id) in rules.json material_ids")
            #expect(UIImage(named: "Material-\(id)") != nil, "Material-\(id)")
        }
    }
}
