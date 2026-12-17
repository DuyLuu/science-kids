import SwiftUI
import UIKit
import UIKit.UIGestureRecognizerSubclass

/// SK-185 (B1, Q4): tells `onTouch` about every touch that begins anywhere in the window, without
/// touching a single screen: a gesture recognizer on the `UIWindow` that never recognizes, never
/// cancels or delays touches, and works alongside every other recognizer (sheets and full-screen
/// covers are presented in the same window). Placed once, as a background of the root view.
struct WindowTouchObserver: UIViewRepresentable {
    let onTouch: @MainActor () -> Void

    func makeUIView(context: Context) -> ObserverView {
        let view = ObserverView()
        view.onTouch = onTouch
        view.isUserInteractionEnabled = false
        view.isAccessibilityElement = false
        return view
    }

    func updateUIView(_ view: ObserverView, context: Context) {
        view.onTouch = onTouch
    }

    final class ObserverView: UIView {
        var onTouch: (@MainActor () -> Void)?
        private var recognizer: TouchRecognizer?

        override func didMoveToWindow() {
            super.didMoveToWindow()
            if let recognizer { recognizer.view?.removeGestureRecognizer(recognizer) }
            recognizer = nil
            guard let window else { return }
            let made = TouchRecognizer { [weak self] in self?.onTouch?() }
            window.addGestureRecognizer(made)
            recognizer = made
        }
    }

    /// Reports `touchesBegan` and fails at once, so it never takes a touch from anything.
    final class TouchRecognizer: UIGestureRecognizer, UIGestureRecognizerDelegate {
        private let began: @MainActor () -> Void

        init(began: @escaping @MainActor () -> Void) {
            self.began = began
            super.init(target: nil, action: nil)
            cancelsTouchesInView = false
            delaysTouchesBegan = false
            delaysTouchesEnded = false
            delegate = self
        }

        override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent) {
            began()
            state = .failed
        }

        func gestureRecognizer(_ gestureRecognizer: UIGestureRecognizer, shouldRecognizeSimultaneouslyWith other: UIGestureRecognizer) -> Bool {
            true
        }

        func gestureRecognizer(_ gestureRecognizer: UIGestureRecognizer, shouldBeRequiredToFailBy other: UIGestureRecognizer) -> Bool {
            false
        }
    }
}
