import Foundation
import Testing
@testable import ContentModel

/// SK-188: the motion scene model and its pure engine (interpolation, cues, run speed, the three
/// primitives' geometry, the page's playback), on hand-made scenes and on the three pilot scenes
/// of `apps/ios/TestContent/discoverer/fixture-discoverer-scene` (made by
/// `apps/ios/scripts/make-scene-fixture.mjs` from the content markdown).
@Suite struct SceneEngineTests {
    // MARK: Helpers

    static let testContent: URL = {
        var dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent("TestContent/discoverer/fixture-discoverer-scene")
            if FileManager.default.fileExists(atPath: candidate.path) { return candidate }
            dir.deleteLastPathComponent()
        }
        fatalError("apps/ios/TestContent/discoverer/fixture-discoverer-scene not found above \(#filePath)")
    }()

    static func fixtureLessons() throws -> [Lesson] {
        let files = try FileManager.default.contentsOfDirectory(at: testContent, includingPropertiesForKeys: nil)
            .filter { $0.pathExtension == "json" && $0.lastPathComponent != "topic.json" }
            .sorted { $0.lastPathComponent < $1.lastPathComponent }
        return try files.map { try ContentDecoder().decodeLesson(from: Data(contentsOf: $0)) }
    }

    static func fixtureScenes() throws -> [MotionScene] {
        try fixtureLessons().compactMap { lesson in
            lesson.learn.lazy.compactMap { block -> MotionScene? in
                if case .motionScene(let scene) = block { return scene }
                return nil
            }.first
        }
    }

    static func s(_ text: String) -> BilingualText { BilingualText(en: text, vi: text) }
    static func spoken(_ text: String) -> Spoken { Spoken(en: text, vi: text) }

    /// A small scene: axis 0…10, cues at 0, 4 (run 2 s), 10 (run 3 s default), one layer whose x
    /// goes 0 → 100 linearly and whose angle eases in.
    static func scene(cues: [(String, Double, Double?)] = [("a", 0, nil), ("b", 4, 2), ("c", 10, nil)], version: Int = 1) -> MotionScene {
        MotionScene(
            id: UUID(), key: "s", version: version, minAppVersion: nil, afterGroup: "g", title: s("Scene"),
            frame: SceneFrame(width: 360, height: 300),
            axis: SceneAxis(unit: "day", min: 0, max: 10, label: s("Days")),
            layers: [
                SceneLayer(key: "dot", kind: .primitive, shape: "lit_disc", x: 0, y: 50, w: 20, h: 20),
            ],
            tracks: [
                SceneTrack(key: "x", layer: "dot", prop: "x", frames: [SceneKeyframe(t: 0, v: 0), SceneKeyframe(t: 10, v: 100)]),
                SceneTrack(key: "angle", layer: "dot", prop: "angle", frames: [SceneKeyframe(t: 0, v: 0, ease: "ease_in"), SceneKeyframe(t: 10, v: 100)]),
            ],
            cues: cues.map { SceneCue(key: $0.0, t: $0.1, runSeconds: $0.2, say: spoken("say \($0.0)"), alt: s("alt \($0.0)")) },
            predict: ScenePredict(
                question: spoken("Q"),
                options: [SceneOption(key: "yes", label: spoken("Yes"), correct: true), SceneOption(key: "no", label: spoken("No"))],
                explanationCorrect: spoken("Right"), explanationWrong: spoken("Not yet")
            )
        )
    }

    // MARK: Interpolation

    @Test func easings() {
        #expect(SceneEase(name: nil) == .linear)
        #expect(SceneEase(name: "bounce") == .linear, "unknown ease falls back to linear")
        #expect(SceneEase.linear.apply(0.25) == 0.25)
        #expect(abs(SceneEase.easeIn.apply(0.5) - 0.25) < 1e-12)
        #expect(abs(SceneEase.easeOut.apply(0.5) - 0.75) < 1e-12)
        #expect(abs(SceneEase.easeInOut.apply(0.25) - 0.15625) < 1e-12)
        #expect(SceneEase.hold.apply(0.99) == 0)
        for ease in SceneEase.allCases where ease != .hold {
            #expect(ease.apply(0) == 0 && abs(ease.apply(1) - 1) < 1e-12, "\(ease)")
        }
    }

    @Test func timelineHoldsOutsideAndEasesInside() {
        // The ease of a stretch is its first frame's (contract: `frames[k].ease`).
        let frames = [SceneKeyframe(t: 2, v: 10, ease: "ease_out"), SceneKeyframe(t: 4, v: 20, ease: "hold"), SceneKeyframe(t: 6, v: 0)]
        #expect(SceneTimeline.value(frames, at: 0) == 10, "before the first frame: its value")
        #expect(SceneTimeline.value(frames, at: 3) == 17.5, "ease_out: 10 + 10·0.75")
        #expect(SceneTimeline.value(frames, at: 5.9) == 20, "hold keeps the value until the frame")
        #expect(SceneTimeline.value(frames, at: 6) == 0)
        #expect(SceneTimeline.value(frames, at: 9) == 0, "after the last frame: its value")
        #expect(SceneTimeline.value([], at: 1) == nil)
    }

    @Test func layerStateFromTracks() {
        let scene = Self.scene()
        let state = scene.state(of: scene.layers[0], at: 5)
        #expect(state.x == 50)
        #expect(state.y == 50, "no track: the layer's own value")
        #expect(abs(state.angle - 25) < 1e-9, "ease_in: 100 · 0.5²")
        #expect(state.opacity == 1 && state.scale == 1, "defaults")
    }

    @Test func orbitPlacesTheLayer() {
        let layer = SceneLayer(key: "moon", kind: .image, x: 0, y: 0, w: 10, h: 10, orbit: SceneOrbit(cx: 100, cy: 100, radius: 50), orbitAngle: 90)
        let scene = MotionScene(
            id: UUID(), key: "o", version: 1, minAppVersion: nil, afterGroup: "g", title: Self.s("O"),
            frame: SceneFrame(width: 360, height: 300), axis: SceneAxis(unit: "day", min: 0, max: 1, label: Self.s("d")),
            layers: [layer], tracks: [], cues: Self.scene().cues, predict: Self.scene().predict
        )
        let state = scene.state(of: layer, at: 0)
        #expect(abs(state.x - 100) < 1e-9 && abs(state.y - 50) < 1e-9, "90° is up (y down on screen)")
    }

    // MARK: Cues and run

    @Test func cueForT() {
        let scene = Self.scene()
        #expect(scene.cueIndex(at: 0) == 0)
        #expect(scene.cueIndex(at: 3.99) == 0)
        #expect(scene.cueIndex(at: 4) == 1)
        #expect(scene.cueIndex(at: 4 - 1e-9) == 1, "float noise of the slider counts as on the cue")
        #expect(scene.cueIndex(at: 9.9) == 1)
        #expect(scene.cueIndex(at: 10) == 2)
        #expect(!scene.reachesEnd(9.9) && scene.reachesEnd(10))
        #expect(scene.nextCueIndex(after: 4) == 2)
        #expect(scene.nextCueIndex(after: 10) == nil)
        #expect(scene.previousCueIndex(before: 5) == 1, "past a cue: back to it")
        #expect(scene.previousCueIndex(before: 4) == 0)
        #expect(scene.previousCueIndex(before: 0) == nil)
    }

    @Test func runSecondsPerStretch() {
        let scene = Self.scene(cues: [("a", 0, nil), ("b", 4, 2), ("c", 10, nil), ("d", 10.5, 0.2), ("e", 11, 9)])
        #expect(scene.runSeconds(toCue: 1) == 2)
        #expect(scene.runSeconds(toCue: 2) == MotionScene.defaultRunSeconds)
        #expect(scene.runSeconds(toCue: 3) == 1, "at least 1 s per stretch")
        #expect(scene.runSeconds(toCue: 4) == 4, "at most 4 s")
        #expect(scene.speed(toCue: 1) == 2, "4 days in 2 s")
        #expect(scene.speed(toCue: 2) == 2, "6 days in 3 s")
        #expect(scene.stretchStart(toCue: 0) == 0)
    }

    // MARK: Primitives

    /// Area of a closed polygon (shoelace).
    static func area(_ points: [ScenePoint]) -> Double {
        var sum = 0.0
        for i in points.indices {
            let a = points[i], b = points[(i + 1) % points.count]
            sum += a.x * b.y - b.x * a.y
        }
        return abs(sum) / 2
    }

    @Test func litDiscFractionAndSide() {
        let r = 100.0
        for (angle, fraction) in [(0.0, 0.0), (90, 0.5), (180, 1.0), (270, 0.5), (45, (1 - cos(Double.pi / 4)) / 2)] {
            let disc = LitDiscGeometry(angle: angle)
            #expect(abs(disc.litFraction - fraction) < 1e-9, "\(angle)")
            if fraction > 0 {
                let lit = Self.area(disc.outline(radius: r, samples: 400)) / (Double.pi * r * r)
                #expect(abs(lit - fraction) < 2e-3, "drawn lit area at \(angle)°: \(lit)")
            }
        }
        #expect(LitDiscGeometry(angle: 0).isDark && LitDiscGeometry(angle: 360).isDark)
        #expect(LitDiscGeometry(angle: 90).side == 1, "waxing: lit on the right")
        #expect(LitDiscGeometry(angle: 270).side == -1, "waning: lit on the left")
        let waxing = LitDiscGeometry(angle: 60).outline(radius: r)
        #expect(waxing.allSatisfy { $0.x >= -r * 0.51 }, "a waxing crescent stays on the right half")
        #expect(abs(LitDiscGeometry(angle: 60).terminatorSemiAxis(radius: r) - 50) < 1e-9)
    }

    @Test func waveRingBandsAndArc() throws {
        let ring = try #require(WaveRingGeometry(radius: 40, thickness: 6, angle: 30, opacity: 1))
        #expect(ring.bands.count == 2)
        #expect(ring.bands[0] == .init(inner: 34, outer: 40))
        #expect(ring.bands[1] == .init(inner: 25, outer: 31), "second band 9 u inside")
        #expect(ring.start == -46 && ring.end == -14, "±16° around the angle, screen degrees (y down)")
        #expect(WaveRingGeometry(radius: 0, thickness: 6, angle: 0, opacity: 1) == nil, "radius 0: nothing")
        #expect(WaveRingGeometry(radius: 40, thickness: 6, angle: 0, opacity: 0) == nil, "opacity 0: nothing")
        let thin = try #require(WaveRingGeometry(radius: 5, thickness: 6, angle: 0, opacity: 1))
        #expect(thin.bands.allSatisfy { $0.inner >= 0 }, "bands never go past the centre")
        let up = WaveRingGeometry.point(cx: 0, cy: 0, r: 10, angle: 90)
        #expect(abs(up.x) < 1e-9 && abs(up.y + 10) < 1e-9, "90° is up on screen")
    }

    /// The contract's vector (dev, SK-188): box x 190, y 102, w 180, h 44, dots 18, seed 77.
    @Test func glowDotsVector() {
        let points = GlowDots.points(x: 190, y: 102, w: 180, h: 44, dots: 18)
        #expect(points.count == 18)
        let expected = [(147.863712, 91.5613), (197.572731, 102.797591), (226.356259, 88.603947)]
        for (point, want) in zip(points, expected) {
            #expect(abs(point.x - want.0) < 1e-6 && abs(point.y - want.1) < 1e-6, "\(point) vs \(want)")
        }
        #expect(GlowDots.points(x: 190, y: 102, w: 180, h: 44, dots: 18) == points, "same seed, same points")
    }

    @Test func glowDotsLitCount() {
        #expect(GlowDots.litCount(dots: 18, fill: 0) == 0)
        #expect(GlowDots.litCount(dots: 18, fill: 0.5) == 9)
        #expect(GlowDots.litCount(dots: 5, fill: 0.5) == 3, "2.5 rounds away from zero")
        #expect(GlowDots.litCount(dots: 18, fill: 1.4) == 18)
        #expect(GlowDots.litCount(dots: 18, fill: -1) == 0)
    }

    // MARK: Decoding

    @Test func pilotScenesDecode() throws {
        let lessons = try Self.fixtureLessons()
        #expect(lessons.count == 3)
        let scenes = try Self.fixtureScenes()
        #expect(scenes.map(\.cues.count) == [6, 5, 5])
        #expect(scenes.allSatisfy { $0.isPlayable })
        #expect(scenes.allSatisfy { $0.unknownShapes.isEmpty })
        let shapes = Set(scenes.flatMap { $0.layers.compactMap(\.shape) })
        #expect(shapes == ["lit_disc", "wave_ring", "glow_dots"])
        for (lesson, scene) in zip(lessons, scenes) {
            let groups = lesson.learn.compactMap { block -> [String]? in
                if case .exploreGroups(let explore) = block { return explore.groups.map(\.key) }
                return nil
            }.flatMap { $0 }
            #expect(groups.contains(scene.afterGroup), "\(lesson.slug): after_group \(scene.afterGroup)")
            #expect(scene.predict.options.filter { $0.correct == true }.count == 1)
            #expect(scene.layers.filter { $0.kind == .image }.allSatisfy { $0.image?.asset != nil }, "\(lesson.slug): every layer has its picture")
        }
    }

    @Test func unplayableSceneBecomesUnknownBlock() throws {
        var object = try JSONSerialization.jsonObject(with: Data(contentsOf: Self.testContent.appendingPathComponent("01-fixture-discoverer-scene-moon.json"))) as! [String: Any]
        var learn = object["learn"] as! [[String: Any]]
        let index = learn.firstIndex { $0["type"] as? String == "motion_scene" }!
        learn[index]["version"] = 2
        object["learn"] = learn
        let lesson = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
        #expect(!lesson.learn.contains { if case .motionScene = $0 { true } else { false } }, "a newer version is skipped, not a crash")
        #expect(lesson.skipped.map(\.path) == ["/learn/\(index)"], "and listed (logged) as skipped")
        #expect(lesson.learn.count == learn.count - 1, "the other blocks stay")
    }

    @Test func unknownShapeDropsOnlyThatLayer() throws {
        var object = try JSONSerialization.jsonObject(with: Data(contentsOf: Self.testContent.appendingPathComponent("03-fixture-discoverer-scene-storm.json"))) as! [String: Any]
        var learn = object["learn"] as! [[String: Any]]
        let index = learn.firstIndex { $0["type"] as? String == "motion_scene" }!
        var layers = learn[index]["layers"] as! [[String: Any]]
        let dots = layers.firstIndex { $0["shape"] as? String == "glow_dots" }!
        layers[dots]["shape"] = "sparkle"
        learn[index]["layers"] = layers
        object["learn"] = learn
        let lesson = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
        let scene = try #require(lesson.learn.lazy.compactMap { if case .motionScene(let s) = $0 { s } else { nil } }.first)
        #expect(scene.unknownShapes == ["sparkle"])
        #expect(scene.layers.count == layers.count, "the layer stays in the model; the canvas skips it")
    }

    /// Vòng 2: `kind: label` (two lines of words on the picture, no `w`, `h`); the moon fixture
    /// has the artboard's two panel names; a track may fade a label.
    @Test func labelLayerDecodes() throws {
        let moon = try #require(try Self.fixtureScenes().first)
        let labels = moon.layers.filter { $0.kind == .label }
        #expect(labels.map(\.key) == ["lbl_above", "lbl_we_see"])
        #expect(labels.map { $0.labelText?.en } == ["From above", "We see"])
        #expect(labels.map { $0.labelText?.vi } == ["Nhìn từ trên", "Bé thấy"])
        #expect(labels.allSatisfy { $0.labelAnchor == .leading && $0.labelTone == .light && $0.w == 0 && $0.h == 0 })
        #expect(moon.unknownShapes.isEmpty, "a label is not an unknown shape")

        let json = #"{"key":"l","kind":"label","label":{"en":"Sun","vi":"Mặt Trời"},"x":20,"y":30,"anchor":"center","tone":"dark","opacity":0.5}"#
        let layer = try JSONDecoder().decode(SceneLayer.self, from: Data(json.utf8))
        #expect(layer.labelAnchor == .center && layer.labelTone == .dark && layer.opacity == 0.5)
        let odd = try JSONDecoder().decode(SceneLayer.self, from: Data(#"{"key":"l","kind":"label","label":{"en":"A","vi":"B"},"x":0,"y":0,"anchor":"side","tone":"grey"}"#.utf8))
        #expect(odd.labelAnchor == .leading && odd.labelTone == .light, "unknown anchor or tone: the defaults")
        #expect(throws: (any Error).self, "a picture still needs its size") {
            try JSONDecoder().decode(SceneLayer.self, from: Data(#"{"key":"p","kind":"image","x":0,"y":0}"#.utf8))
        }

        let faded = MotionScene(
            id: UUID(), key: "s", afterGroup: "g", title: Self.s("S"), frame: SceneFrame(width: 360, height: 300),
            axis: SceneAxis(unit: "stage", min: 0, max: 10, label: Self.s("A")), layers: [layer],
            tracks: [SceneTrack(key: "o", layer: "l", prop: "opacity", frames: [SceneKeyframe(t: 0, v: 0), SceneKeyframe(t: 10, v: 1)])],
            cues: [SceneCue(key: "c", t: 0, say: Self.spoken("c"), alt: Self.s("c"))],
            predict: Self.scene().predict
        )
        #expect(faded.state(of: layer, at: 5).opacity == 0.5, "a track fades the label")
        #expect(faded.state(of: layer, at: 5).x == 20 && faded.state(of: layer, at: 5).y == 30)
    }

    @Test func roundTrip() throws {
        for scene in try Self.fixtureScenes() {
            let again = try JSONDecoder().decode(MotionScene.self, from: JSONEncoder().encode(scene))
            #expect(again == scene)
        }
    }

    // MARK: Playback

    /// Runs `playback` for `seconds` in 1/60 s ticks; the voice of each `speak` ends after
    /// `voice` seconds. Returns the cues said, in order.
    @discardableResult
    static func run(_ playback: inout ScenePlayback, seconds: Double, voice: Double = 0.5) -> [Int] {
        var said: [Int] = []
        var voiceLeft: (cue: Int, left: Double)?
        let dt = 1.0 / 60
        var elapsed = 0.0
        while elapsed < seconds {
            for event in playback.advance(by: dt) {
                if case .speak(let cue) = event { said.append(cue); voiceLeft = (cue, voice) }
                if case .stopVoice = event { voiceLeft = nil }
            }
            if var v = voiceLeft {
                v.left -= dt
                if v.left <= 0 { playback.voiceEnded(cue: v.cue); voiceLeft = nil } else { voiceLeft = v }
            }
            elapsed += dt
        }
        return said
    }

    @Test func runSaysEveryCueAndStopsAtTheEnd() {
        var playback = ScenePlayback(scene: Self.scene())
        let first = playback.play()
        #expect(first == [.speak(cue: 0)], "on cue 0 not said yet: say it first")
        playback.voiceEnded(cue: 0)
        let said = Self.run(&playback, seconds: 20)
        #expect(said == [1, 2])
        #expect(!playback.isPlaying && playback.reachedEnd && playback.t == 10)
    }

    @Test func runWaitsForTheVoice() {
        var playback = ScenePlayback(scene: Self.scene())
        _ = playback.play()
        // Cue 0's voice still plays: the scene stays.
        _ = playback.advance(by: 3)
        #expect(playback.t == 0)
        playback.voiceEnded(cue: 0)
        _ = playback.advance(by: 1)
        #expect(abs(playback.t - 2) < 1e-9, "2 days a second toward cue b (4 days in 2 s)")
        // Arriving on b: it holds at least `minimumHold`, and while b's voice plays.
        let events = playback.advance(by: 1.5)
        #expect(events == [.speak(cue: 1)] && playback.t == 4)
        _ = playback.advance(by: 5)
        #expect(playback.t == 4, "b's voice has not ended")
        playback.voiceEnded(cue: 1)
        _ = playback.advance(by: 0.1)
        #expect(playback.t > 4, "voice ended and the least hold passed")
    }

    @Test func fastDragSaysOnlyWhereTheHandStops() {
        var playback = ScenePlayback(scene: Self.scene())
        var said: [Int] = []
        for value in stride(from: 0.0, through: 10, by: 0.5) {
            for case .speak(let cue) in playback.scrub(to: value) { said.append(cue) }
            for case .speak(let cue) in playback.advance(by: 0.05) { said.append(cue) }
        }
        #expect(said.isEmpty, "nothing while the hand moves")
        #expect(playback.reachedEnd, "dragging to the end counts as reaching it")
        said += Self.run(&playback, seconds: 1)
        #expect(said == [2], "only the cue under the still hand")
        // Back to a cue region already said: said again once the hand rests there.
        _ = playback.scrub(to: 5)
        #expect(Self.run(&playback, seconds: 1) == [1])
        _ = playback.scrub(to: 5.5)
        #expect(Self.run(&playback, seconds: 1).isEmpty, "same region: not again")
    }

    @Test func jumpsAndStep() {
        var playback = ScenePlayback(scene: Self.scene())
        #expect(playback.next() == [.speak(cue: 1)] && playback.t == 4)
        #expect(playback.next() == [.stopVoice, .speak(cue: 2)], "cue 1 still speaking: stopped first")
        #expect(playback.reachedEnd)
        #expect(playback.next().isEmpty, "past the last: nothing")
        #expect(playback.previous() == [.stopVoice, .speak(cue: 1)])
        playback.voiceEnded(cue: 1)
        _ = playback.scrub(to: 6)
        #expect(playback.previous() == [.speak(cue: 1)], "◀ past a cue goes back to it")
        #expect(playback.t == 4)
        var reduced = ScenePlayback(scene: Self.scene())
        _ = reduced.stepForward()
        _ = reduced.stepForward()
        #expect(reduced.t == 10)
        _ = reduced.stepForward()
        #expect(reduced.t == 0, "Bước kế from the last cue: the first again")
        #expect(!reduced.isPlaying, "Bước kế never runs")
    }

    @Test func playFromTheEndStartsAgain() {
        var playback = ScenePlayback(scene: Self.scene(), t: 10)
        #expect(playback.reachedEnd)
        _ = playback.play()
        #expect(playback.t == 0 && playback.isPlaying)
    }

    /// Reduce Motion shows the scene frozen at each cue: the picture at the cue's own `t`.
    @Test func staticFrameIsTheCueState() throws {
        for scene in try Self.fixtureScenes() {
            var playback = ScenePlayback(scene: scene)
            for index in 1..<scene.cues.count {
                _ = playback.stepForward()
                #expect(playback.cueIndex == index)
                #expect(scene.states(at: playback.t) == scene.states(at: scene.cues[index].t))
            }
        }
    }

    @Test func everyPilotSceneRunsToItsEnd() throws {
        for scene in try Self.fixtureScenes() {
            var playback = ScenePlayback(scene: scene)
            _ = playback.play()
            playback.voiceEnded(cue: 0)
            let said = Self.run(&playback, seconds: Double(scene.cues.count) * 10)
            #expect(said == Array(1..<scene.cues.count), "\(scene.key)")
            #expect(playback.reachedEnd && playback.isOnLastCue)
            var stepping = ScenePlayback(scene: scene)
            for _ in 1..<scene.cues.count { _ = stepping.next() }
            #expect(stepping.reachedEnd, "▶ reaches the last cue")
        }
    }
}
