# 🐋 LiquidWhale · 鲸鱼液态玻璃 — DeepSeek Harness 液态玻璃皮肤

[English](README.md) | **简体中文**

DeepSeek Harness 的液态玻璃主题。真实边缘折射与色散，四张海洋背景，深浅模式各一套配色。左侧栏与主区透明度可分别调节。

![LiquidWhale](preview/preview-calves.jpg)

![LiquidWhale](preview/preview-tail.jpg)

![LiquidWhale](preview/preview-dolphins.jpg)

![LiquidWhale](preview/preview-breach.jpg)

## ✨ 特性

- 🪟 **真玻璃，不是毛玻璃** —— 输入框、菜单、设置弹窗是浮动玻璃，折射底下的内容。设置弹窗的外层面板和内部卡片都使用低不透明度填充，背景可以透过每一层显现。顶部栏保持原生布局，不悬浮；对话区玻璃面板只保留边缘折射，不绘制边框线。
- 🌊 **四张海洋背景** —— 鲸尾、鲸跃、海豚同游、鲸鱼母子。也可以用自己的图片 URL、本地上传，或本地视频背景。
- 🎚️ **光学参数可调** —— 折射、色散、边宽、玻璃模糊，背景透明度 / 模糊 / 缩放。
- 🌗 **深浅双模式** —— 两套完整配色，设置里一键切换。
- 🈳 **中英文双语** —— 设置页跟随系统语言，可随时手动切换。
- ⚡ **不卡** —— 滑块松手才应用，折射重算节流，背景图预缩放压缩。
- 🐋 **鲸尾标识** —— `icon.svg` 是原创的扁平青蓝渐变矢量尾标，用于插件列表；设置导航行用同一剪影配合 `currentColor` 显示。没有位图图标、阴影或发光。

## 📦 安装

```bash
dsh plugin --profile web add github:XianyunFu/LiquidWhale
```

重启 DeepSeek Harness，打开 **设置 → LiquidWhale**，开启整站皮肤。

适配 DeepSeek Harness 0.4.0-rc.2（`engines.dsh: ^0.4.0-rc.2`）。DSH 升级后若皮肤未显示，请到 **设置 → LiquidWhale** 确认「整站皮肤」开关已开启。


## 🎛️ 设置

全部在 **设置 → LiquidWhale** 里：

- **整站皮肤** —— 整套配色开关
- **背景** —— 预设照片、图片 URL、本地上传、本地视频（只存本机浏览器，不上传）
- **光学** —— 折射、色散、边宽、玻璃模糊
- **工作区透明度** —— 左侧栏与右侧主区分别调节（0% 不透明，100% 完全透明）
- **深色 / 浅色** 与 **中文 / English** 开关在页面顶部

## 🔍 原理

LiquidWhale 是 DeepSeek Harness（dsh）的皮肤插件。它在对话区上叠一层 Rim Glass 玻璃，并为深浅模式重写整套主题配色。不改 Harness 源码，关掉皮肤即恢复原界面。

基于 [Rim Glass](https://github.com/XianyunFu/Rim-Glass) —— 带真实计算边缘折射的液态玻璃风格。

已在 macOS 验证。Windows 与网页版未测试，欢迎提 issue。

## 📄 许可证

MIT
