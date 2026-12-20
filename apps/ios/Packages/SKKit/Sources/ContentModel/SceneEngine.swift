import Foundation

// SK-188: the pure part of a motion scene, the same numbers on every platform (contract "Hợp
// đồng `motion_scene`" §2): keyframes at `t`, the layer state, the cue at `t`, how long each
// stretch runs, and the geometry of the three primitives (`lit_disc`, `wave_ring`, `glow_dots`).
// No SwiftUI, no clock: `ScenePlayback` drives `t`, the views draw what this file computes.

// MARK: - Easing and keyframes

/// The named easings of a keyframe (`frames[k].ease`, applied from `frames[k]` to `frames[k+1]`).
public enum SceneEase: String, Sendable, CaseIterable {
    case linear
    case easeIn = "ease_in"
    case easeOut = "ease_out"
    case easeInOut = "ease_in_out"
    case hold

    /// An absent or unknown name eases linearly.
    public init(name: String?) {
        self = name.flatMap(SceneEase.init(rawValue:)) ?? .linear
    }

    /// `e(u)` for `u` in [0, 1].
    public func apply(_ u: Double) -> Double {
        switch self {
        case .linear: u
        case .easeIn: u * u
        case .easeOut: 1 - (1 - u) * (1 - u)
        case .easeInOut: 3 * u * u - 2 * u * u * u
        case .hold: 0
        }
    }
}

public enum SceneTimeline {
    /// The value of `frames` at `t`: before the first keyframe its value, after the last its
    /// value; in between `v_k + (v_{k+1} − v_k) · e(u)` with `frames[k].t ≤ t < frames[k+1].t`.
    /// No rounding. `nil` for an empty track.
    public static func value(_ frames: [SceneKeyframe], at t: Double) -> Double? {
        guard let first = frames.first, let last = frames.last else { return nil }
        if t <= first.t { return first.v }
        if t >= last.t { return last.v }
        // The segment containing t (frames strictly increasing by validate; a flat one is skipped).
        for index in 0..<(frames.count - 1) {
            let a = frames[index], b = frames[index + 1]
            guard a.t <= t, t < b.t else { continue }
            let span = b.t - a.t
            guard span > 0 else { return b.v }
            let u = (t - a.t) / span
            return a.v + (b.v - a.v) * SceneEase(name: a.ease).apply(u)
        }
        return last.v
    }
}

// MARK: - Layer state at t

/// The properties a track may move (`prop`, a closed list in the schema).
public enum SceneProp: String, Sendable, CaseIterable {
    case x, y, scale, rotation, opacity, angle, radius, fill
    case orbitAngle = "orbit_angle"
}

/// Everything needed to draw one layer at one `t`, in frame units `u` and degrees.
public struct SceneLayerState: Hashable, Sendable {
    public let key: Key
    /// Centre of the layer (the orbit applied).
    public var x: Double
    public var y: Double
    public var w: Double
    public var h: Double
    /// Degrees, clockwise on the screen, about the centre.
    public var rotation: Double
    public var opacity: Double
    public var scale: Double
    public var angle: Double
    public var radius: Double
    public var fill: Double
}

extension MotionScene {
    /// The track of `prop` for `layer`, if any (the first one: validate allows one).
    public func track(layer: Key, prop: SceneProp) -> SceneTrack? {
        tracks.first { $0.layer == layer && $0.prop == prop.rawValue }
    }

    /// The state of `layer` at `t` (contract: track value, else the layer's own, else default).
    public func state(of layer: SceneLayer, at t: Double) -> SceneLayerState {
        func value(_ prop: SceneProp, _ own: Double?, _ fallback: Double) -> Double {
            if let track = track(layer: layer.key, prop: prop), let v = SceneTimeline.value(track.frames, at: t) { return v }
            return own ?? fallback
        }
        var x = value(.x, layer.x, layer.x)
        var y = value(.y, layer.y, layer.y)
        if let orbit = layer.orbit {
            let a = value(.orbitAngle, layer.orbitAngle, 0) * .pi / 180
            x = orbit.cx + orbit.radius * cos(a)
            y = orbit.cy - orbit.radius * sin(a)
        }
        return SceneLayerState(
            key: layer.key, x: x, y: y, w: layer.w, h: layer.h,
            rotation: value(.rotation, layer.rotation, 0),
            opacity: min(max(value(.opacity, layer.opacity, 1), 0), 1),
            scale: value(.scale, layer.scale, 1),
            angle: value(.angle, layer.angle, 0),
            radius: value(.radius, layer.radius, 0),
            fill: min(max(value(.fill, layer.fill, 0), 0), 1)
        )
    }

    /// Every layer at `t`, bottom first.
    public func states(at t: Double) -> [SceneLayerState] {
        layers.map { state(of: $0, at: t) }
    }

    // MARK: Cues

    /// Index of the cue shown at `t`: the last cue with `cue.t ≤ t` (the first cue before it).
    public func cueIndex(at t: Double) -> Int {
        var index = 0
        for (i, cue) in cues.enumerated() where cue.t <= t + Self.cueTolerance { index = i }
        return index
    }

    /// `t` closer than this to a cue counts as on it (float noise of the slider).
    public static let cueTolerance = 1e-6

    /// Whether `t` has reached the last cue ("tới mốc cuối").
    public func reachesEnd(_ t: Double) -> Bool {
        guard let last = cues.last else { return true }
        return t >= last.t - Self.cueTolerance
    }

    /// Index of the first cue after `t`, `nil` past the last one.
    public func nextCueIndex(after t: Double) -> Int? {
        cues.firstIndex { $0.t > t + Self.cueTolerance }
    }

    /// Index of the cue ◀ goes to: the cue shown, when `t` is past it; else the one before.
    public func previousCueIndex(before t: Double) -> Int? {
        let shown = cueIndex(at: t)
        if t > cues[shown].t + Self.cueTolerance { return shown }
        return shown > 0 ? shown - 1 : nil
    }

    /// Default and bounds of `cue.run_seconds` (contract decision 23 and "≥ 1 s per stretch").
    public static let defaultRunSeconds = 3.0
    public static let runSecondsRange: ClosedRange<Double> = 1...4

    /// Seconds the app runs the stretch that ends at cue `index` (from the cue before it, or from
    /// `axis.min` for the first cue).
    public func runSeconds(toCue index: Int) -> Double {
        let wanted = cues[index].runSeconds ?? Self.defaultRunSeconds
        return min(max(wanted, Self.runSecondsRange.lowerBound), Self.runSecondsRange.upperBound)
    }

    /// Where the stretch that ends at cue `index` starts.
    public func stretchStart(toCue index: Int) -> Double {
        index > 0 ? cues[index - 1].t : axis.min
    }

    /// `t` per second while running toward cue `index`: the stretch's length over its seconds.
    public func speed(toCue index: Int) -> Double {
        (cues[index].t - stretchStart(toCue: index)) / runSeconds(toCue: index)
    }
}

// MARK: - lit_disc

/// The lit part of a disc for a phase angle `e` (contract: `lit_disc`), seen from the northern
/// half of the Earth: `e ∈ (0,180)` lit on the right, `(180,360)` lit on the left, `0` dark, `180`
/// all lit. The terminator is a half ellipse of horizontal semi-axis `R·|cos e|`.
public struct LitDiscGeometry: Hashable, Sendable {
    /// `e mod 360`, in [0, 360).
    public let phase: Double
    /// `+1` lit on the right, `-1` on the left.
    public let side: Double
    /// `cos e`: > 0 crescent (terminator bulges into the lit half), < 0 gibbous.
    public let c: Double

    public init(angle: Double) {
        var e = angle.truncatingRemainder(dividingBy: 360)
        if e < 0 { e += 360 }
        phase = e
        side = e <= 180 ? 1 : -1
        c = cos(e * .pi / 180)
    }

    /// Share of the disc's area that is lit: `(1 − cos e) / 2`.
    public var litFraction: Double { (1 - c) / 2 }

    /// Nothing lit (new Moon): draw the dark disc only.
    public var isDark: Bool { litFraction < 1e-6 }

    /// Horizontal semi-axis of the terminator for a disc of radius `r`.
    public func terminatorSemiAxis(radius r: Double) -> Double { r * abs(c) }

    /// The lit region's outline for a disc of radius `r` centred on (0, 0), y down: the limb on
    /// the lit side from the top to the bottom, then the terminator back to the top. `samples`
    /// points per half. Empty when nothing is lit.
    public func outline(radius r: Double, samples: Int = 48) -> [ScenePoint] {
        guard !isDark, r > 0, samples >= 2 else { return [] }
        var points: [ScenePoint] = []
        // Limb: x = side·√(r² − y²), y from −r to r.
        for i in 0...samples {
            let a = -Double.pi / 2 + Double.pi * Double(i) / Double(samples)
            points.append(ScenePoint(x: side * r * cos(a), y: r * sin(a)))
        }
        // Terminator: x = side·c·√(r² − y²), y from r back to −r (lit where side·x > c·√(r² − y²)).
        for i in 1..<samples {
            let a = Double.pi / 2 - Double.pi * Double(i) / Double(samples)
            points.append(ScenePoint(x: side * c * r * cos(a), y: r * sin(a)))
        }
        return points
    }
}

/// A point in frame units.
public struct ScenePoint: Hashable, Sendable {
    public let x: Double
    public let y: Double

    public init(x: Double, y: Double) {
        self.x = x
        self.y = y
    }
}

// MARK: - wave_ring

/// The arcs of a `wave_ring` (contract): two bands, the outer one's outer edge at `radius`, the
/// inner one's at `radius − 9`, each `thickness` deep toward the centre, over ±16° around
/// `angle` (degrees, 0 = to the right, counter-clockwise on the screen).
public struct WaveRingGeometry: Hashable, Sendable {
    public struct Band: Hashable, Sendable {
        public let inner: Double
        public let outer: Double
    }

    public static let halfSpread = 16.0
    public static let bandGap = 9.0

    public let bands: [Band]
    /// Screen angles of the arc's ends, in degrees, measured clockwise from +x (y down), as
    /// SwiftUI's `Path.addArc` takes them: from `start` to `end`, `start < end`.
    public let start: Double
    public let end: Double

    /// `nil` when there is nothing to draw (`radius ≤ 0` or `opacity ≤ 0`).
    public init?(radius: Double, thickness: Double, angle: Double, opacity: Double) {
        guard radius > 0, opacity > 0 else { return nil }
        let depth = max(thickness, 0)
        var bands: [Band] = []
        for outer in [radius, radius - Self.bandGap] where outer > 0 {
            bands.append(Band(inner: max(outer - depth, 0), outer: outer))
        }
        guard !bands.isEmpty else { return nil }
        self.bands = bands
        // Counter-clockwise content angle a ↔ clockwise screen angle −a.
        start = -angle - Self.halfSpread
        end = -angle + Self.halfSpread
    }

    /// A point of the arc at content angle `a` (degrees, counter-clockwise) and `r`, around `(cx, cy)`.
    public static func point(cx: Double, cy: Double, r: Double, angle a: Double) -> ScenePoint {
        let rad = a * .pi / 180
        return ScenePoint(x: cx + r * cos(rad), y: cy - r * sin(rad))
    }
}

// MARK: - glow_dots

/// The dots of a `glow_dots` layer (contract): an LCG with seed 77, candidates kept at least 11 u
/// apart, bit for bit the same as content-cli's `glowDotPoints` and Android.
public enum GlowDots {
    public static let seed: UInt32 = 77
    public static let minDistance = 11.0
    public static let maxRejectsInARow = 500
    /// Halo radius over `dot_size`, and its opacity over the layer's.
    public static let haloRadiusFactor = 0.95
    public static let haloOpacity = 0.45

    /// `dots` points in the `w × h` box centred on `(x, y)`.
    public static func points(x: Double, y: Double, w: Double, h: Double, dots: Int) -> [ScenePoint] {
        var s = UInt64(seed)
        func next() -> Double {
            s = (s * 1_664_525 + 1_013_904_223) % 4_294_967_296
            return Double(s) / 4_294_967_296
        }
        var points: [ScenePoint] = []
        var rejected = 0
        while points.count < max(dots, 0) {
            let px = x - w / 2 + next() * w
            let py = y - h / 2 + next() * h
            if rejected < maxRejectsInARow, points.contains(where: { hypot($0.x - px, $0.y - py) < minDistance }) {
                rejected += 1
                continue
            }
            rejected = 0
            points.append(ScenePoint(x: px, y: py))
        }
        return points
    }

    /// How many dots are lit: `round(dots · fill)`, half away from zero; dot `k` is lit when `k <` it.
    public static func litCount(dots: Int, fill: Double) -> Int {
        let n = (Double(dots) * min(max(fill, 0), 1)).rounded(.toNearestOrAwayFromZero)
        return min(max(Int(n), 0), dots)
    }
}
