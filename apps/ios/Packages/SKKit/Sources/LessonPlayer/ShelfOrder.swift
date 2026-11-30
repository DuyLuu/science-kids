import Foundation

/// The order of the things on the Chơi shelf (SK-031, "kệ trung tính"). The content lists the
/// cards in any order, often basket by basket; on the shelf that order would show the baskets
/// before the child picks, so the shelf shuffles the cards once per attempt. The seed is the
/// attempt id: a resumed attempt keeps its shelf, a new one gets another. Nothing here touches
/// scoring (the engine gets keys, not places).
///
/// SK-047: the shuffle is `SeededOrder` (Fisher–Yates on SplitMix64, written out so Android can
/// rebuild it) with the key `"play"`. SK-078: only the key is left (the tray's shuffle is gone).
enum ShelfOrder {
    static let key = "play"
}
