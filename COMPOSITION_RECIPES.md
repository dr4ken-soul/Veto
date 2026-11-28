# Composition Recipes

A menu of layout and interaction grammars for pages, product sections, dashboards, and app screens. Choose a structure because it helps the user understand or act. Recipes are raw material: adapt, combine carefully, or invent a better fit. They are not component requirements and do not prescribe a particular framework, CSS utility, font, palette, or animation library.

The prior version is preserved in [archive/pre-upgrade-2026-11-18/COMPOSITION_RECIPES.md](archive/pre-upgrade-2026-11-18/COMPOSITION_RECIPES.md) for rollback and reference. Its fixed classes and example values are not universal requirements.

## How to choose a composition

Start with the content and user task, then choose the framing. For each section or screen, define:

1. **Purpose:** what the user should understand, compare, decide, or do.
2. **Lead:** the one element that should attract attention first.
3. **Support:** what provides evidence or context.
4. **Reading path:** the order the eye or user follows.
5. **Composition:** how space, image, type, controls, and data are arranged.
6. **Interaction:** what changes on click, tap, key, drag, scroll, or input.
7. **Responsive behavior:** what stacks, moves, collapses, or becomes a native control.
8. **Motion:** what communicates cause, state, depth, or continuity; what stays still.

Choose a few different compositions for a long page when the content supports them. Do not satisfy an arbitrary count of patterns. Repeating a structure may be right for a repeated task or a coherent product system. Repeating it accidentally across unrelated projects is a design smell.

## Web page and marketing section recipes

### 1. Scene-setting hero

**Use when:** visual atmosphere or a real environment is part of the story.

- Use a full-bleed still, restrained motion plate, or spatial layer as a background. Place copy within a deliberate safe zone.
- The text and action remain a distinct foreground layer. Keep a readable fallback if the image or video fails.
- Choose a focal point that survives text overlay and mobile cover-crop. A foreground product cutout can layer over the scene when it is genuinely the product proof.
- Motion can establish a scene or direct attention, but it must not compete with the headline or trap scrolling.

**Variation:** center a statement, anchor copy at an edge, reveal a smaller window through a mask, or let a product render cross the text's visual axis.

### 2. Editorial statement

**Use when:** a brand has a clear point of view and the message should lead.

- Treat the headline as the primary visual, with one short supporting line and one action.
- Use scale, line breaks, alignment, or a narrow image crop to create a recognizable silhouette.
- Let one small label or visual cue orient the reader; avoid filling negative space with decorative badges.
- On small screens, preserve the statement and reading order rather than shrinking a huge desktop line until it breaks awkwardly.

### 3. Product artifact and proof

**Use when:** people must understand what the product does.

- Put a real interface capture, real product image, or clearly marked prototype inside a frame with enough scale to inspect.
- Pair it with one explanation of the task and one outcome. Do not create an empty fake browser window or fictional dashboard as visual filler.
- Build depth from real UI layers, cursor state, device context, or a measured perspective treatment.
- Responsive behavior may transform a device composition into a single clear screen capture on mobile.

### 4. Before → process → outcome

**Use when:** the product changes an input into a result, or a story has a clear transformation.

- Present the starting point, meaningful action, and resulting state in a connected sequence.
- Use a continuous canvas, matched crops, stepped stages, or one shared object moving through the stages.
- Mark the relationship with captions, numbers, or a visual connector. Do not rely on animation alone to explain the transformation.
- Keep the sequence usable without scroll-scrub or autoplay.

### 5. Asymmetric editorial spread

**Use when:** varied copy and imagery benefit from visual tension.

- Use offset columns, uneven image sizes, staggered text, or a controlled break from the grid.
- Keep alignment, spacing, and reading order coherent underneath the asymmetry.
- Use one strong offset, then let adjacent sections breathe. Too many competing offsets make the page feel random.
- On mobile, convert the spread into a readable sequence rather than a compressed miniature poster.

### 6. Image-as-canvas

**Use when:** one strong photograph, illustration, artwork, or render carries the section.

- Make the image the surface and place only a few content elements in a protected contrast zone.
- Choose crop from subject position and text position, not from a generic center-cover default.
- Use an overlay only if contrast needs it. Match overlay shape and strength to the art; a full-screen dark gradient is not mandatory.
- Provide a crop or alternate asset when the portrait viewport changes the image's meaning.

### 7. Mosaic or gallery field

**Use when:** many images are the content: work, collection, inspiration, catalog, or editorial archive.

- Establish an intentional rhythm of large, medium, and small frames; do not produce a uniform wall of identical cards by default.
- Make image treatment and captions belong to one collection, while allowing real subject differences.
- Interaction should reveal a meaningful next state: detail, filtered collection, zoom, story, or navigation.
- On touch, provide an obvious tap target and avoid hover-only labels.

### 8. Feature sequence with a changing anchor

**Use when:** several capabilities need explanation without a card grid.

- Give each feature a heading, concise evidence, and an illustration or UI state.
- Alternate the visual anchor only when it improves pacing. Use a shared alignment or device frame to preserve the design system.
- Keep feature images specific to the actual capability. Use UI captures for software behavior and real photography or render assets for physical outcomes.
- On mobile, stack the explanation with its matching visual, not all copy first and all media later unless the story calls for it.

### 9. Capability map

**Use when:** features are interdependent or form a system.

- Show a center, flow, network, stack, pipeline, or connected modules with labels that explain relationships.
- Let interaction reveal detail in place or lead to a deeper explanation.
- Give a simple linear reading order and a text alternative; a diagram alone must not be the only explanation.
- Use real product architecture or evidence. Do not invent a complex network to make a sparse feature list look technical.

### 10. Metrics as evidence

**Use when:** the product has real measurable results.

- Pair each number with a timeframe, scope, and plain-language meaning.
- Use a typographic rhythm, a comparison, a chart, or a single featured metric based on how many claims are real.
- Do not invent customer counts, revenue, ratings, savings, uptime, or performance figures. If no verified metrics exist, use qualitative evidence or omit the module.
- Charts need units, labels, direct values where useful, and a mobile alternative.

### 11. Proof wall / social evidence

**Use when:** credibility depends on people, clients, reviews, certification, or recognizable outcomes.

- Show attributed, permissioned quotes, real logos, concrete examples, or a small set of relevant signals.
- Keep names, roles, source, date, and context honest.
- Use a quiet editorial block, case-study strip, customer mosaic, or split quote and result. Avoid an endless auto-scrolling logo rail as the only evidence.

### 12. Horizontal story or gallery

**Use when:** a bounded set of items is naturally compared in a row: work, products, episodes, locations.

- Make the current item, count/progress, and next action legible. Support buttons and keyboard in addition to drag/swipe.
- Use snap or momentum only when it improves browsing. Keep a visible partial next item only if it signals more content.
- Do not intercept vertical scrolling by default. Choose and communicate scroll intent on touch devices.
- When the items are central to discovery, ensure the whole collection remains available to keyboard and assistive technology.

### 13. Tabbed explainer / product explorer

**Use when:** users need to compare a small number of related modes or product states.

- Label each choice by its content, not an abstract step number.
- Keep the active tab, visible panel, keyboard model, and URL state consistent when deep linking matters.
- Transition only the content that changes; avoid replaying a full hero animation on every selection.
- On mobile, use scrolling tabs, a select control, or a vertically stacked pattern based on count and task.

### 14. Scroll-led narrative

**Use when:** sequence and change are central to the explanation.

- Set a clear narrative arc. Let scroll map to progress through stages or camera framing, not to decorative movement without meaning.
- Keep text and controls readable throughout; never let a pinned section prevent normal navigation or hide required content.
- Provide a static and reduced-motion path; ensure each message remains understandable if motion is unavailable.
- Avoid excessive scroll distance and forced scroll-jacking.

### 15. Interactive object / dimensional showcase

**Use when:** users benefit from turning, zooming, inspecting, or configuring a spatial object.

- Make the object the focal point, with a compact tool rail and nearby details.
- Support direct manipulation with pointer, touch, and keyboard controls. Provide labeled buttons for actions such as rotate, reset, zoom, or select.
- Keep a non-WebGL or static fallback, cap rendering effort to the device, and pause offscreen/hidden work.
- A mouse-only parallax tilt is decoration; it is not a substitute for actual inspection or product evidence.

### 16. Closing action / footer scene

**Use when:** the page needs a clear final step or a memorable end frame.

- Repeat the central value in different words, provide one primary action, and keep any secondary navigation distinct.
- Use a solid color, contained artwork, photo, video, or a quiet typographic block according to the brand.
- Treat a background video as optional and separately budget its loading, mobile treatment, and reduced-motion fallback.

## App, dashboard, and product-screen recipes

### 17. Task workbench

**Use when:** users repeatedly manipulate a primary object or complete a focused task.

- Put the active object/work area in the main region, primary controls close to it, and secondary settings in a contextual panel or disclosure.
- Keep save/run/export state visible and preserve user work when panels open or routes change.
- On narrow screens, collapse secondary controls into a sheet or staged flow while keeping the object and primary action discoverable.

### 18. Browse → detail

**Use when:** the user compares and selects records, content, products, or destinations.

- Use searchable/filterable results beside a detail pane when screen width permits.
- On a phone, results and detail become a clear push/navigation flow or a list plus sheet; preserve back behavior and selection state.
- Put sort/filter count, empty state, and reset action near the results.
- Do not force desktop tables into tiny cards if columns carry relational meaning; choose a deliberate mobile representation.

### 19. Operations or analytics overview

**Use when:** users need to scan status, detect change, and decide what to do next.

- Lead with the most actionable status or trend, not a decorative wall of KPI cards.
- Group metrics by the questions they answer. Add time range, units, comparison basis, and data freshness.
- Place alerts and exceptions in the user's decision path; provide a table/list alternative to visualizations.
- Use density intentionally and maintain hierarchy at smaller widths; no card means a metric is less important by default.

### 20. Guided setup / onboarding

**Use when:** a task genuinely benefits from progressive steps or first-use education.

- Ask only what is required at that point. Explain why sensitive or optional data is requested.
- Show progress, remaining effort, and a way to go back. Persist completed work when safe.
- Use skip, defer, or defaults where the task permits. Keep sign-in, permission requests, and paywalls at the point of clear value.
- On mobile, respect system keyboard and safe areas and keep the primary action reachable.

### 21. Search and command surface

**Use when:** users can act on a large product space using query, commands, or shortcuts.

- Make the trigger, query, result grouping, keyboard controls, and empty state clear.
- Support an ordinary navigation path alongside command shortcuts.
- Keep result text concrete and announce state changes. Do not hide essential actions behind an undocumented custom gesture.

### 22. Creation canvas

**Use when:** users build, edit, draw, arrange, or directly manipulate content.

- Give the canvas enough area and keep tools grouped by task frequency.
- Show selection, hover/focus, drag targets, undo/redo, and unsaved state. Make direct manipulation reversible.
- Offer toolbar controls for important actions, shortcuts as accelerators, and a clear selection/details panel.
- If the canvas is spatial, provide a readable outline/list representation where feasible.

### 23. Conversation / assistant workspace

**Use when:** a user needs to ask, review, and act on a sequence of responses or generated artifacts.

- Preserve conversation context, input state, citations/provenance, and the exact artifacts being discussed.
- Distinguish status from content; show when work is running, complete, blocked, or needs a decision.
- Put consequential external actions behind explicit user controls. A chat bubble layout alone does not make the product understandable.
- On mobile, maintain access to the input and active content without consuming the full screen with persistent chrome.

### 24. Mobile bottom task surface

**Use when:** an action or compact detail view belongs near the thumb or context of a map, list, or visual stage.

- Use a sheet with a clear grab/close behavior, sensible height, safe-area handling, and scrollable content.
- Include a button or labeled control for dismiss/expand where the gesture may be undiscovered or inaccessible.
- Avoid nested sheets and content trapped beneath bottom navigation.

### 25. Real device showcase

**Use when:** device context matters to demonstrate a real website or app experience.

- Put a genuine product screenshot, live route, or clear prototype in a device model. Make the screen content readable enough to substantiate the claim.
- Choose one device hero, a synchronized multi-device view, or a sequence of real screen states. Do not generate fake UI text to fill the frame.
- Explain real versus prototype status. Keep a flat screenshot fallback for small screens and reduced motion.
- See the mockup workflow in [IMAGEGEN_SKILL.md](IMAGEGEN_SKILL.md) and tool choices in [TOOLING_AND_ASSETS_GUIDE.md](TOOLING_AND_ASSETS_GUIDE.md#real-device-and-product-mockups).

### 26. Spatial selector with a synchronized detail scene

**Use when:** items have a meaningful spatial relationship, and browsing or inspection benefits from a map, orbit, ring, globe, field, or dimensional stage.

- Keep one canonical selected item ID. Derive its label, caption, image, details, focus treatment, backdrop, accessibility name, and URL state from that selection. Do not keep separate values that can drift out of sync.
- Make the selected item obvious in both the spatial view and a conventional alternative such as search, a list, tabs, or labeled previous/next controls. Spatial navigation must not be the only way to reach content.
- Keep item order and selection stable when the viewport changes. Recalculate geometry from measured available space, preserve the selected ID, and provide a useful non-WebGL fallback if the stage cannot render.
- Define what selecting, dragging, tapping, keyboard navigation, zooming, resetting, and opening detail do. Separate hover/focus preview from persistent selection.
- If selection changes a full-bleed background, ensure text contrast and crop still work for every item; do not let an untested image hide the title or controls.
- Treat automatic rotation, camera sway, glass distortion, or particle motion as optional atmosphere. Pause on user input and offscreen/hidden states, honor reduced motion, and provide manual controls.

**Reference studies:** `atlas.md` shows a globe and location story; `pantheon.md` shows a ring where the selected scene drives the background and caption; the Feather Atlas prompt supplied with the project demonstrates a 3D specimen stage with a conventional detail panel. These are different products, not interchangeable layouts.

### 27. Gesture-led reel or snap gallery

**Use when:** the collection is short, ordered, and benefits from a deliberate one-item-at-a-time browse rhythm.

- Write a gesture ownership rule per surface. For example, a stage can capture vertical drags while a detail panel keeps vertical scrolling; a horizontal gallery can claim horizontal movement after axis lock while the page keeps vertical scrolling.
- State the drag threshold, direction mapping, release/snap behavior, wheel normalization, trackpad momentum policy, pointer-cancel behavior, and how the user reaches the same item without a gesture.
- Keep the active item, selected detail, indicator, image focal point, and URL/deep-link state coherent. On looped tracks, document the wrap range and prove that rebasing the index does not visibly move the current item.
- Use a focused entrance or snap only when it reinforces the content. Do not auto-advance a task-oriented collection, and do not make the user wait for a transition before a button works.
- If a detail surface opens from the selected item, preserve that item's identity and visible context. Define close routes, focus return, panel scrolling, and whether collection navigation remains available.

**Reference studies:** `cinema-reel.md` explores vertical reel physics, loop rebasing, an editorial detail panel, and input arbitration; `drag-gallery.md` and `momentum-slider.md` explore horizontal browsing, selected-product updates, and card-to-detail transitions. Re-evaluate their custom cursors, autoplay, full-bleed art, and exact physics for the actual product.

### 28. Reactive type or pointer artwork

**Use when:** expressive text, pointer feedback, or a canvas field is part of the product's visual message rather than ordinary navigation or data entry.

- Make the artwork's visual role clear and reserve a content-safe region for the actual headline, controls, or instructions.
- Decide whether pointer movement changes the content or only decorates it. Keep controls and text readable and interactive; decorative canvas layers should not intercept input.
- For dense cursor trails or spring fields, define how samples are interpolated, how density and life are capped, what occurs at viewport edges, and how work pauses or cleans up. Precompute reusable shapes when geometry does not change; do not recompute complex paths on every pointer event without a measured need.
- Keep the ordinary text or still state available without pointer input, canvas, WebGL, or motion. Add a button/keyboard equivalent whenever the effect performs a meaningful action.
- Treat cursor-reactive type and particle trails as optional signatures, not a default requirement for a premium interface.

**Reference studies:** `liquid-type.md`, `membrane.md`, and `shape-trail.md` show typography response, a wave mesh, and cursor-spawned shapes. Keep each method with its own purpose and performance budget.

## Recipe combinations and page rhythm

Compose a page around a clear story. Example arcs:

- Product site: scene-setting or editorial hero → real product proof → feature sequence → relevant evidence → closing action.
- Studio/portfolio: editorial statement → selected work field → project stories → process or point of view → contact.
- Commerce: focused collection lead → product browse/detail → material/story evidence → confidence and service → purchase action.
- Dashboard: task/status overview → prioritized work queue → detail or investigation → history and recovery.
- Native app: first useful task → contextual detail → persistent navigation/control → state and error recovery.

These are examples, not mandatory page orders. Remove sections that do not serve the actual content or task. A long landing page does not need every conventional section.

For visual diversity, compare the whole page outline in monochrome. Ask whether it differs in the order, scale, density, alignment, and role of visuals, rather than merely the palette. If a different structure is better, pick it. Do not create arbitrary variation in a high-frequency app where consistent patterns improve use.

## Applying the `ref` examples

The local files in [`ref/`](ref/) are detailed interaction and implementation studies. They can teach a technique; their whole product and exact constants should not be transplanted without a reason.

- `atlas.md`: exploratory globe, direct manipulation, location selection, and detail progression.
- `cinema-reel.md`: a focused list/gallery with momentum, selection, and contextual detail.
- `drag-gallery.md` and `momentum-slider.md`: gesture-driven browse, physics, and product detail transitions.
- `liquid-type.md`: typography as a pointer-responsive visual; consider the performance and input tradeoffs.
- `membrane.md` and `shape-trail.md`: canvas response to pointer movement; treat as special interactive artwork, not default app chrome.
- `pantheon.md`: one selection driving a coordinated scene, caption, and backdrop.

Borrow a specific interaction relationship or composition. Re-evaluate accessibility, data, mobile behavior, performance, and implementation cost for the current product.

### Reusable lessons found across the complete local case-study set

These are transferable checks, not mandatory effects:

- **Single source of truth:** one selected record should drive its image, caption, metadata, detail view, and selected control state. Use stable IDs instead of loosely synchronized array positions.
- **Gesture arbitration:** explicitly decide which surface owns vertical scroll, horizontal swipe, drag, wheel, and Escape. Respect `pointercancel`, release pointer capture, preserve scrolling inside a panel, and avoid turning every wheel tick into a selection change.
- **Feedback matches input:** the active item can update during a deliberate scrub/drag, while tap selection can settle after release. Choose the behavior that matches the product and specify it.
- **Content-safe motion:** preserve readable copy and control zones while backgrounds, canvases, and 3D objects move. A visual transition should not hide the action or change what it means.
- **Responsive geometry:** derive a circle, ring, stage, or card size from the space it actually has; preserve the selected item and content order when resizing or rotating.
- **Lifecycle is part of the interaction:** document image/font/model loading, failed assets, resize observers, animation-frame ownership, offscreen/hidden pausing, cleanup, and reduced-motion behavior when those systems are used.
- **A spec needs a consistency pass:** verify item counts, array IDs, loop lengths, index ranges, unit conversions, thresholds, breakpoints, and acceptance checks against each other. The case studies contain highly specific equations and example data, so their precision is not proof that every detail is internally consistent or appropriate to reuse.
- **Evidence must be real:** do not reuse the case-study samples' invented reviews, star ratings, participant counts, product claims, or customer outcomes as facts for a new project.

## Spec detail

For frontend specs, use [FRONTEND_SPEC_TEMPLATE.md](FRONTEND_SPEC_TEMPLATE.md). Specify exact values when they control the visual result or interaction; use token names and existing project conventions for routine styling. Tailwind class strings belong only to Tailwind implementations. Include relevant state, responsive, motion, accessibility, and fallback behavior for the chosen recipe.
