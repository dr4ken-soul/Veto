---
name: frontend-visual-assets
description: Plan, search, generate, review, and integrate visual references and production assets for web or app interfaces. Use when handling hero/background imagery, video plates, product UI captures, design comps, or image-generation prompts.
---

# Frontend Visual Assets and Image Direction

Use images to communicate a product, set a scene, provide evidence, or establish a design language. Decide which job the image has before searching or generating it. A good picture of the product category is not automatically a good page background.

## The five different image jobs

1. **Layout reference comp:** a temporary visual guide showing composition, type hierarchy, spacing, and component placement. It is not production art and can contain approximate content only when clearly understood as a comp.
2. **Section/page background:** a layer that fills or colors an area behind foreground copy and controls. It must preserve a usable text zone and crop well at target sizes.
3. **Foreground image or illustration:** a discrete object, scene, person, location, product, or diagram that communicates something specific.
4. **Product UI proof:** an actual screenshot, recording, or explicitly labeled prototype showing how the software works.
5. **Motion asset:** a video loop, sequence, or 3D scene selected because movement, depth, or a temporal transformation matters.

Record the intended job in the asset brief. Do not call every image a “hero image.” A hero image may be a background layer or a foreground product visual; say which one.

## Decide whether an image is useful

Ask:

- What should a visitor learn or feel from this image?
- Does it provide evidence, recognizable context, or atmosphere that improves the composition?
- Can it carry the necessary copy and controls at desktop and mobile crops?
- Is the image stronger than a solid surface, gradient, typography, diagram, or real product capture?
- Is it a static image, a video background, a playable foreground asset, or an app screenshot?

An empty or abstract page does not need an image simply because it has a hero. A restrained image treatment can be more premium than a generic stock or AI image.

## Search strategy for hero and section backgrounds

### Translate the product brief into a visual role

Do not search only for the literal product object. Translate the idea into:

- **Atmosphere:** intimate, luminous, quiet, tactile, high-energy, industrial, editorial.
- **Visual material:** glass, paper, stone, metal, fabric, water, pigment, light, foliage, architecture.
- **Composition:** copy-safe negative space, subject on one side, open center, wide horizon, close crop, depth layers.
- **Lighting and palette:** soft directional window light, low-key rim light, overcast, warm dusk, cool reflections, muted monochrome.
- **Motion potential (only for video):** slow drift, parallax layers, flowing fibers, moving light, wind in foliage, orbit, gentle ripples.

Use category and mood names from a source such as [Backgrounds Supply](https://backgrounds.supply/#collections) as starting points. Its collections of fluid, landscape, gradient, floral, and atmospheric images illustrate why searching by a visual family often finds a useful background sooner than searching for a literal interface or product object.

### Search-query formula

Use a clear phrase, not a pile of product keywords:

```text
[visual subject or abstract material] + [medium/style] + [composition and copy-safe area]
+ [lighting and palette] + [crop or aspect ratio] + [quality/realism cue]
- [unwanted literal product, screenshot, text, logo, watermark]
```

Search for one or two visual attributes at a time, review results, and refine. If a search yields poor literal documents, apps, or AI collages, remove the product noun and search for material, light, setting, or composition instead. If the results still fail, use a different visual solution.

### Example: invoice verification product

**Poor background query:** `fintech invoice verification hero image dark technical document security abstract`.

That often returns literal invoices or illegible AI document composites. Those can be foreground examples, but they rarely work as atmospheric backgrounds.

**Background direction:** choose one visual metaphor that fits the brand, for example:

```text
macro photograph of translucent security film and etched glass fibers, deep graphite and cool blue light,
wide landscape composition with quiet negative space on the left for white headline and controls,
refined editorial product photography, subtle optical reflections, high detail, no readable text,
no document, no dashboard screenshot, no fake brand, no lock icon
```

Other viable directions could be an architectural shadow study, a calm abstract paper-and-light composition, or no image at all. Do not force security metaphors such as padlocks and shields if they are not part of the brand.

**Foreground proof:** use a real invoice sample or a real product verification screen in a contained visual, with names and financial data anonymized or replaced by clearly fictional sample values. The invoice can be an object that demonstrates the feature; it does not need to become the hero background.

### Search results and review

Use several routes where useful:

- [Unsplash](https://unsplash.com/), [Pexels](https://www.pexels.com/), and other stock libraries for photography or video.
- [Backgrounds Supply](https://backgrounds.supply/#collections) for abstract and animated background families.
- Pinterest, Behance, Mobbin, and gallery sites for **reference discovery**, not as proof that an asset is reusable.
- A user's own files, photo library, product screenshots, Figma file, existing `public/` assets, or design system.
- Image generation for a bespoke visual when a suitable licensed image is not available or the product needs a coherent art direction.

Compare the actual candidates at the target crop and viewport. Reject the first image if its focal point, palette, text-safe area, visual quality, or usage rights are wrong. Use a different search concept rather than trying to rescue an unsuitable image with a heavy overlay.

## Layout reference comps

Create a visual comp when it meaningfully improves alignment on a multi-section, high-stakes, visually led page, or when the user asks for one. Do not force a fixed number of generated images for every project. A single component reference, a flow of key app screens, or no generated comp may be best.

A useful comp brief specifies:

- Which page, screen, state, device, or section is depicted.
- Reading order and approximate layout proportions.
- Real copy to render, or an explicit instruction to use no visible text.
- Brand palette and type character if known.
- The focal object and intended image role.
- What not to invent (logos, metrics, labels, app UI, or secondary CTAs).

Image models often render fake text and interface details poorly. For a product spec, use the comp to communicate overall visual hierarchy and composition; write exact copy, controls, states, and interaction separately in the spec. If accurate UI matters, create the screen in Figma or the actual frontend rather than treating generated pixels as product truth.

## Genuine product UI and device mockups

A device shell is a presentation frame, not proof that the app exists. To create a credible mockup:

1. Capture a real product route, simulator/emulator screen, recorded flow, or completed design frame. Keep device status, safe areas, and UI density plausible for the selected platform.
2. Use the actual screenshot or screen recording inside a device model. Do not have image generation invent tiny app labels, system chrome, or fake transactions.
3. Choose a render approach based on the need:
   - Flat product display or responsive breakpoint comparison: direct screenshot, clean browser frame, or a simple CSS device wrapper.
   - Photorealistic single still or short camera move: a device mockup tool such as [Rotato](https://rotato.app/help) or [Shots](https://shots.so/), after checking its available device, export, cost, and usage terms.
   - Multiple devices, laptops, watches, foldables, or synchronized real screens in a React showcase: evaluate a live 3D DOM device library such as [React 3D Mockups](https://park.is/react-3d-mockups) against current license, version, browser support, and project compatibility.
   - Custom geometry, lighting, and perspective: use Blender, optionally with a glTF model in Three.js. This is more controllable and more work; only use it when the result needs that control.
4. Check the final angle, pixel alignment, readable screen content, plausible reflections, bezel and camera details, device proportions, and natural shadows. Do not add a device stack just to make the page look expensive.
5. Label prototype screens as prototypes. Never present a generated or fabricated app screen, customer metric, transaction, or flow as a real product result.

Use official Apple/Android design resources only within their stated license. A real device's appearance and its manufacturer's trademarks have separate rights; use a licensed tool asset or an unbranded/generic device model when appropriate.

More tooling details and source links are in [TOOLING_AND_ASSETS_GUIDE.md](TOOLING_AND_ASSETS_GUIDE.md#real-device-and-product-mockups).

## Static backgrounds versus video backgrounds

Choose a still when atmosphere and framing are enough. Choose video when the motion itself establishes the story or gives an otherwise static surface meaningful life.

For a video background, define:

- The scene and motion direction, camera movement, and loop behavior.
- Copy-safe areas and crop strategy, including a portrait alternative if needed.
- Length, frame rate, dimensions, codec/format, poster frame, and file-size target based on the project and delivery environment.
- What happens on reduced motion, save-data/low-power conditions, loading failure, and narrow screens.
- Whether the clip is ambient, scroll-scrubbed, or part of the foreground content. These modes have different playback, controls, and accessibility needs.

Keep background video muted and decorative unless audio is explicitly part of the product. Do not autoplay sound. Pause unnecessary animation when offscreen or hidden. A video does not replace semantic text or controls. Avoid forcing large video files on phones when a poster or still works.

For a 3D object, decide if users need to inspect it interactively or if a pre-rendered still/video communicates it better. Interactive 3D has asset, loading, controls, fallback, accessibility, and performance costs. See [TOOLING_AND_ASSETS_GUIDE.md](TOOLING_AND_ASSETS_GUIDE.md#threejs-and-blender).

## Generate prompts with an art brief

A useful image-generation prompt is built from:

```text
Role: background / foreground / product proof / section art / reference comp
Subject and meaning:
Visual style or medium:
Composition and safe space for UI:
Camera, crop, and aspect ratio:
Lighting, color, material, texture:
Motion (only if generating video):
Detail and realism level:
No-go list:
Target breakpoints and alternate crops:
```

Be concrete about subject placement and contrast. Avoid contradictory prompts such as “minimal but extremely detailed,” “bright everywhere with dark copy,” or “no text but render a precise UI.” Use generation to explore directions, then inspect the result at its true deployment size. Do not assume an image's content, source, or licensing based on a preview alone.

## Asset quality and rights

- Prefer user-owned, licensed, or properly generated assets. Record the source and license in project notes when the project is commercial or the license is not obvious.
- Read the active license and check model/property/trademark releases when identifiable people, art, products, or locations are involved. A platform's general image license does not guarantee every depicted person's commercial release.
- [Unsplash's license](https://unsplash.com/license) and [Pexels' license](https://www.pexels.com/license/) permit many common uses but have restrictions and do not eliminate other rights. Check the current terms for the actual use.
- Keep native author/source files when available. Do not imply that a URL copied from a search engine grants permission.
- Optimize image dimensions and format for their rendered size. Preserve dimensions/aspect ratio to avoid layout shift. Choose eager/preload versus lazy loading by actual visibility and browser framework guidance; do not preload every asset.
- Write useful alt text for informative images; use empty alt or an equivalent decorative treatment for purely atmospheric artwork. Do not describe decoration that conveys no content.

## Before finalizing an image direction

- Can the asset role be named in one sentence?
- Does the composition support copy and the primary action at each target viewport?
- Is the visual strong at actual display size, with a sensible crop and focal point?
- Is the result meaningfully related to the product without showing a too-literal object in the background?
- Are actual screens, real imagery, generated artwork, and reference comps clearly distinguished?
- Are the sources, license, fallback, reduced-motion path, and mobile treatment clear?
- Would the page be clearer without this asset?
