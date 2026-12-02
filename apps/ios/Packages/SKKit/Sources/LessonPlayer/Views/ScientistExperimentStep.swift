import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

/// Thí nghiệm tại nhà (SK-101, canvas `Scientist-Experiment`, `-iPad-Portrait`, `-iPad-Landscape`,
/// note `sk101Experiment`): four stages in the folder card.
///
/// 1. Chuẩn bị: the name, the goal, the materials, the safety line and the required "Em làm cùng
///    người lớn" box (asked each time, not remembered); the main button is grey until it is ticked.
/// 2. Dự đoán: 2–3 picture choices, "Đoán thế nào cũng được"; not scored.
/// 3. Làm: one page per step (picture, "Bước 2/4", the step with its speaker, the grown-up's part).
/// 4. Quan sát: 2–3 picture choices next to "Em đã đoán", then Giải thích (`rise`); "Làm quiz".
///
/// "Làm sau" beside the main button in stages 1–3 goes straight to the quiz (D5). Stages and
/// steps `slide`; picks `stamp`. Reduce Motion: every change at once.
struct ScientistExperimentStep: View {
    let session: LessonSession
    let experiment: HomeExperiment
    let heading: LessonHeading
    let onBack: () -> Void

    @ReducedMotion private var reduced
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.speechPlayer) private var speech

    private var mode: LanguageMode { session.languageMode }
    private var showsVI: Bool { session.scientistShowsVI }
    private var zones: LayoutMetrics.IPadZones? { metrics.ipadZones }

    var body: some View {
        ScientistScreen {
            ScientistHeader(session: session, heading: heading,
                            subtitle: Text("lesson.experiment.subtitle \(experiment.minutes)"), onBack: onBack)
        } content: {
            stage
                .id(session.experimentStage)
                .transition(reduced ? .identity : .asymmetric(insertion: .move(edge: .trailing).combined(with: .opacity), removal: .opacity))
        } bottom: {
            bottom
        }
    }

    // MARK: Stages

    @ViewBuilder private var stage: some View {
        switch session.experimentStage {
        case .prepare: prepare
        case .predict: predict
        case .doing(let index): doing(index)
        case .observe: observe
        }
    }

    private var prepare: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            FolderCard(tab: Text("lesson.experiment.tab.prepare")) {
                Text(verbatim: mode.scientistLine(experiment.title))
                    .typography(Tokens.Typography.titleS)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("lesson.experiment.title")
                ScientistLine(spoken: experiment.goal, mode: mode, showsSecond: showsVI,
                              listen: session.utterance("experiment.goal", experiment.title, experiment.goal))
            }
            VStack(alignment: .leading, spacing: Tokens.Space.s8) {
                Text("lesson.experiment.materials")
                    .typography(Tokens.Typography.eyebrow)
                    .foregroundStyle(Tokens.Role.textPrimary)
                    .accessibilityAddTraits(.isHeader)
                materials
            }
            HStack(alignment: .top, spacing: Tokens.Space.s8) {
                PaperIconView(.shield, size: PaperMetrics.headerChipIcon, color: Tokens.Palette.giDong)
                    .accessibilityHidden(true)
                ScientistLine(spoken: experiment.safety, mode: mode, showsSecond: showsVI, style: Tokens.Typography.bodyStrong)
            }
            .accessibilityElement(children: .combine)
            .accessibilityIdentifier("lesson.experiment.safety")
            ScientistCheckRow(
                checked: session.experimentAdultChecked, label: Text("lesson.experiment.adult"),
                minHeight: Tokens.Layout.Scientist.optionRowMinHeight, identifier: "lesson.experiment.adult"
            ) {
                session.toggleExperimentAdult()
            }
            .overlay(alignment: .topTrailing) {
                PaperTag(Text("lesson.experiment.required"), style: .cut(fill: Tokens.Palette.cham, text: Tokens.Role.textOnAccent, eyebrow: true))
                    .offset(x: -Tokens.Space.s10, y: -Tokens.Space.s10)
                    .accessibilityHidden(true)
            }
            .accessibilityLabel(Text("lesson.experiment.adult_a11y"))
        }
    }

    private var materials: some View {
        let regular = zones != nil
        let columns = regular ? max(experiment.materials.count, 1) : min(max(experiment.materials.count, 1), 4)
        let side = ScientistMetrics.materialPicture(regular: regular)
        return LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: Tokens.Space.s8, alignment: .top), count: columns),
                         alignment: .leading, spacing: Tokens.Space.s8) {
            ForEach(experiment.materials, id: \.key) { material in
                VStack(spacing: Tokens.Space.s6) {
                    MaterialIcon(id: material.materialId, well: side, icon: ScientistMetrics.materialIcon(regular: regular))
                    Text(verbatim: mode.scientistLine(material.label))
                        .typography(Tokens.Typography.caption)
                        .multilineTextAlignment(.center)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .padding(Tokens.Space.s8)
                .frame(maxWidth: .infinity)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.scientist)
                .accessibilityElement(children: .combine)
                .accessibilityIdentifier("lesson.experiment.material.\(material.key)")
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text("lesson.experiment.materials"))
    }

    private var predict: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            FolderCard(tab: Text("lesson.experiment.tab.predict")) {
                ScientistLine(spoken: experiment.predict.question, mode: mode, showsSecond: showsVI,
                              listen: session.utterance("experiment.predict", experiment.predict.question),
                              identifier: "lesson.experiment.predict.question")
                Text("lesson.experiment.predict_note")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
            }
            choices(experiment.predict.options, chosen: session.experimentPrediction, group: "lesson.experiment.predict_group",
                    prefix: "lesson.experiment.predict.") { key in session.choosePrediction(key) }
        }
    }

    @ViewBuilder private func doing(_ index: Int) -> some View {
        let count = experiment.steps.count
        if experiment.steps.indices.contains(index) {
            let step = experiment.steps[index]
            VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                ContentPicture(image: step.image, color: nil, size: pictureHeight, box: .fillWidth)
                    .frame(maxWidth: .infinity)
                    .frame(height: pictureHeight)
                    .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.scientist, style: .continuous))
                StepBar(count: count, current: index)
                FolderCard(tab: Text("lesson.experiment.tab.do")) {
                    ScientistLine(spoken: step.text, mode: mode, showsSecond: showsVI,
                                  listen: session.utterance("experiment.step.\(step.key)", step.text, step.adult),
                                  listenLabel: "lesson.experiment.step_listen", identifier: "lesson.experiment.step.text")
                    if let adult = step.adult {
                        HStack(spacing: Tokens.Space.s6) {
                            Text(verbatim: mode.scientistLine(adult))
                                .typography(Tokens.Typography.bodyStrong)
                                .foregroundStyle(Tokens.Role.TextOnContent.giDong)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .padding(.horizontal, Tokens.Space.s10)
                        .padding(.vertical, Tokens.Space.s6)
                        .paperSurface(Tokens.Palette.giDong, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
                        .accessibilityIdentifier("lesson.experiment.step.adult")
                    }
                }
                .accessibilityLabel(Text("lesson.experiment.step_a11y \(index + 1) \(count)"))
                .accessibilityIdentifier("lesson.experiment.step.\(index + 1)")
            }
        }
    }

    private var pictureHeight: CGFloat {
        switch zones {
        case .landscape?: Tokens.Layout.Ipad.experimentPictureHeightLandscape * 0.7
        case .portrait?: Tokens.Layout.Ipad.experimentPictureHeightPortrait
        case nil: Tokens.Layout.Scientist.experimentPictureHeight
        }
    }

    private var observe: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            FolderCard(tab: Text("lesson.experiment.tab.observe")) {
                ScientistLine(spoken: experiment.observe.question, mode: mode, showsSecond: showsVI,
                              listen: session.utterance("experiment.observe", experiment.observe.question),
                              identifier: "lesson.experiment.observe.question")
            }
            choices(experiment.observe.options, chosen: session.experimentObservation, group: "lesson.experiment.observe_group",
                    prefix: "lesson.experiment.observe.") { key in session.chooseObservation(key) }
            if let guess = experiment.predict.options.first(where: { $0.key == session.experimentPrediction }) {
                // "Em đã đoán": the prediction beside the question, never compared (D6).
                HStack(spacing: Tokens.Space.s10) {
                    if guess.image != nil {
                        ContentPicture(image: guess.image, color: nil, size: ScientistMetrics.rowPicture.height, box: .fillWidth)
                            .frame(width: ScientistMetrics.rowPicture.width * 0.75, height: ScientistMetrics.rowPicture.height * 0.75)
                            .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous))
                    }
                    VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                        Text("lesson.experiment.your_guess")
                            .typography(Tokens.Typography.captionS)
                            .foregroundStyle(Tokens.Role.textSecondary)
                        Text(verbatim: mode.scientistLine(guess.label))
                            .typography(Tokens.Typography.bodyStrong)
                    }
                    Spacer(minLength: 0)
                }
                .padding(Tokens.Space.s8)
                .paperSurface(Tokens.Role.surfaceInactive, shadow: Tokens.Shadow.sunken, cornerRadius: Tokens.Radius.scientist)
                .accessibilityElement(children: .combine)
                .accessibilityIdentifier("lesson.experiment.your_guess")
            }
            if session.experimentObservation != nil {
                FolderCard(tab: Text("lesson.experiment.tab.explain")) {
                    ScientistLine(spoken: experiment.explanation, mode: mode, showsSecond: showsVI,
                                  listen: session.utterance("experiment.explanation", experiment.explanation),
                                  identifier: "lesson.experiment.explanation")
                }
                .motion(Tokens.Motion.Preset.rise)
                .accessibilityIdentifier("lesson.experiment.explain")
            }
        }
    }

    /// Dự đoán, Quan sát: rows on the phone, cards in a row on iPad.
    private func choices(_ options: [PictureChoice], chosen: String?, group: LocalizedStringKey, prefix: String,
                         pick: @escaping (String) -> Void) -> some View {
        let card = zones != nil
        let layout = card
            ? AnyLayout(HStackLayout(alignment: .top, spacing: Tokens.Space.s16))
            : AnyLayout(VStackLayout(alignment: .leading, spacing: Tokens.Space.s12))
        return layout {
            ForEach(options, id: \.key) { option in
                PictureChoiceButton(choice: option, mode: mode, showsSecond: showsVI, chosen: chosen == option.key, card: card,
                                    identifier: prefix + option.key) {
                    pick(option.key)
                    speech?.play(session.utterance("experiment.choice.\(option.key)", option.label))
                }
            }
        }
        // SK-101 vòng 3: iPad cards are as tall as their content (picture 150 + words), the row
        // as tall as its tallest card; without this the cards' `maxHeight: .infinity` took the
        // whole stage (~620 on Quan sát).
        .fixedSize(horizontal: false, vertical: card)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text(group))
    }

    // MARK: Bottom

    @ViewBuilder private var bottom: some View {
        let stage = session.experimentStage
        ScientistBottomRow {
            if case .doing = stage {
                PaperIconButton(.arrowBack, accessibilityLabel: Text("lesson.experiment.step_back")) { move(session.experimentBack) }
                    .accessibilityIdentifier("lesson.experiment.back")
            }
            if stage.offersLater {
                ExperimentLaterButton { session.experimentLater() }
            }
        } main: {
            mainButton(stage)
        }
    }

    @ViewBuilder private func mainButton(_ stage: ExperimentStage) -> some View {
        let enabled = session.experimentCanGoOn
        Group {
            switch stage {
            case .prepare:
                ScientistMainButton(enabled ? "lesson.experiment.next.predict" : "lesson.experiment.next.tick_adult",
                                    icon: enabled ? .arrowForward : nil) { move(session.experimentNext) }
            case .predict:
                ScientistMainButton(enabled ? "lesson.experiment.next.start" : "lesson.experiment.next.pick_guess",
                                    icon: enabled ? .arrowForward : nil) { move(session.experimentNext) }
            case .doing(let index):
                ScientistMainButton("lesson.experiment.next.step_done \(index + 1)") { move(session.experimentNext) }
                    .accessibilityLabel(index + 1 < experiment.steps.count
                                        ? Text("lesson.experiment.next.step_done_a11y \(index + 1) \(index + 2)")
                                        : Text("lesson.experiment.next.step_last_a11y \(index + 1)"))
            case .observe:
                ScientistMainButton(enabled ? "lesson.experiment.next.quiz" : "lesson.experiment.next.pick_seen",
                                    icon: enabled ? .arrowForward : nil) { session.experimentNext() }
                    .accessibilityLabel(enabled ? Text("lesson.experiment.next.quiz_a11y") : Text("lesson.experiment.next.pick_seen"))
            }
        }
        .disabled(!enabled)
        .accessibilityIdentifier("lesson.experiment.next")
    }

    private func move(_ change: () -> Void) {
        speech?.stop()
        withAnimation(reduced ? nil : .easeOut(duration: Tokens.Motion.Preset.slide.duration)) { change() }
    }
}

/// "Bước 2/4": a bar per step (done deep giấy lõm, current vàng hoè), then the words.
struct StepBar: View {
    let count: Int
    let current: Int

    var body: some View {
        HStack(spacing: Tokens.Space.s4) {
            ForEach(0..<max(count, 0), id: \.self) { index in
                RoundedRectangle(cornerRadius: Tokens.Radius.bar, style: .continuous)
                    .fill(index == current ? Tokens.Role.stateCurrent : index < current ? Tokens.Palette.giayLomDeep : Tokens.Role.surfaceInactive)
                    .frame(width: ScientistMetrics.barWidth, height: ScientistMetrics.barHeight)
            }
            Text("lesson.experiment.step_caption \(current + 1) \(count)")
                .typography(Tokens.Typography.captionS, fixedBox: true)
                .foregroundStyle(Tokens.Role.textSecondary)
                .padding(.leading, Tokens.Space.s4)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text("lesson.experiment.step_a11y \(current + 1) \(count)"))
        .accessibilityIdentifier("lesson.experiment.step_bar")
    }
}

/// D4: the shared paper-cut icon of a `material_id` (`Material-<id>` in the app's asset catalog,
/// `scripts/import-material-icons.sh` from `design/icons/materials/`) on a sunken paper well, with
/// `shadow.paper_1`. An id with no icon yet (a new id the designer has not drawn) leaves the well
/// empty: no stand-in icon, the layout unchanged. Hidden from VoiceOver: the label is the text.
struct MaterialIcon: View {
    let id: String
    let well: CGFloat
    let icon: CGFloat

    static func assetName(_ id: String) -> String { "Material-" + id }
    static func hasIcon(_ id: String) -> Bool { UIImage(named: assetName(id), in: .main, with: nil) != nil }

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: Tokens.Radius.scientist, style: .continuous)
                .fill(Tokens.Palette.giayLom)
            if Self.hasIcon(id) {
                Image(Self.assetName(id), bundle: .main)
                    .resizable()
                    .scaledToFit()
                    .frame(width: icon, height: icon)
                    .paperDropShadow(Tokens.Shadow.paper1)
            }
        }
        .frame(width: well, height: well)
        .accessibilityHidden(true)
    }
}
