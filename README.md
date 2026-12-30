# LiquidWhale · 鲸鱼液态玻璃

A full-app whale liquid-glass skin for DeepSeek Harness, built with the
**rim-glass** liquid-glass tool. Version 2.5.3.

- a real Rim Glass pane over the conversation: rounded-rectangle edge
  refraction, slight RGB dispersion, light blur and a glass rim highlight
- four selectable ocean photographs and dark and light palettes
- background by preset, **image URL**, or **local upload**
- a **local video background** kept in IndexedDB (large files welcome)
- an original **vector whale-tail mark** for the LiquidWhale row in Settings:
  one inline SVG silhouette in `currentColor`, no raster icon files, no
  external requests
- one ocean scene behind the whole window, with separately adjustable
  transparency for the **left sidebar** and the **right content area**, so the
  photo or video shows through both sides
- dark / light mode, glass optics, opacity, background blur, zoom and the two
  workspace transparency sliders live in Settings
- flat, minimal range sliders: a 3px rail with a solid bright-cyan fill and a
  semi-transparent white remainder, a flat 12px solid cyan dot with no border,
  highlight, shadow, gradient or glow, and a small frosted value badge with
  no inner highlight
- floating Rim Glass surfaces: the active conversation header, composer input
  card, model-select dropdown and every shared menu (including right-click
  context menus and submenus), and the Settings dialog each refract the content
  behind them; transcript text scrolls underneath the header and composer
  glass, and menus/dialogs show the bent conversation edges while open
- interaction-performance pass: slider drags update only the local value
  bubble and commit once on release, Rim filter rebuilds are throttled to
  120 ms instead of every resize frame, and every backdrop is pre-scaled and
  compressed (1280 px max edge WebP for bundled presets and uploads, cached
  runtime downscaling for large remote URLs)

## Use

Open your account row at the bottom-left of the sidebar → **Settings →
LiquidWhale** (the plugin list also calls it LiquidWhale), or press ⌘,.

The Settings page has a **中文 / English** switch at the top right. With no
saved choice it follows the system language (`navigator.language` /
`navigator.languages`, Chinese tags → 中文, everything else → English) and
listens for `languagechange`. Pressing either option stores that language in
`localStorage` under `dsh.liquidWhale.language.v1` (`zh` or `en`); the saved
choice wins on later launches and syncs across windows. Switching updates the
whole settings page immediately without reloading the app. All in-page copy
lives in the `COPY.en` and `COPY.zh` dictionaries in `client.template.js`.

At the top of the page the **整站皮肤 / Whole-app skin** switch turns the
whole palette on or off. The **液态玻璃背景 / Liquid-glass backdrop** panel is
below it:

- **背景图片** — `鲸尾` (tail, default), `鲸跃` (breach), `海豚同游`
  (dolphins), `鲸鱼母子` (calves, restored), plus the last uploaded image
  while one is saved
- **上传本地图片** — PNG/JPEG/WebP, resized to 1280 px and stored locally
- **图片 URL** — paste an `http(s)` image address and press **使用此 URL**
  (`Enter` also applies it)
- **背景透明度 / 背景模糊 / 背景缩放** — tune the photograph (or video)
- **玻璃模糊** — blur in the Rim Glass backdrop filter
- **Rim 玻璃折射 / Rim 玻璃色散 / Rim 玻璃边宽** — the rim-glass optics
- **明暗模式** — `深色` or `浅色`; swaps the complete 158-token palette,
  the photo shade layer and the column tint colours
- **恢复默认** — resets the backdrop, optics and workspace transparency fields
  to their defaults while keeping the current light/dark mode
- **本地视频背景** — choose a local MP4, WebM or MOV video with
  **选择本地视频**, then **使用此视频** or **移除视频**. The file is stored
  only in this browser's IndexedDB (database `dsh-whale-glass-video`, store
  `backdrop`, key `current`) and is never uploaded. A video background plays
  in place of the photo and is affected by the same opacity, blur, zoom and
  workspace transparency. `prefers-reduced-motion` pauses it.

### 工作区透明度 / Workspace transparency

Below the backdrop panel is a second panel with two sliders:

- **左侧栏透明度 / Left sidebar transparency** — default `45%`
- **右侧主区透明度 / Right content area transparency** — default `40%`

`0%` means fully opaque: that side is painted with the solid palette colour
and hides the background behind it. `100%` means fully transparent: only the
ocean backdrop (and any content on top of it) remains. Values in between blend
the dark/light tint with the backdrop, so higher values reveal more of the
whale. Dragging a slider updates its thumb, fill and value bubble only; the
value is committed and applied on pointer or key release. Changes affect only
the active skin; turning the whole-app switch off restores the stock Harness
layout, where these two columns are opaque again.

The “right content area” is the main column that holds the conversation,
start page, settings page, plugin pages and other global panels. The optional
right-hand dock panel (`rightbar`, used by files/terminal/browser tabs) keeps
its own original opaque surface and is not controlled by this slider.

All committed values are saved per browser in `localStorage`; sliders commit
on pointer or key release:

- `dsh.whaleGlassSkin.enabled.v1` — the whole-app switch
- `dsh.liquidWhale.language.v1` — manual Settings-page language (`zh` | `en`);
  absent means follow the system language
- `dsh.whaleGlassOcean.prefs.v1` — the backdrop and glass preferences:
  `image` (`tail` | `breach` | `dolphins` | `calves` | `url` | `custom` | `video`),
  `imageUrl`,
  `customImage`, `opacity`, `blur`, `glassBlur`, `refraction`, `dispersion`,
  `bevel`, `zoom`, `mode` (`dark` | `light`), `sidebarTransparency`,
  `mainTransparency`

The two storage keys keep their historical `whaleGlass` names on purpose so
existing saved choices survive the rename to LiquidWhale. A saved preference
from 2.2.x that has no transparency fields opens with the new defaults (`45%`
left, `40%` right). Values are clamped to `0–100`.

Old 1.4 image ids (`gray`, `mist`, `blue`) fall back to the default `tail`
preset, and the 2.0 id `wake` still maps to `breach`. `calves` again means
the original mother-and-calf photograph (restored in 2.1.1). Other saved
fields keep working. A URL must use `http:` or `https:`. Local uploads become
a `data:image/webp` URL; very large uploads depend on the browser's
localStorage quota.

## How the workspace glass works

`apply()` in `client.template.js` owns a small imperative layer:

1. It injects one `<style id="whale-glass-workspace-styles">` containing the
   ocean scene rules plus the workspace tint rules.
2. It finds the app frame as the parent of `[data-rightbar-col]`, then marks
   the frame's direct `_sidebarCol` and `_centerCol` children with
   `data-wg-sidebar-col` and `data-wg-main-col`. Those suffix matches come
   from the installed `dsh-client-ui-layout` build (`sidebarCol`, `centerCol`
   in `AppFrame.module.tsx`); no prefix hash is hard-coded.
3. Unless the skin is off it inserts one `.whaleGlassOceanScene.wgWorkspaceScene`
   as the frame's first child. The frame gets `data-wg-glass="on"`,
   `data-wg-mode`, and CSS variables for photo opacity, blur, zoom and the
   two tint alphas. The scene is `position:absolute; inset:0; z-index:-1`
   inside the frame's own stacking context, so it sits above the frame
   background and below every column.
4. The scene contains the same `.whaleGlassOceanPhoto`, `.whaleGlassOceanRay`
   and `.whaleGlassOceanShade` layers the conversation used to own. For a
   local video the single `<video muted loop playsinline>` is created here
   and only recreated when the source changes; play/pause follows
   `prefers-reduced-motion`.
5. The left column gets
   `background: rgb(var(--wg-side-rgb) / var(--wg-side-alpha)) !important`
   and its inner sidebar root is forced transparent. The main column gets the
   same treatment with `--wg-main-rgb` / `--wg-main-alpha`, and locally sets
   `--dsw-alias-bg-base: transparent` so `ConversationRoot` and global pages
   inside it do not paint another opaque base on top. The tint is painted once
   by the column itself, not stacked per nested surface.
6. Turning the skin off, disabling the plugin or unmounting the effect removes
   the scene, attributes, CSS variables and style element; the host frame's
   inline `grid-template-columns` is never touched.

Colours are chosen per mode in CSS: dark tints are `rgb(7 31 47)` for the
sidebar and `rgb(5 24 38)` for the main area; light tints are
`rgb(227 241 247)` and `rgb(226 243 249)`. Alpha is `1 − transparency / 100`.
Because the scene is one shared layer, the same photo or frame of video runs
continuously behind the sidebar and the main area with no seam.

The conversation slot (`conversation.hero.frame`) now renders only the
refractive `.whaleGlassLiquidPane.rim-glass` plus the transcript/composer
content. Its `backdrop-filter` samples the shared scene through the main
column's tint, so the Rim Glass edge bending still happens over the ocean.

## Floating glass surfaces

Version 2.4.0 attaches the same live Rim Glass runtime to what actually moves
or pops over the conversation. A second `ctx.effect` injects
`FLOATING_STYLES` and a mutation observer watches for these stable host
hooks:

- `header[data-window-drag]` whose parent has `data-phase="active"` — the
  conversation header. It is marked `data-wg-float="header"`, lifted to the
  app-frame stacking layer as an absolutely positioned 22px capsule, and the
  root gets `data-wg-float-host="conversation"`. The scroll body receives 78px
  of top padding so the transcript starts clear of the capsule but scrolls
  underneath it; the header stays translucent with its own blur/refraction,
  so text is visibly bent at the glass rim as it passes.
- `[data-composer-card]` — the real input card, marked
  `data-wg-float="composer"`. Its opaque `--dsw-specific-input-major` fill is
  replaced by a translucent tinted glass with the same 28px radius; because
  its sticky seat sits above the transcript, scrolling lines remain visible
  through the card and distort along its rounded rim.
- `[data-menu-material="translucent"]` — every `MenuSurface`, including the
  model selector (`data-model-menu`), context menus, shared dropdowns and
  submenus. Marked `data-wg-float="menu"`. The inner `.material` sheet's
  original 90%-opaque fill and 40px blur are neutralised, and the surface
  itself carries the glass tint, border, shadow and live Rim filter. The
  portal stays above the conversation, so its rounded rim refracts the chat
  content underneath while open.
- `[role="dialog"][aria-modal="true"][data-shortcut-modal="settings"]` — the
  Settings modal panel. Marked `data-wg-float="settings"`. Its opaque
  `--dsw-alias-bg-layer-2` fill is replaced by glass; the sibling mask is
  marked `data-wg-dialog-mask="settings"` and lightened to a thin scrim so
  the conversation remains visible beneath the panel and bends through the
  panel's rim. The overlay host is marked `data-wg-float-host="settings"`.

Each attached element gets `data-wg-float`, `data-wg-mode` (`dark` or
`light`) and the Rim variables on its inline style:

- `--rim-glass-radius` — measured from the element's own computed
  `border-top-left-radius` (22px header, 28px composer and Settings, the
  menu's native 16px/12px radius)
- `--rim-glass-refraction` — `ocean.refraction * 0.6`, exactly the mapping
  the conversation pane already uses; the Rim 折射 slider therefore drives
  every floating surface and its edge displacement
- `--rim-glass-dispersion` — `ocean.dispersion / 100`; the Rim 色散 slider
  drives the RGB fringe on all of them
- `--rim-glass-bevel` — `ocean.bevel` in px; the Rim 边宽 slider changes both
  the refraction-map bevel and the generated displacement map
- `--rim-glass-blur` — `ocean.glassBlur`, so the existing glass-blur control
  keeps working; `--rim-glass-saturate` is 1.26

The inspector functions `applyFloatingOptics` and `syncFloatingGlass` refresh
every attached surface when a committed `oceanPrefs` value changes, so
releasing 折射 / 色散 / 边宽 updates the header, composer, open menus and
Settings dialog without a reload. `rimGlassRefresh` regenerates the
displacement map only when width, height, radius or bevel changes, and updates
scales/blur in place for refraction, dispersion and blur changes. Closing a
menu or dialog, changing conversation phase, turning the skin off or disposing
the plugin calls `releaseFloatingGlass`, which removes the inline filter,
class, data markers, optic variables and optional mask/host markers; removed
nodes are pruned by the observer.

Per-mode glass tints and rim highlights live in `FLOATING_STYLES`: dark mode
uses deep-ocean `rgb(8 31 50)` with cool rim highlights, light mode uses
`rgb(232 247 252)` with white highlights. Alpha differs slightly per surface
(header 0.54/0.60, composer 0.56/0.62, menu 0.66/0.70, Settings 0.62/0.68,
dark/light) so menus and the large Settings panel stay readable while still
showing moving content behind them.

## Performance

- **Deferred slider commits.** `OceanRange` keeps a local `draftValue` plus
  `draftRef`/`appliedRef` refs. `onChange` updates only that draft, so a drag
  re-renders one range: its thumb, cyan fill and value bubble move, while
  `setOceanPrefs`, the workspace scene, Rim filters and `localStorage` are
  untouched. `onPointerUp`, `onPointerCancel`, `onLostPointerCapture`,
  `onKeyUp` and `onBlur` call `commit()`, which invokes `props.onChange` once
  and applies the optics. External changes such as Restore defaults sync the
  draft through an effect. Keyboard arrows therefore preview while held and
  commit on key release.
- **Throttled refraction rebuilds.** `RIM_GLASS_REFRESH_INTERVAL_MS` is 120.
  The `ResizeObserver` on every Rim Glass lens now calls
  `scheduleRimGlassRefresh` instead of `rimGlassRefresh` directly. A per-record
  timer coalesces resize bursts, so dragging a column divider or the window
  recomputes geometry at most once per 120 ms and never every frame. The
  timer is cleared in `rimGlassDetach`. Preference commits still refresh
  immediately (once per released slider), and `rimGlassRefresh` still reuses
  its displacement map unless width/height/radius/bevel actually changed.
- **Pre-scaled, compressed backdrops.** All four bundled photographs were
  re-encoded from 1600 px sources to 1280 px max edge WebP at quality 78;
  `assets/` is now about 340 KB instead of 640 KB, and `client.js` dropped
  from roughly 980 KB to 577 KB because the Base64 inlines are smaller.
  Local uploads go through `scaledBackdropCanvas` — high-quality smoothing,
  1280 px max edge, WebP quality 0.8 — instead of storing full-resolution
  originals. Remote URL images larger than 1280 px are loaded with
  `crossOrigin="anonymous"`, downscaled and re-encoded the same way in
  `optimizeBackdropUrl`, deduplicated while pending and cached (six entries)
  as compressed data URLs before the scene paints them. The lightweight
  default preset shows meanwhile; a CORS-restricted source falls back to its
  original URL. URLs already within 1280 px are used as-is. Local video is
  unaffected and still streams its stored Blob.

## Background photographs

The four preset images are the ones requested for this version:

1. 鲸尾 — https://images.unsplash.com/photo-1761056214941-129af5919830?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
2. 鲸跃 — https://images.unsplash.com/photo-1566393009478-ef02c54530a7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
3. 海豚同游 — https://images.unsplash.com/photo-1607153333879-c174d265f1d2?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
4. 鲸鱼母子 — https://images.unsplash.com/photo-1719450589784-c2c36ccf8e5b?q=80&w=1975&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D

Pre-scaled local WebP copies (1280 px wide max edge, quality 78) live in
`assets/bg-tail.webp`, `assets/bg-breach.webp`, `assets/bg-dolphins.webp` and
`assets/bg-calves.webp` and are inlined into `client.js` by `build.py`, so the
presets work offline without laying out the 1600 px originals.
The URLs are kept in `BG_SOURCE_URLS` in the source for reference.

All four are regular `images.unsplash.com` links (the 2.0 Unsplash+
watermarked photos remain retired). The original 鲸鱼母子 photo is back
as the fourth preset.

## Rim Glass

The glass look was generated by the **rim-glass MCP server**:
`glass_css` with the **deep-sea** preset — radius 20, refraction 30, bevel
22, blur 4, dispersion 0.22, highlight 0.58, tint 0.22, saturate 1.28,
tint `#d7e6ff`.

`RIM_GLASS_CSS` in `client.template.js` is that generated `.rim-glass` /
`.rim-glass.rim-glass-lens` CSS. The runtime in the same file is the
generated rim-glass lens builder adapted to this plugin: for every attached
element it draws a rounded-rectangle displacement map on a canvas, builds an
SVG filter with `feGaussianBlur` + three `feDisplacementMap` passes and
`feColorMatrix` / `feComposite` RGB recombination, and rebuilds it when the
element resizes. `backdrop-filter: url(#filter) blur(…) saturate(…)` keeps
the refractive effect on the backdrop only, so text stays sharp. Chromium
uses the SVG filter; other browsers fall back to blur + saturate, and
`prefers-reduced-transparency` disables the glass on `.rim-glass`.

The conversation pane uses the deep-sea parameters through per-element CSS
variables (`--rim-glass-radius`, `--rim-glass-refraction`, `--rim-glass-bevel`,
`--rim-glass-blur`, `--rim-glass-dispersion`, `--rim-glass-highlight`,
`--rim-glass-tint`, `--rim-glass-tint-rgb`, `--rim-glass-saturate`). The
settings cards and the whole-app switch row use the same `.rim-glass` class.
The floating header, composer, menus and Settings dialog are attached to the
same runtime but do not carry the static `.rim-glass` class: their data
markers supply per-mode fills/borders and the inline `backdrop-filter` is
written by `rimGlassRefresh`. The old static `assets/liquid-map.png`
displacement map from 1.4 is no longer used.

The background photo has a very slow Ken Burns-style drift (36 s alternate),
and the light-shaft layer still drifts. `prefers-reduced-motion: reduce`
stops both. The photo fills the window scene with `object-fit: cover`; the
glass pane sits above it and below the transcript and composer.

## Local video background

The Settings page has a **本地视频背景** picker. Choosing a local video
stores its Blob in IndexedDB (`dsh-whale-glass-video` → `backdrop` →
`current`); the scene then creates one object URL for the window backdrop.
The frame renders `<video muted loop playsinline>` in place of the image;
`object-fit: cover` fills the window and the Rim Glass pane stays on top
unchanged. Muted playback is required by Chromium autoplay policy, so the
video is always muted. It is paused when `prefers-reduced-motion: reduce` is
set. This route never sends the video to the model or uploads it anywhere.
Use **移除视频** to delete the stored Blob; in that case the selected photo
falls back to the default `tail` preset.

Large local files should be selected in Settings, not sent through the
conversation. A video URL is not supported yet. H.264 MP4 and VP9 WebM
decode in the Electron renderer on macOS; MOV depends on the codec.

## Source and rebuild

```sh
python3 build.py && node --check client.js
```

- `client.template.js` — readable source; `build.py` inlines the four
  background photos and the 158-token dark/light tables into `client.js`
- `skin-tokens.json` — dark palette; `skin-tokens-light.json` — light palette
- `assets/bg-tail.webp`, `assets/bg-breach.webp`, `assets/bg-dolphins.webp`,
  `assets/bg-calves.webp` — the only files in `assets/`, the four bundled
  background photographs
- `locale/*.json` — the Plugins page title/description
- `LICENSE` — MIT licence for the plugin code; the four bundled photographs
  remain under the Unsplash licence credited above

The folder is ready to publish as-is: it contains only the runtime plugin
sources, the four default photographs, the two palettes, locales, icon and
docs. Earlier prototype renders (`out/`, `out2/`, `evidence/`) and the retired
1.4–2.0 decorations (`aurora`, `mist`, `ocean-whale*`, `liquid-map`) were
removed from the package folder in the 2.3.3 cleanup; they were not loaded or
inlined anywhere.

`index.js` is an empty Host half (`export function apply() {}`). Version
2.4.0 adds the floating header/composer/menu/Settings glass layer. Version
2.5.2 removes the legacy raster `icon.png`, its `./icon` package export, its
file-list entry and the old bitmap-based navigation mark. Version 2.5.3 adds a
new original vector whale-tail mark through `settings.section.icon`; the
package still ships no raster icon file. Version 2.3.0 renamed the package to
`@local/liquidwhale`, the bundle row to `liquidwhale`, the settings section id
to `liquidwhale`, and the visible name to **LiquidWhale**. The folder was
renamed from `whale-glass-icon-plugin` to `liquidwhale`. Internal CSS class
prefixes (`whaleGlass*`) and the `localStorage` keys stay unchanged so saved
settings and the skin itself survive the rename. Theme colours, backgrounds,
glass and video customisation are the scope of the plugin.

## Credits

Background photographs: the four Unsplash links above.
Liquid-glass look: the rim-glass MCP server (deep-sea preset).

## Icons

Version 2.5.3 introduces the **LiquidWhale tail mark**, drawn from scratch as a
single filled SVG silhouette and registered through `settings.section.icon`
under the `liquidwhale` section id. `LiquidWhaleTailIcon` renders one
`<path>` in a 24×24 viewBox using `fill="currentColor"`, so the mark follows
the Settings rail's text colour in dark and light themes and stays crisp at
the shell's 16 px slot size and on Retina displays. It has no background
plate, badge, bitmap, font dependency or network request.

The legacy early-version `icon.png` was removed in 2.5.2 together with its
`./icon` export, file-list entry and embedded bitmap data; it is not used by
the new mark or shipped anywhere in the package. The plugin does not touch
the macOS app/Dock icon: macOS resolves the bundle's original
`Contents/Resources/icon.icns`, and the app bundle's code and resources are
not edited by LiquidWhale.
