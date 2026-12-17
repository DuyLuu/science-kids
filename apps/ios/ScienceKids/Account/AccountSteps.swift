import DesignSystem
import Profiles
import SwiftUI
import Sync

/// "Thêm hồ sơ" for a parent (canvas `Account-AddProfile`, B7): the onboarding profile screen with
/// its own title, the avatars of the other profiles dimmed, the first free one picked. The server
/// takes the profile first (`AppModel.addProfile`); no internet or a full account says so and
/// saves nothing (A12).
struct AddProfileScreen: View {
    let app: AppModel
    let onBack: () -> Void
    let onDone: () -> Void

    @State private var model = OnboardingModel()
    @State private var busy = false
    @State private var error: AddProfileError?

    var body: some View {
        ProfileSetupScreen(
            model: model, onBack: onBack, onCreate: { add($0) },
            variant: .init(
                title: "account.add.title", caption: nil,
                start: busy ? "account.add.adding" : (error == .offline ? "auth.code.retry" : "profile.start"),
                showsSteps: false, takenAvatars: taken, isBusy: busy || error == .limitReached,
                notice: error.map { Text(LocalizedStringKey(AccountMessage.keyName(for: $0))) }
            )
        )
        .onAppear {
            guard model.avatar == nil else { return }
            model.worldsWithLessons = app.onboarding.worldsWithLessons
            model.languageMode = app.profile?.languageMode ?? .bilingual
            model.avatar = AvatarChoice.allCases.first { !taken.contains($0.rawValue) }
        }
    }

    private var taken: Set<String> { Set(app.profiles.profiles.map(\.avatar)) }

    private func add(_ profile: ChildProfile) {
        guard !busy else { return }
        busy = true
        error = nil
        Task {
            do {
                try await app.addProfile(profile)
                busy = false
                onDone()
            } catch let failure as AddProfileError {
                self.error = failure
                busy = false
            } catch {
                self.error = .unavailable
                busy = false
            }
        }
    }
}

/// A guest tapped "Thêm hồ sơ" (A2): a second profile needs an account → Đăng ký, or Để sau.
struct NeedAccountScreen: View {
    let onBack: () -> Void
    let onSignUp: () -> Void

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s20) {
                AccountHeader(backLabel: "gate.cancel", onBack: onBack, title: Text("account.add.need_account.title"), titleIdentifier: "account.add.need_account.title")
                    .reveal(order: 0)
                Text("account.add.need_account.body")
                    .typography(Tokens.Typography.body)
                    .fixedSize(horizontal: false, vertical: true)
                    .reveal(order: 1)
                VStack(alignment: .leading, spacing: Tokens.Space.s8) {
                    TwoLayerButton("account.add.need_account.action", action: onSignUp)
                        .accessibilityIdentifier("account.add.need_account.action")
                    AccountLink(title: Text("auth.signup.later"), identifier: "auth.signup.later", action: onBack)
                }
                .reveal(order: 2)
            }
        }
    }
}

/// "Đã đăng nhập xong": after a sign-up the profile and its lessons are the account's; after a
/// sign-in on another device, what comes and what stays behind (B6 table, ticket I10).
struct AccountDoneScreen: View {
    let purpose: CodePurpose
    /// SK-183: what the merge did (`merge.done.*`), in place of the body.
    var note: Text? = nil
    let onContinue: () -> Void

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s20) {
                HStack {
                    Spacer()
                    ParentChip()
                }
                Seal(icon: .check, size: .medium, tone: .correct)
                    .accessibilityHidden(true)
                    .reveal(order: 0)
                Text("auth.done.title")
                    .typography(Tokens.Typography.title)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("auth.done.title")
                    .reveal(order: 1)
                (note ?? Text(purpose == .linkEmail ? LocalizedStringKey("auth.done.body") : LocalizedStringKey("auth.newdevice.note")))
                    .typography(Tokens.Typography.body)
                    .fixedSize(horizontal: false, vertical: true)
                    .reveal(order: 2)
                TwoLayerButton("auth.done.button", icon: .arrowForward, action: onContinue)
                    .accessibilityIdentifier("auth.done.button")
                    .reveal(order: 3)
            }
        }
    }
}
