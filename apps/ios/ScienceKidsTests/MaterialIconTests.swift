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
}
