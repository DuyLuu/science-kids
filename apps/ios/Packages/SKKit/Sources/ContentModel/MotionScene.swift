import Foundation

// SK-188: `motion_scene` of block.schema.json (`MotionScene` and the `Scene*` $defs), a page of
// Học (Discoverer) that plays a cut-paper scene along one progress variable `t`, with spoken
// marks (cues) and a guess before it. Hand-written to the contract of the ticket ("Hợp đồng
// `motion_scene`", dev 20/12). The app reads loosely, like the rest of ContentModel: an unknown
// `shape`, `prop` or `ease` decodes, and the renderer skips the layer or the track (or eases
// linearly), never the scene. A scene this build cannot play at all (a newer `version`, no cue,
// an empty axis) decodes as an unknown block (`LearnBlock`), so the lesson plays without it.

/// Học: a motion scene shown as its own page after the page of group `afterGroup`.
public struct MotionScene: ContentBlock, Codable, Hashable {
    /// The highest block `version` this build renders (schema v1).
    public static let supportedVersion = 1
    public static let type = "motion_scene"

    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    /// Key of a group of the lesson's `explore_groups`: the scene page comes right after that
    /// group's page.
    public let afterGroup: Key
    /// The scene's name: VoiceOver label of the scene, never read aloud.
    public let title: BilingualText
    public let frame: SceneFrame
    public let axis: SceneAxis
    /// Drawing order: the first layer is at the bottom.
    public let layers: [SceneLayer]
    public let tracks: [SceneTrack]
    /// Strictly increasing `t` (validate).
    public let cues: [SceneCue]
    public let predict: ScenePredict

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case afterGroup = "after_group"
        case title, frame, axis, layers, tracks, cues, predict
    }

    public init(
        id: UUID, key: Key, version: Int = 1, minAppVersion: String? = nil, afterGroup: Key, title: BilingualText,
        frame: SceneFrame, axis: SceneAxis, layers: [SceneLayer], tracks: [SceneTrack], cues: [SceneCue], predict: ScenePredict
    ) {
        self.id = id
        self.key = key
        self.version = version
        self.minAppVersion = minAppVersion
        self.afterGroup = afterGroup
        self.title = title
        self.frame = frame
        self.axis = axis
        self.layers = layers
        self.tracks = tracks
        self.cues = cues
        self.predict = predict
    }

    /// Whether this build can play the scene: a version it knows, a real axis, at least one cue,
    /// cues in order inside the axis, a frame with an area, a guess with choices.
    public var isPlayable: Bool {
        guard version <= Self.supportedVersion, axis.max > axis.min, frame.width > 0, frame.height > 0,
              !cues.isEmpty, predict.options.count >= 2 else { return false }
        for (index, cue) in cues.enumerated() {
            guard cue.t >= axis.min, cue.t <= axis.max else { return false }
            if index > 0, cue.t <= cues[index - 1].t { return false }
        }
        return true
    }

    /// Layers whose `shape` this build cannot draw (left out of the drawing, logged).
    public var unknownShapes: [String] {
        layers.compactMap { layer in
            guard layer.kind == .primitive else { return nil }
            if case .unknown(let name) = layer.primitive { return name }
            return nil
        }
    }
}

/// `frame`: the scene's logical box in units `u` (1 u = 1 pt at scale 1). Origin top left, y down.
public struct SceneFrame: Codable, Hashable, Sendable {
    public let width: Double
    public let height: Double

    public init(width: Double, height: Double) {
        self.width = width
        self.height = height
    }

    /// `height / width`, the scene's shape on every screen.
    public var aspect: Double { width > 0 ? height / width : 0 }
}

/// `axis`: what `t` runs over. `unit` only describes it (`day`, `second`, `stage`); the app never
/// prints a number on the slider, every word of the axis is in `label`.
public struct SceneAxis: Codable, Hashable, Sendable {
    public let unit: String
    public let min: Double
    public let max: Double
    public let label: BilingualText

    public init(unit: String, min: Double, max: Double, label: BilingualText) {
        self.unit = unit
        self.min = min
        self.max = max
        self.label = label
    }

    public func clamp(_ t: Double) -> Double {
        Swift.min(Swift.max(t, min), max)
    }
}

/// `orbit`: the layer's centre goes round `(cx, cy)` at `radius`, by `orbit_angle`.
public struct SceneOrbit: Codable, Hashable, Sendable {
    public let cx: Double
    public let cy: Double
    public let radius: Double

    public init(cx: Double, cy: Double, radius: Double) {
        self.cx = cx
        self.cy = cy
        self.radius = radius
    }
}

/// The three shapes the app draws itself (ticket SK-188, decision 9 and dev's contract).
public enum ScenePrimitive: Hashable, Sendable {
    case litDisc
    case waveRing
    case glowDots
    /// A shape of a newer build: the layer is left out.
    case unknown(String)

    public init(name: String) {
        switch name {
        case "lit_disc": self = .litDisc
        case "wave_ring": self = .waveRing
        case "glow_dots": self = .glowDots
        default: self = .unknown(name)
        }
    }

    public static let knownNames = ["lit_disc", "wave_ring", "glow_dots"]
}

/// A layer: a cut-paper picture (`kind: image`), a shape the app draws (`kind: primitive`) or two
/// lines of words on the picture (`kind: label`, vòng 2: "From above · Nhìn từ trên").
public struct SceneLayer: Codable, Hashable, Sendable {
    public enum Kind: String, Codable, Hashable, Sendable {
        case image
        case primitive
        case label

        public init(from decoder: any Decoder) throws {
            let raw = try decoder.singleValueContainer().decode(String.self)
            // Anything else reads as a primitive of no known shape, so it is left out.
            self = Kind(rawValue: raw) ?? .primitive
        }
    }

    public let key: Key
    public let kind: Kind
    public let image: ContentImage?
    public let shape: String?
    /// A key of `color.palette` in the design tokens (`SceneColor` of the schema).
    public let color: String?
    public let darkColor: String?
    public let x: Double
    public let y: Double
    public let w: Double
    public let h: Double
    public let rotation: Double?
    public let opacity: Double?
    public let scale: Double?
    public let angle: Double?
    public let radius: Double?
    public let fill: Double?
    public let orbit: SceneOrbit?
    public let orbitAngle: Double?
    public let thickness: Double?
    public let dots: Int?
    public let dotSize: Double?
    /// `kind: label`: the words (EN over VI, smaller), never read aloud.
    public let label: BilingualText?
    /// `kind: label`: `leading` (default) or `center`, see `SceneLabelAnchor`.
    public let anchor: String?
    /// `kind: label`: `light` (light words on a dark picture, default) or `dark`.
    public let tone: String?

    enum CodingKeys: String, CodingKey {
        case key, kind, image, shape, color
        case darkColor = "dark_color"
        case x, y, w, h, rotation, opacity, scale, angle, radius, fill, orbit
        case orbitAngle = "orbit_angle"
        case thickness, dots
        case dotSize = "dot_size"
        case label, anchor, tone
    }

    public init(
        key: Key, kind: Kind, image: ContentImage? = nil, shape: String? = nil, color: String? = nil, darkColor: String? = nil,
        x: Double, y: Double, w: Double = 0, h: Double = 0, rotation: Double? = nil, opacity: Double? = nil, scale: Double? = nil,
        angle: Double? = nil, radius: Double? = nil, fill: Double? = nil, orbit: SceneOrbit? = nil, orbitAngle: Double? = nil,
        thickness: Double? = nil, dots: Int? = nil, dotSize: Double? = nil,
        label: BilingualText? = nil, anchor: String? = nil, tone: String? = nil
    ) {
        self.key = key
        self.kind = kind
        self.image = image
        self.shape = shape
        self.color = color
        self.darkColor = darkColor
        self.x = x
        self.y = y
        self.w = w
        self.h = h
        self.rotation = rotation
        self.opacity = opacity
        self.scale = scale
        self.angle = angle
        self.radius = radius
        self.fill = fill
        self.orbit = orbit
        self.orbitAngle = orbitAngle
        self.thickness = thickness
        self.dots = dots
        self.dotSize = dotSize
        self.label = label
        self.anchor = anchor
        self.tone = tone
    }

    /// `w`, `h` are required for pictures and shapes; a label has none (0).
    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        key = try c.decode(Key.self, forKey: .key)
        kind = try c.decode(Kind.self, forKey: .kind)
        image = try c.decodeIfPresent(ContentImage.self, forKey: .image)
        shape = try c.decodeIfPresent(String.self, forKey: .shape)
        color = try c.decodeIfPresent(String.self, forKey: .color)
        darkColor = try c.decodeIfPresent(String.self, forKey: .darkColor)
        x = try c.decode(Double.self, forKey: .x)
        y = try c.decode(Double.self, forKey: .y)
        if kind == .label {
            w = try c.decodeIfPresent(Double.self, forKey: .w) ?? 0
            h = try c.decodeIfPresent(Double.self, forKey: .h) ?? 0
        } else {
            w = try c.decode(Double.self, forKey: .w)
            h = try c.decode(Double.self, forKey: .h)
        }
        rotation = try c.decodeIfPresent(Double.self, forKey: .rotation)
        opacity = try c.decodeIfPresent(Double.self, forKey: .opacity)
        scale = try c.decodeIfPresent(Double.self, forKey: .scale)
        angle = try c.decodeIfPresent(Double.self, forKey: .angle)
        radius = try c.decodeIfPresent(Double.self, forKey: .radius)
        fill = try c.decodeIfPresent(Double.self, forKey: .fill)
        orbit = try c.decodeIfPresent(SceneOrbit.self, forKey: .orbit)
        orbitAngle = try c.decodeIfPresent(Double.self, forKey: .orbitAngle)
        thickness = try c.decodeIfPresent(Double.self, forKey: .thickness)
        dots = try c.decodeIfPresent(Int.self, forKey: .dots)
        dotSize = try c.decodeIfPresent(Double.self, forKey: .dotSize)
        label = try c.decodeIfPresent(BilingualText.self, forKey: .label)
        anchor = try c.decodeIfPresent(String.self, forKey: .anchor)
        tone = try c.decodeIfPresent(String.self, forKey: .tone)
    }

    /// The shape to draw; `nil` for a picture layer.
    public var primitive: ScenePrimitive? {
        guard kind == .primitive else { return nil }
        return ScenePrimitive(name: shape ?? "")
    }

    /// Defaults of the contract ("Giá trị mặc định của lớp").
    public static let defaultThickness = 6.0
    public static let defaultDots = 12
    public static let defaultDotSize = 5.0

    /// The colour key, with the contract's default for each shape.
    public var colorKey: String {
        if let color { return color }
        switch primitive {
        case .glowDots: return "vang_hoe"
        default: return "giay"
        }
    }

    public var darkColorKey: String { darkColor ?? "cham_deep" }

    /// `kind: label` with words to show (a label without `label` is left out).
    public var labelText: BilingualText? { kind == .label ? label : nil }
    public var labelAnchor: SceneLabelAnchor { SceneLabelAnchor(rawValue: anchor ?? "") ?? .leading }
    public var labelTone: SceneLabelTone { SceneLabelTone(rawValue: tone ?? "") ?? .light }
}

/// Where `(x, y)` of a label is: the start of the EN line (`leading`, on its baseline, as `<text
/// x y>` of the designer's SVG) or its middle (`center`, also on the EN baseline); the VI line
/// sits under it, aligned the same way.
public enum SceneLabelAnchor: String, Sendable {
    case leading
    case center
}

/// `light`: light words for a dark picture; `dark`: dark words for a light one.
public enum SceneLabelTone: String, Sendable {
    case light
    case dark
}

/// One keyframe: value `v` at `t`, eased to the next keyframe by `ease` (default `linear`).
public struct SceneKeyframe: Codable, Hashable, Sendable {
    public let t: Double
    public let v: Double
    public let ease: String?

    public init(t: Double, v: Double, ease: String? = nil) {
        self.t = t
        self.v = v
        self.ease = ease
    }
}

/// A track: the values of one property of one layer along `t`.
public struct SceneTrack: Codable, Hashable, Sendable {
    public let key: Key
    public let layer: Key
    /// `x y scale rotation opacity angle radius fill orbit_angle`; another name is ignored.
    public let prop: String
    public let frames: [SceneKeyframe]

    public init(key: Key, layer: Key, prop: String, frames: [SceneKeyframe]) {
        self.key = key
        self.layer = layer
        self.prop = prop
        self.frames = frames
    }
}

/// A spoken mark: at `t` the subtitle and the voice are `say`, VoiceOver's value is `alt`.
public struct SceneCue: Codable, Hashable, Sendable {
    public let key: Key
    public let t: Double
    /// Seconds the app takes to run from the cue before to this one (1–4, default 3).
    public let runSeconds: Double?
    public let say: Spoken
    public let alt: BilingualText

    enum CodingKeys: String, CodingKey {
        case key, t
        case runSeconds = "run_seconds"
        case say, alt
    }

    public init(key: Key, t: Double, runSeconds: Double? = nil, say: Spoken, alt: BilingualText) {
        self.key = key
        self.t = t
        self.runSeconds = runSeconds
        self.say = say
        self.alt = alt
    }
}

/// The guess before the scene: never scored, never saved, never sent (ticket decision 3).
public struct ScenePredict: Codable, Hashable, Sendable {
    public let question: Spoken
    public let options: [SceneOption]
    public let explanationCorrect: Spoken
    public let explanationWrong: Spoken

    enum CodingKeys: String, CodingKey {
        case question, options
        case explanationCorrect = "explanation_correct"
        case explanationWrong = "explanation_wrong"
    }

    public init(question: Spoken, options: [SceneOption], explanationCorrect: Spoken, explanationWrong: Spoken) {
        self.question = question
        self.options = options
        self.explanationCorrect = explanationCorrect
        self.explanationWrong = explanationWrong
    }

    public func option(_ key: Key) -> SceneOption? {
        options.first { $0.key == key }
    }

    /// Whether the guess `key` is the right one (an unknown key never is).
    public func isCorrect(_ key: Key) -> Bool {
        option(key)?.correct == true
    }

    /// The explanation for the guess `key`.
    public func explanation(for key: Key) -> Spoken {
        isCorrect(key) ? explanationCorrect : explanationWrong
    }
}

public struct SceneOption: Codable, Hashable, Sendable {
    public let key: Key
    public let label: Spoken
    public let image: ContentImage?
    /// `true` on exactly one choice; absent on the others.
    public let correct: Bool?

    public init(key: Key, label: Spoken, image: ContentImage? = nil, correct: Bool? = nil) {
        self.key = key
        self.label = label
        self.image = image
        self.correct = correct
    }
}
