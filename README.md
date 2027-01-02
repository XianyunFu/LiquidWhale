# 🐋 LiquidWhale — a liquid-glass skin for DeepSeek Harness

**English** | [简体中文](README.zh-CN.md)

A liquid-glass skin for DeepSeek Harness. Real edge refraction and dispersion, four ocean backgrounds, light and dark palettes. Sidebar and main area opacity adjustable separately.

![LiquidWhale](preview/preview-calves.jpg)

![LiquidWhale](preview/preview-tail.jpg)

![LiquidWhale](preview/preview-dolphins.jpg)

![LiquidWhale](preview/preview-breach.jpg)

## ✨ Features

- 🪟 **Real glass, not frosted blur** — the composer, menus and Settings dialog float as translucent Rim Glass surfaces and refract the content behind them. Inside Settings, both the outer panel and its cards use reduced-alpha fills so the backdrop stays visible through every layer. The conversation header keeps its native in-flow position, and the transcript glass pane uses edge refraction without drawing a border line.
- 🌊 **Four ocean backgrounds** — whale tail, breach, dolphins, mother and calves. Or use your own image URL, local upload, or local video backdrop.
- 🎚️ **Tunable optics** — refraction, dispersion, rim width, glass blur, background opacity / blur / zoom.
- 🌗 **Light and dark** — complete palettes for both, switchable in Settings.
- 🈳 **Chinese / English** — settings page follows your system language, switchable anytime.
- ⚡ **Built to stay smooth** — sliders commit on release, refraction rebuilds are throttled, backdrops are pre-scaled.
- 🐋 **Whale-tail identity** — `icon.svg` is an original flat cyan-to-blue gradient vector mark for the plugin list; the Settings row uses the same silhouette in `currentColor`. No bitmap icons, shadows or glow.

## 📦 Install

```bash
dsh plugin --profile web add github:XianyunFu/LiquidWhale
```

Restart DeepSeek Harness, then open **Settings → LiquidWhale** and turn on the whole-app skin.

Compatible with DeepSeek Harness 0.4.0-rc.2 (`engines.dsh: ^0.4.0-rc.2`). After a DSH upgrade, if the skin is not showing, open **Settings → LiquidWhale** and confirm **Whole-app theme** is on.


## 🎛️ Settings

Everything lives in **Settings → LiquidWhale**:

- **Whole-app skin** — on/off for the full palette
- **Background** — preset photo, image URL, local upload, or local video (stored only in your browser, never uploaded)
- **Optics** — refraction, dispersion, rim width, glass blur
- **Workspace transparency** — left sidebar and right content area, separately (0% opaque, 100% fully transparent)
- **Light / dark** and **中文 / English** switches at the top

## 🔍 How it works

LiquidWhale is a DeepSeek Harness (dsh) skin plugin. It layers a Rim Glass pane over the conversation and re-keys the app's theme tokens for light and dark palettes. No Harness source is modified; turning the skin off restores the stock UI.

Built with [Rim Glass](https://github.com/XianyunFu/Rim-Glass) — liquid-glass style with real computed edge refraction.

Verified on macOS. Windows and web are untested — issues welcome.

## 📄 License

MIT
