import DesignSystem
import Foundation
import Testing
import UIKit
@testable import ScienceKids

/// Topic list, layout A (designer `topic-lessons-spec.md` 2.2, 30/11): the sizes per age group
/// and width class, and the thumbs of the true/false cards in the asset catalog.
@Suite struct TopicListMetricsTests {
    @Test func discovererPhone() {
        let m = TopicListMetrics(ageGroup: .discoverer, isRegular: false)
        #expect(m.thumb == 68 && m.thumbRadius == 8 && m.rowMinHeight == 80 && m.gap == 14)
        #expect(m.title.size == 16 && m.caption.size == 13 && m.seal == 24 && m.listGap == 2)
        #expect(m.nextThumb == 84 && m.nextMinHeight == 104 && m.nextTitle.size == 17 && m.play == 48)
        #expect(m.nextRadius(.discoverer) == Tokens.AgeGroup.discoverer.radius)
    }

    @Test func explorerPhone() {
        let m = TopicListMetrics(ageGroup: .explorer, isRegular: false)
        #expect(m.thumb == 76 && m.thumbRadius == 12 && m.rowMinHeight == 88 && m.gap == 16)
        #expect(m.title.size == 17 && m.caption.size == 14 && m.seal == 28 && m.listGap == 4)
        #expect(m.nextThumb == 96 && m.nextMinHeight == 116 && m.nextTitle.size == 18 && m.play == 56)
        #expect(m.nextRadius(.explorer) == Tokens.AgeGroup.explorer.radius)
    }

    @Test func iPadFrame() {
        for group in [Tokens.AgeGroup.discoverer, .explorer] {
            let m = TopicListMetrics(ageGroup: group, isRegular: true)
            #expect(m.thumb == 84 && m.thumbRadius == 10 && m.rowMinHeight == 96 && m.gap == 18)
            #expect(m.nextThumb == 112 && m.nextMinHeight == 132 && m.nextTitle.size == 20 && m.play == 56)
            #expect(m.nextRadius(group) == 10)
        }
    }

    /// Every row is at least the age group's touch target, on the phone and on iPad.
    @Test func rowsAreAtLeastTheTouchTarget() {
        for group in [Tokens.AgeGroup.discoverer, .explorer] {
            for regular in [false, true] {
                let m = TopicListMetrics(ageGroup: group, isRegular: regular)
                #expect(m.rowMinHeight >= group.touchTarget)
                #expect(m.nextMinHeight >= group.touchTarget)
            }
        }
    }

    /// The flat thumbs of designer 30/11 are in the catalog under the same names.
    @MainActor @Test func trueFalseThumbsAreInTheCatalog() {
        #expect(UIImage(named: "ArtExplorerThumbUp") != nil)
        #expect(UIImage(named: "ArtExplorerThumbDown") != nil)
    }
}
