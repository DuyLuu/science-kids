import AVFoundation

/// The container of a clip, read from its first bytes (SK-119).
///
/// Packs built before SK-119 hold AAC in `.m4a`; packs from SK-119 on hold Opus 16 kbps in a Core
/// Audio `.caf`. The app reads both: the pack and the UI-voice manifest name each file, and
/// `AVAudioPlayer(data:)` gets the matching type hint here, so nothing depends on a file extension.
public enum ClipFormat: Equatable, Sendable {
    /// Core Audio Format (`caff` magic), Opus since SK-119.
    case caf
    /// MPEG-4 audio (`ftyp` box at byte 4), AAC before SK-119.
    case m4a
    /// Anything else: no hint, Core Audio tries every parser.
    case unknown

    public init(sniffing data: Data) {
        let bytes = [UInt8](data.prefix(8))
        if bytes.count >= 4, bytes[0..<4] == [0x63, 0x61, 0x66, 0x66] {  // "caff"
            self = .caf
        } else if bytes.count >= 8, bytes[4..<8] == [0x66, 0x74, 0x79, 0x70] {  // "ftyp"
            self = .m4a
        } else {
            self = .unknown
        }
    }

    /// The `fileTypeHint` for `AVAudioPlayer(data:fileTypeHint:)`.
    public var fileTypeHint: String? {
        switch self {
        case .caf: AVFileType.caf.rawValue
        case .m4a: AVFileType.m4a.rawValue
        case .unknown: nil
        }
    }

    /// An `AVAudioPlayer` for `data` (not played), with the hint of its container.
    public static func player(for data: Data) throws -> AVAudioPlayer {
        try AVAudioPlayer(data: data, fileTypeHint: ClipFormat(sniffing: data).fileTypeHint)
    }
}
