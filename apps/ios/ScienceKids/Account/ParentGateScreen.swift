import AudioKit
import DesignSystem
import Profiles
import SwiftUI

/// The sum of the parent gate (SK-182 decision 10, canvas `Account-Gate`): a two-digit number times
/// a one-digit one (`13 × 7 = ?`), easy for a grown-up, out of reach of a 5–9-year-old. A wrong
/// answer gives a new sum.
struct GateProblem: Hashable {
    let left: Int
    let right: Int

    var answer: Int { left * right }

    static func random<G: RandomNumberGenerator>(using generator: inout G) -> GateProblem {
        GateProblem(left: Int.random(in: 11...19, using: &generator), right: Int.random(in: 3...9, using: &generator))
    }

    static func random() -> GateProblem {
        var generator = SystemRandomNumberGenerator()
        return random(using: &generator)
    }

    /// The typed answer, digits only (spaces and a stray sign ignored).
    func accepts(_ typed: String) -> Bool {
        Int(typed.filter(\.isNumber)) == answer
    }
}

/// Cổng phụ huynh: lock, what it opens, the sum, a number field, Xác nhận. Wrong → a slip and a new
/// sum. The child line ("Nhờ bố mẹ giúp em nhé") is read aloud once when its clip exists.
struct ParentGateScreen: View {
    /// The purpose line ("Để vào Góc phụ huynh.", SK-183 "Để xoá tài khoản."…).
    let purpose: LocalizedStringKey
    let voice: VoiceMode
    let speech: SpeechPlayer
    let onPass: () -> Void
    let onCancel: () -> Void

    @State private var problem = GateProblem.random()
    @State private var typed = ""
    @State private var wrong = false
    @FocusState private var focused: Bool

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s20) {
                AccountHeader(backLabel: "gate.cancel", onBack: onCancel, title: Text("gate.title"), caption: Text(purpose), titleIdentifier: "gate.title")
                    .reveal(order: 0)
                HStack(alignment: .center, spacing: Tokens.Space.s16) {
                    PaperIconView(.lock, size: AccountMetrics.lock, color: Tokens.Palette.vangHoe)
                        .accessibilityHidden(true)
                    Text("gate.child_hint")
                        .typography(Tokens.Typography.body)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                        .accessibilityIdentifier("gate.child_hint")
                }
                .reveal(order: 1)
                VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                    Text("gate.subtitle")
                        .typography(Tokens.Typography.number)
                    Text(verbatim: "\(problem.left) × \(problem.right) = ?")
                        .typography(Tokens.Typography.titleXl)
                        .accessibilityLabel(Text("gate.problem_a11y \(problem.left) \(problem.right)"))
                        .accessibilityIdentifier("gate.problem")
                    TextField(text: $typed, prompt: Text(verbatim: "?").foregroundStyle(Tokens.Role.textSecondary)) {
                        Text("gate.answer.label")
                    }
                    .keyboardType(.numberPad)
                    .focused($focused)
                    .accountField()
                    .accessibilityIdentifier("gate.answer")
                    if wrong {
                        NoticeSlip(text: Text("gate.wrong"), identifier: "gate.wrong", announcement: String(localized: "gate.wrong"))
                    }
                    TwoLayerButton("gate.confirm", action: check)
                        .disabled(typed.filter(\.isNumber).isEmpty)
                        .accessibilityIdentifier("gate.confirm")
                }
                .reveal(order: 2)
            }
        }
        .onAppear {
            focused = true
            let line = AccountVoice.utterance(keys: ["gate.child_hint"], voice: voice)
            if !line.isEmpty, !UIAccessibility.isVoiceOverRunning { speech.play(line) }
        }
    }

    private func check() {
        if problem.accepts(typed) {
            focused = false
            onPass()
        } else {
            wrong = true
            typed = ""
            // A new sum, never the same one again.
            var next = GateProblem.random()
            while next == problem { next = GateProblem.random() }
            problem = next
        }
    }
}
