import ContentModel
import Profiles
import Testing
@testable import LessonPlayer

/// SK-186: a Chơi bubble's VoiceOver label carries every line it prints. In "Cả hai" the
/// Vietnamese line under the English one used to be left out of the label (the audit's
/// "Potentially inaccessible text" on the Explorer baskets and the Scientist board).
@MainActor
struct PlayBubbleAccessibilityTests {
    let spoken = Spoken(en: "Tap the pictures for this basket.", vi: "Em chạm vào những hình hợp với giỏ này nhé.")

    @Test func bothLinesWhenTheSecondShows() {
        let label = PlayBubbleAccessibility.label(spoken.en, then: spoken.vi)
        #expect(label == "Tap the pictures for this basket. Em chạm vào những hình hợp với giỏ này nhé.")
    }

    @Test func oneLineWhenTheSecondIsOff() {
        #expect(PlayBubbleAccessibility.label(spoken.en, then: nil) == spoken.en)
        #expect(PlayBubbleAccessibility.label(spoken.en, then: "") == spoken.en)
        #expect(PlayBubbleAccessibility.label(spoken.en, then: spoken.en) == spoken.en, "same words in both languages: once")
    }

    @Test func oneBasketPickGroupSecondLineIsWhatTheBubbleDraws() {
        let group = SortGroup(key: "g", label: Spoken(en: "Plant-eater", vi: "Ăn thực vật"), color: .giDong, image: nil)
        let second = OneBasketBubbleText.secondLine(spoken, name: group, mode: .bilingual)
        #expect(second == "Ăn thực vật. Em chạm vào những hình hợp với giỏ này nhé.")
    }
}
