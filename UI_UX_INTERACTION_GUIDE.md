# UI, UX, and Interaction Guide

Use this guide when a website or app needs more than a static visual treatment. UI defines what people see and operate; UX includes the full task, decision, feedback, recovery, and context around that interface. Treat them as one design problem.

For the main build workflow, see [FRONTEND_SKILL.md](FRONTEND_SKILL.md). For a handoff-ready spec, use [FRONTEND_SPEC_TEMPLATE.md](FRONTEND_SPEC_TEMPLATE.md).

## 1. Design from tasks and user context

For each flow, write:

- Who is trying to do what, and in what situation?
- What information do they need before acting?
- What is the next best action, and what happens after it?
- What could go wrong or block them?
- What state should still be there if they go back, refresh, get interrupted, or return later?

Do not infer personas, user research, business rules, or conversion results that were not provided. If a requirement changes product behavior or involves financial, health, safety, privacy, or external actions, represent the real consequence and ask for missing business rules when needed.

### Flow shape

A short flow map is more useful than a page inventory alone:

```text
Entry point → user decision/input → result/confirmation → next useful action
                         ↘ error or interruption → recovery
```

Keep users oriented when a flow spans multiple screens. Use direct links for meaningful states, preserve in-progress work where appropriate, and make back/cancel behavior predictable.

## 2. Model states before polishing surfaces

List only the states that apply to the feature. Common examples:

| State | Design question |
|---|---|
| Initial / idle | What is this, and what can I do next? |
| Loading / processing | What is happening, how long might it take, can I cancel? |
| Empty | Why is nothing here, and how can I create or find something? |
| Populated / selected | What is selected, active, filtered, or saved? |
| Success | What completed, and what changed? |
| Validation | What needs correction, and how do I fix it? |
| Failure / offline | What failed, what is safe, and how can I retry or recover? |
| Permission denied | What capability is blocked, and where can the user change it? |
| Disabled / unavailable | Why is the action unavailable, if that reason is not obvious? |
| Destructive confirmation | What will be removed or changed, and can it be undone? |

For each state, design content, control availability, focus/announcement behavior, and the next action. Do not build a demo state switcher into the product unless requested. A mockup or prototype may use a temporary state selector outside the real screen.

## 3. Input, gestures, and direct manipulation

A custom gesture can make a visual object feel direct and memorable. It must not replace an obvious control for an important action.

| Gesture | Good fit | Provide alongside it |
|---|---|---|
| Tap/click | Activate a clear target or select an item | Native button/link semantics |
| Swipe | Browse a small, ordered collection, dismiss a temporary surface, or reveal a contextual action | Visible navigation/dismiss control; avoid hiding destructive actions behind an undiscoverable edge |
| Drag | Reorder, move, draw, pan, or position an object | Keyboard or button alternative when the underlying action can be performed without dragging |
| Pinch | Zoom or adjust spatial scale | Zoom in/out/reset controls where inspection matters |
| Long press | Context action on content when platform conventions support it | A visible overflow/menu action and keyboard access |
| Hover | Preview, clarify, or add desktop-only polish | Equivalent focus and touch behavior |

### Gesture definition

For every important gesture, specify:

- The start target and activation threshold.
- What moves while the gesture is in progress.
- The commit/cancel rule and snap behavior.
- Feedback while the user is acting and after release.
- How to undo or return to a known state.
- The tap, keyboard, voice, switch, or button alternative.
- Whether it conflicts with page scroll or OS/browser navigation.

Follow familiar platform behavior. Support keyboard or visible controls for the underlying action, not just a tooltip telling someone to swipe. Apple recommends responsive feedback, expected gesture behavior, and alternatives for users who cannot use a specific movement; use the current [Apple gesture guidance](https://developer.apple.com/design/human-interface-guidelines/gestures) when designing for Apple platforms.

### Gesture ownership and conflict rules

For a screen with more than one gesture surface, record an ownership table before implementation:

| Surface | Input it owns | Input it yields | Boundary / cancellation behavior |
|---|---|---|---|
| [page, carousel, canvas, sheet, nested scroller] | [horizontal drag, vertical scroll, wheel, pinch, etc.] | [browser scroll, OS back, child scroll, etc.] | [axis lock, threshold, pointercancel, edge behavior] |

Use the smallest surface that needs a custom gesture. Do not disable page or OS navigation globally to make one component easier to implement. For touch drag, decide whether horizontal or vertical intent wins after an axis-lock threshold; allow normal page scrolling when the other axis wins. For wheel handling, normalize deltas only when necessary, account for trackpad momentum, and call `preventDefault()` only on an explicitly owned surface. When one flick should move one item, specify how the momentum tail is swallowed and how a deliberate new flick is recognized.

When a nested detail panel scrolls, it should retain that scroll and stop scroll-chaining at its boundary when the product needs that behavior. The parent stage should not also rotate or advance from the same wheel or pointer event. Handle `pointercancel`, release pointer capture on all exit paths, and restore focus or selection after closing overlays.

### Keep selected content synchronized

When a selection drives several visible surfaces, store one stable selected ID and derive dependent UI from it. Examples include a card and its image, a caption, a tab, a detail panel, a map marker, and a background scene. Specify whether hover/focus previews a candidate or changes persistent selection; do not let those states silently disagree. During transitions, say which values change at the start, midpoint, or end so the title never describes the previous image or record. Keep selection stable through resize, orientation changes, modal open/close, and return navigation unless the user deliberately selects another item.

For drag-and-drop interfaces, keep target labels, order controls, or another single-pointer alternative where practical. WCAG 2.2 includes a dragging-movement criterion; see [Understanding SC 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html).

## 4. Feedback and motion

Feedback should answer: did the action register, what changed, and what can the user do now?

- Use pressed/selected states for immediate local actions.
- Use a toast for brief confirmation that does not require action; use inline feedback if the message belongs to a field or item.
- Use a progress indicator when the process takes long enough that silence would look broken. Say what is being processed if the operation is complex.
- For failure, state the cause when known and offer a useful recovery action.
- Make transitions interruptible. Do not make users wait for decorative motion before a control works.
- Make exits and dismissal feel directly connected to the surface being dismissed.

A motion description should explain the relationship: source to destination, what leads, what stays still, how quickly it settles, and whether user input controls the movement. Avoid large, looping, pulsing, or parallax motion unless it has a clear purpose. Respect `prefers-reduced-motion`, and consider pause controls for prolonged auto-moving content. Refer to [Apple's motion guidance](https://developer.apple.com/design/human-interface-guidelines/motion) and [MDN's reduced-motion documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion).

Use scroll-driven animation when scroll position meaningfully controls progress or sequence, not as the default reveal engine. Keep a static/reduced-motion path and use current [MDN scroll-driven animation guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations).

For interactive canvas, WebGL, or pointer-reactive art, define the accessible text/control alternative, event ownership, loading and error fallback, device/performance budget, visibility pause, and teardown. Keep meaningful page content in the DOM where possible. A custom cursor or artwork layer remains pointer-transparent; it must not be the only label for a control or the only way to perform an action.

## 5. Web UI versus native app UI

### Responsive websites

- Preserve normal browser scrolling and link behavior unless the user requests a specific immersive interaction.
- Make links, buttons, inputs, landmarks, headings, and dialogs semantic.
- Use hover as an enhancement; ensure touch and keyboard users can reach the same information.
- Keep browser back/forward, URL state, refresh, and direct navigation coherent.
- Avoid scroll-jacking, hidden navigation, custom cursors that replace useful native pointers, and fixed controls that cover content.

### Native iOS and iPadOS

Start with current [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/). Consider system navigation and back, safe areas, orientation, Dynamic Type, appearance, touch reach, keyboard, accessibility settings, and established iOS controls. Prefer familiar gestures and system capabilities when useful. Do not recreate an operating-system feature with a web-shaped modal unless the platform and product call for it.

### Native Android

Start with [Material Design 3](https://m3.material.io/), [Android design guidance](https://developer.android.com/design), and current Android developer documentation. Consider system back, adaptive layouts, large text, system bars, permissions, keyboard, touch target spacing, and Android's navigation conventions. Material is a system of guidance; teams may have a different product identity and still honor Android behavior.

### Cross-platform

Share product vocabulary, information architecture, brand, and data behavior. Allow navigation, sheets, pickers, keyboard, haptics, and system integration to adapt by platform. Do not reuse a single screenshot as proof that every platform version is complete.

## 6. Forms, search, and destructive actions

### Forms

- Put a visible label next to the input. Use placeholder text only as an example or format hint.
- Identify required versus optional fields and why sensitive information is needed.
- Validate at a moment that helps: while typing only when it prevents wasted effort; otherwise after blur or submit. Avoid announcing an error on every keystroke.
- Associate errors with the field, preserve valid input, and move focus to a helpful place after submission.
- Distinguish submitting, success, and retryable/non-retryable failures.
- Use browser or OS autofill, appropriate input types, and mobile keyboard hints.

### Search and filtering

- Show the query, active filters, sort, and result count when relevant.
- Provide clear/reset behavior, useful empty results, and a way to broaden the search.
- Preserve filters and list position when users open and return from an item when the task benefits from it.
- Debounce remote queries where appropriate, but keep local feedback responsive.

### Destructive and irreversible actions

- Use direct labels such as “Delete workspace” instead of ambiguous “Continue.”
- Explain scope and consequences before irreversible actions. Support undo when possible.
- Never trigger a live or irreversible action from a decorative cursor animation, recorded demo, or purely visual showcase.

## 7. Accessibility baseline

Use the current [WCAG 2.2 specification](https://www.w3.org/TR/WCAG22/) and platform accessibility APIs as references. Accessibility work is continuous, not a final color-contrast pass.

- Use semantic structure, correct accessible names, labels, headings, and status announcements.
- Keep all important flows operable by keyboard and assistive technology; manage focus intentionally in dialogs, sheets, route changes, and form errors.
- Preserve visible focus. Choose a ring or other focus treatment with enough contrast on every surface, including image backgrounds.
- Check text and non-text contrast for actual state and background combinations, including hover, focus, selected, disabled, dark theme, and overlays.
- Do not communicate meaning with color, position, animation, or sound alone.
- Let text resize and reflow. Preserve zoom; do not clip meaningful content.
- Respect reduced motion, high contrast/increased contrast preferences where supported, captions and transcripts for meaningful audio/video, and platform accessibility settings.
- WCAG 2.2 AA's minimum target-size criterion is generally 24×24 CSS px with defined exceptions. For touch-heavy product controls, aim for comfortable hit areas around 44×44 CSS px when layout allows, while keeping nearby targets distinct. See [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## 8. App research and reference screens

When designing an app, research actual screens and flow order, not only App Store promotional art. Use official platform design guidance and relevant real products. If ScreensDesign or another research source is available, distinguish:

- A marketing screenshot from a screen captured inside the app.
- A single screen from a recorded onboarding/payment flow.
- Observed behavior from an inference about why it works.
- Revenue/download estimates from proof of UX quality or conversion.

Do not copy a full competitor screen. Identify one reusable pattern, why it fits the task, and what should be different for this product. Record the source and screen/state context in the spec. See [TOOLING_AND_ASSETS_GUIDE.md](TOOLING_AND_ASSETS_GUIDE.md#product-and-platform-research).

## 9. UX review prompts

Use the prompts relevant to this task, not a universal checklist ceremony:

- Can a new user tell where they are and what the main action does?
- Is the next step visible at the point it becomes useful?
- Does each interaction provide feedback and a recovery route?
- Can a person complete the same important action without the custom gesture, hover, or animation?
- Are loading, empty, error, offline, success, and permission states present where the product needs them?
- Does text fit when enlarged or translated, and do rows survive long names and values?
- Does the design work with keyboard, touch, screen reader, and reduced motion on the target platforms?
- Do menus, sheets, dialogs, and sticky controls respect back, focus, safe areas, and scroll?
- Are content, metrics, and UI captures real, or clearly marked as examples?
- Do selected item, caption, detail, backdrop, and navigation state agree after rapid input and resize?
- Can a child scroller, parent gesture surface, and browser/OS gesture each keep the input they own?
- Are interaction constants, item counts, IDs, units, and wrap/snap equations internally consistent?
