window.__ModuleLoader__.load({
  id: '@local/liquidwhale',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'whaleGlass'
    const BUILD_TAG = '2.7.5'
    const SKIN_STORAGE_KEY = 'dsh.whaleGlassSkin.enabled.v1'
    const LANGUAGE_STORAGE_KEY = 'dsh.liquidWhale.language.v1'
    const BG_TAIL_SRC = 'data:image/webp;base64,__BG_TAIL_DATA__'
    const BG_BREACH_SRC = 'data:image/webp;base64,__BG_BREACH_DATA__'
    const BG_DOLPHINS_SRC = 'data:image/webp;base64,__BG_DOLPHINS_DATA__'
    const BG_CALVES_SRC = 'data:image/webp;base64,__BG_CALVES_DATA__'
    // The four backgrounds the user supplied. They are bundled above as
    // compressed local copies, so the theme works without a network request.
    const BG_SOURCE_URLS = {
      tail: 'https://images.unsplash.com/photo-1761056214941-129af5919830?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      breach: 'https://images.unsplash.com/photo-1566393009478-ef02c54530a7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      dolphins: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      calves: 'https://images.unsplash.com/photo-1719450589784-c2c36ccf8e5b?q=80&w=1975&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    }
    const OCEAN_PREFS_KEY = 'dsh.whaleGlassOcean.prefs.v1'
    const VIDEO_DB_NAME = 'dsh-whale-glass-video'
    const VIDEO_STORE_NAME = 'backdrop'
    const VIDEO_RECORD_KEY = 'current'
    const BACKDROP_MAX_EDGE = 1280
    const BACKDROP_WEBP_QUALITY = 0.8
    const OCEAN_IMAGES = {tail: BG_TAIL_SRC, breach: BG_BREACH_SRC, dolphins: BG_DOLPHINS_SRC, calves: BG_CALVES_SRC}
    const OCEAN_IMAGE_IDS = ['tail', 'breach', 'dolphins', 'calves']
    const OCEAN_DEFAULTS = {
      opacity: 55,
      blur: 0,
      glassBlur: 4,
      refraction: 50,
      dispersion: 22,
      bevel: 22,
      zoom: 100,
      sidebarTransparency: 45,
      mainTransparency: 40,
      image: 'tail',
      customImage: '',
      imageUrl: '',
      mode: 'dark',
    }

    const COPY = {
      en: {
        nav: 'LiquidWhale',
        title: 'LiquidWhale',
        lead: 'A liquid-glass theme for DeepSeek Harness. Real edge refraction and dispersion, four ocean backgrounds, light and dark palettes. Sidebar and main area opacity adjustable separately.',
        skinTitle: 'Whole-app theme',
        skinCaption: 'Apply the LiquidWhale palette across the entire interface. Turn off to restore the original theme.',
        skinOn: 'On',
        skinOff: 'Off',
        oceanTitle: 'Liquid-glass backdrop',
        oceanCaption: 'Choose a background image and adjust refraction and dispersion. Changes apply immediately.',
        oceanImage: 'Background image',
        oceanTail: 'Whale tail',
        oceanBreach: 'Breaching whale',
        oceanDolphins: 'Dolphins',
        oceanCalves: 'Mother and calf',
        oceanCustom: 'Uploaded',
        oceanUrlLabel: 'Image URL',
        oceanUrlPlaceholder: 'https://example.com/photo.jpg',
        oceanUrlApply: 'Use this URL',
        oceanUrlInvalid: 'Enter a valid http(s) image URL.',
        oceanUpload: 'Upload local image',
        oceanUploadError: 'Could not use this file. Choose a PNG, JPEG or WebP image.',
        videoTitle: 'Local video background',
        videoPick: 'Choose local video',
        videoSaving: 'Saving video…',
        videoUse: 'Use this video',
        videoRemove: 'Remove video',
        videoEmpty: 'No local video saved.',
        videoHint: 'Stored only in this browser (IndexedDB) and never uploaded. MP4 or WebM recommended.',
        videoWrongType: 'Choose an MP4, WebM or MOV video file.',
        videoSaveFailed: 'Could not save this video: ',
        videoDeleteFailed: 'Could not remove this video: ',
        opacity: 'Background opacity',
        blur: 'Background blur',
        glassBlur: 'Glass blur',
        refraction: 'Rim glass refraction',
        dispersion: 'Rim glass dispersion',
        bevel: 'Rim glass bevel',
        zoom: 'Background zoom',
        workspaceTitle: 'Workspace transparency',
        workspaceCaption: 'The ocean backdrop fills the entire window. Adjust left sidebar and right main area transparency separately: 0% is fully opaque, 100% is fully transparent; higher values reveal more of the background.',
        sidebarTransparency: 'Left sidebar transparency',
        mainTransparency: 'Main area transparency',
        modeLabel: 'Color mode',
        modeDark: 'Dark',
        modeLight: 'Light',
        resetDefaults: 'Restore defaults',
        languageLabel: 'Language',
        languageZh: '中文',
        languageEn: 'English',
        footnote: 'Theme and preference changes apply immediately and are saved in this browser. Disabling the plugin removes the theme.',
        footnoteSessionOnly: 'Saved preferences are unavailable in this browser, so changes apply to this session only. The theme switch still works immediately.',
      },
      zh: {
        nav: 'LiquidWhale',
        title: 'LiquidWhale',
        lead: 'DeepSeek Harness 的液态玻璃主题。真实边缘折射与色散，四张海洋背景，深浅模式各一套配色。左侧栏与主区透明度可分别调节。',
        skinTitle: '整站皮肤',
        skinCaption: '开启后整套界面使用 LiquidWhale 配色，关闭恢复原主题。',
        skinOn: '已开启',
        skinOff: '已关闭',
        oceanTitle: '液态玻璃背景',
        oceanCaption: '选择背景图片，调节折射与色散，改动立即生效。',
        oceanImage: '背景图片',
        oceanTail: '鲸尾',
        oceanBreach: '鲸跃',
        oceanDolphins: '海豚同游',
        oceanCalves: '鲸鱼母子',
        oceanCustom: '本地上传',
        oceanUrlLabel: '图片 URL',
        oceanUrlPlaceholder: 'https://example.com/photo.jpg',
        oceanUrlApply: '使用此 URL',
        oceanUrlInvalid: '请输入有效的 http(s) 图片地址。',
        oceanUpload: '上传本地图片',
        oceanUploadError: '无法使用这张图片，请选择 PNG、JPEG 或 WebP。',
        videoTitle: '本地视频背景',
        videoPick: '选择本地视频',
        videoSaving: '正在保存视频…',
        videoUse: '使用此视频',
        videoRemove: '移除视频',
        videoEmpty: '暂无本地视频。',
        videoHint: '仅保存在本机浏览器（IndexedDB），不会上传。推荐 MP4 / WebM。',
        videoWrongType: '请选择 MP4、WebM 或 MOV 视频文件。',
        videoSaveFailed: '无法保存这个视频：',
        videoDeleteFailed: '无法移除这个视频：',
        opacity: '背景透明度',
        blur: '背景模糊',
        glassBlur: '玻璃模糊',
        refraction: 'Rim 玻璃折射',
        dispersion: 'Rim 玻璃色散',
        bevel: 'Rim 玻璃边宽',
        zoom: '背景缩放',
        workspaceTitle: '工作区透明度',
        workspaceCaption: '海洋背景铺满整个窗口。分别调节左侧栏与右侧主区的透明度：0% 完全不透明，100% 完全透明，数值越高背景越清楚。',
        sidebarTransparency: '左侧栏透明度',
        mainTransparency: '右侧主区透明度',
        modeLabel: '明暗模式',
        modeDark: '深色',
        modeLight: '浅色',
        resetDefaults: '恢复默认',
        languageLabel: '界面语言',
        languageZh: '中文',
        languageEn: 'English',
        footnote: '皮肤开关和已保存的偏好立即生效，并保存在当前浏览器中。关闭插件后皮肤随之移除。',
        footnoteSessionOnly: '当前浏览器无法保存偏好，改动仅在本次会话内有效；皮肤开关仍立即生效。',
      },
    }

    const SKIN_TOKENS = __SKIN_TOKENS__
    const SKIN_TOKENS_LIGHT = __SKIN_TOKENS_LIGHT__

    // Generated by the rim-glass MCP server: glass_css with the deep-sea
    // preset (radius 20, refraction 30, bevel 22, blur 4, dispersion 0.22).
    // The live lens attaches its per-element SVG displacement filter below.
    const RIM_GLASS_CSS = `
.rim-glass {
  --rim-glass-radius: 20;
  --rim-glass-refraction: 30;
  --rim-glass-bevel: 22;
  --rim-glass-blur: 4;
  --rim-glass-dispersion: 0.22;
  --rim-glass-highlight: 0.58;
  --rim-glass-tint: 0.22;
  --rim-glass-saturate: 1.28;
  --rim-glass-tint-rgb: 215 230 255;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: calc(var(--rim-glass-radius) * 1px);
  color: inherit;
  background: rgb(var(--rim-glass-tint-rgb) / var(--rim-glass-tint));
  border: 1px solid rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.55));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.9)),
    inset 0 0 0 1px rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.28)),
    inset 0 -1px 0 rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.18)),
    0 10px 24px rgb(16 22 36 / 0.08);
  backdrop-filter: blur(12px) saturate(1.28);
  -webkit-backdrop-filter: blur(12px) saturate(1.28);
}
.rim-glass.rim-glass-lens {
  backdrop-filter: var(--rim-glass-filter);
  -webkit-backdrop-filter: var(--rim-glass-filter);
}
@media (prefers-reduced-transparency: reduce) {
  .rim-glass {
    background: rgb(var(--rim-glass-tint-rgb) / 0.92);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
`

    const STYLES = `
.whaleGlassPage {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 2px;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
}
.whaleGlassHead {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.whaleGlassHeadRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 16px;
}
.whaleGlassTitle {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.whaleGlassLanguage {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: 999px;
  background: var(--dsw-alias-settings-card-fill);
}
.whaleGlassLanguageButton {
  margin: 0;
  padding: 5px 12px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.whaleGlassLanguageButton:hover {
  color: var(--dsw-alias-label-primary);
}
.whaleGlassLanguageButton[aria-pressed='true'] {
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-on-color);
}
.whaleGlassLanguageButton:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .whaleGlassLanguageButton {
    transition: none;
  }
}
.whaleGlassLead {
  margin: 0;
  max-width: 52ch;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassSkinRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  padding: 14px 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.whaleGlassSkinCopy {
  display: flex;
  flex: 1 1 220px;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.whaleGlassSkinTitle {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
}
.whaleGlassSkinCaption {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassSwitch {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 3px 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
}
.whaleGlassSwitch:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 4px;
}
.whaleGlassSwitchTrack {
  position: relative;
  display: block;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: var(--dsw-alias-border-l3);
  transition: background 160ms ease;
}
.whaleGlassSwitchThumb {
  position: absolute;
  top: 2px;
  left: 2px;
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-label-primary-foreground);
  box-shadow: none;
  transition: transform 160ms ease;
}
.whaleGlassSwitch--on .whaleGlassSwitchTrack {
  background: var(--dsw-alias-brand-primary);
}
.whaleGlassSwitch--on .whaleGlassSwitchThumb {
  transform: translateX(16px);
}
@media (prefers-reduced-motion: reduce) {
  .whaleGlassSwitchTrack,
  .whaleGlassSwitchThumb {
    transition: none;
  }
}
.whaleGlassSubSection {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.whaleGlassSubHead {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.whaleGlassSubTitle {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
}
.whaleGlassSubCaption {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassOceanPanel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 14px 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.whaleGlassImageRow {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 10px;
}
.whaleGlassImageGroup {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 8px;
}
.whaleGlassLabel {
  align-self: center;
  margin-right: 2px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.whaleGlassThumb {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 14px;
  cursor: pointer;
}
.whaleGlassThumbImage {
  display: block;
  width: 68px;
  height: 45px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  object-fit: cover;
  opacity: 0.75;
  transition: opacity 120ms ease, box-shadow 120ms ease, border-color 120ms ease;
}
.whaleGlassThumb:hover .whaleGlassThumbImage {
  opacity: 1;
}
.whaleGlassThumb[aria-pressed='true'] {
  color: var(--dsw-alias-label-primary);
}
.whaleGlassThumb[aria-pressed='true'] .whaleGlassThumbImage {
  opacity: 1;
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary), 0 0 16px color-mix(in srgb, var(--dsw-alias-brand-primary) 25%, transparent);
}
.whaleGlassThumb:focus-visible,
.whaleGlassModeButton:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.whaleGlassUpload {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 8px 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
}
.whaleGlassUpload:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.whaleGlassUpload:focus-within {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.whaleGlassUploadInput {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
}
.whaleGlassRangeGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px 22px;
}
.whaleGlassRangeRow {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.whaleGlassRangeHead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassRangeValue {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 52px;
  padding: 1px 8px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  color: var(--dsw-alias-label-primary);
  font-size: 11px;
  line-height: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.whaleGlassRange {
  --wg-range-progress: 0%;
  --wg-range-fill: #67e8f9;
  --wg-range-track: rgba(255, 255, 255, 0.24);
  -webkit-appearance: none;
  appearance: none;
  display: block;
  width: 100%;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
  touch-action: manipulation;
}
.whaleGlassRange::-webkit-slider-runnable-track {
  box-sizing: border-box;
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background:
    linear-gradient(var(--wg-range-fill), var(--wg-range-fill)) 0 0 / var(--wg-range-progress) 100% no-repeat,
    var(--wg-range-track);
}
.whaleGlassRange::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  margin-top: -4.5px;
  border: 0;
  border-radius: 50%;
  background: #7cecff;
  box-shadow: none;
}
.whaleGlassRange:focus {
  outline: none;
}
.whaleGlassRange:focus-visible {
  outline: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 62%, transparent);
  outline-offset: 2px;
}
.whaleGlassRange::-moz-range-track {
  box-sizing: border-box;
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: var(--wg-range-track);
}
.whaleGlassRange::-moz-range-progress {
  height: 3px;
  border-radius: 999px;
  background: var(--wg-range-fill);
}
.whaleGlassRange::-moz-range-thumb {
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border: 0;
  border-radius: 50%;
  background: #7cecff;
  box-shadow: none;
}

.whaleGlassModeRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 2px;
}
.whaleGlassModes {
  display: inline-flex;
  gap: 4px;
  padding: 3px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-settings-card-fill);
}
.whaleGlassModeButton {
  margin: 0;
  padding: 5px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
}
.whaleGlassModeButton[aria-pressed='true'] {
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-on-color);
}
.whaleGlassReset {
  align-self: flex-start;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-link);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.whaleGlassReset:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
  border-radius: 4px;
}
.whaleGlassUploadError {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-state-error-primary);
}
.whaleGlassGroupLabel {
  margin: 4px 0 -2px;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  align-items: stretch;
}
.whaleGlassOption {
  position: relative;
  display: block;
  min-width: 0;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.whaleGlassRadio {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.whaleGlassCard {
  pointer-events: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 18px;
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
}
.whaleGlassOption:hover .whaleGlassCard {
  border-color: var(--dsw-alias-border-l2);
  transform: translateY(-1px);
}
.whaleGlassOption:active .whaleGlassCard {
  transform: translateY(0);
}
.whaleGlassOption.whaleGlassOption--checked .whaleGlassCard {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 1.5px var(--dsw-alias-brand-primary),
    0 12px 28px color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
}
.whaleGlassRadio:focus-visible + .whaleGlassCard {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.whaleGlassStage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 12px;
  background: radial-gradient(circle at 30% 16%, #28465b 0%, #0b1a28 52%, #060c13 100%);
}
.whaleGlassPreview {
  display: block;
  width: 88%;
  height: 88%;
  object-fit: contain;
  filter: drop-shadow(0 18px 22px rgba(0, 0, 0, 0.34));
  user-select: none;
}
.whaleGlassBadge {
  position: absolute;
  top: 9px;
  right: 9px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border: 1px solid rgba(255, 255, 255, 0.17);
  border-radius: 999px;
  background: rgba(8, 14, 20, 0.70);
  color: #f4fbff;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  backdrop-filter: blur(8px);
}
.whaleGlassBadgeDot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #6ff2df;
  box-shadow: 0 0 8px rgba(111, 242, 223, 0.65);
}
.whaleGlassCopy {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 0 4px 4px;
}
.whaleGlassNameRow {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.whaleGlassName {
  font-size: 15px;
  line-height: 22px;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.whaleGlassTag {
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.whaleGlassDesc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassFoot {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 2px;
  padding-top: 14px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassFoot svg {
  flex: none;
  margin-top: 2px;
  color: var(--dsw-alias-state-success-primary);
}
.whaleGlassLive {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.whaleGlassUrlRow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.whaleGlassUrlInput {
  flex: 1 1 260px;
  min-width: 0;
  height: 34px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-settings-card-fill);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
}
.whaleGlassUrlInput::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.whaleGlassUrlInput:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.whaleGlassUrlApply {
  flex: none;
  margin: 0;
  padding: 8px 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
}
.whaleGlassUrlApply:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.whaleGlassUrlApply:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.whaleGlassVideoBlock {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}
.whaleGlassVideoHint {
  margin: 0;
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-secondary);
}
.whaleGlassVideoError {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-state-error-primary);
}
`

    const OCEAN_STYLES = `
.whaleGlassOceanFrame {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.whaleGlassOceanContent {
  position: relative;
  z-index: 2;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.whaleGlassOceanScene {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  border-radius: inherit;
  pointer-events: none;
  background: #04121d;
}
.whaleGlassOceanPhoto {
  position: absolute;
  inset: -4%;
  width: 108%;
  height: 108%;
  display: block;
  object-fit: cover;
  object-position: center;
  opacity: var(--wg-ocean-opacity, 0.55);
  transform: scale(var(--wg-ocean-zoom, 1));
  filter: blur(var(--wg-ocean-blur, 0px)) saturate(1.06) brightness(var(--wg-photo-brightness, 1));
  animation: whaleGlassOceanBreathe 36s ease-in-out infinite alternate;
  will-change: transform;
  user-select: none;
  pointer-events: none;
}
.whaleGlassOceanFrame[data-mode='light'] .whaleGlassOceanPhoto {
  --wg-photo-brightness: 1.08;
}
.whaleGlassOceanVideo {
  animation: none;
}
.whaleGlassOceanShade {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(74% 70% at 50% 48%, rgba(2, 14, 24, 0.50) 0%, rgba(2, 14, 24, 0.25) 55%, rgba(2, 14, 24, 0.04) 100%),
    linear-gradient(180deg, rgba(2, 16, 27, 0.62) 0%, rgba(2, 16, 27, 0.17) 24%, rgba(2, 16, 27, 0.08) 58%, rgba(2, 16, 27, 0.66) 100%);
}
.whaleGlassOceanFrame[data-mode='light'] .whaleGlassOceanShade {
  background:
    radial-gradient(74% 70% at 50% 48%, rgba(244, 252, 255, 0.58) 0%, rgba(244, 252, 255, 0.27) 55%, rgba(244, 252, 255, 0.04) 100%),
    linear-gradient(180deg, rgba(240, 251, 255, 0.68) 0%, rgba(240, 251, 255, 0.22) 24%, rgba(240, 251, 255, 0.10) 58%, rgba(225, 246, 252, 0.70) 100%);
}
.whaleGlassOceanRay {
  position: absolute;
  inset: -40% -10% auto -20%;
  height: 110%;
  filter: blur(26px);
  transform-origin: top center;
  background: linear-gradient(112deg, transparent 23%, rgba(120, 224, 243, 0.08) 31%, transparent 39%, transparent 56%, rgba(120, 224, 243, 0.05) 62%, transparent 70%);
  animation: whaleGlassShaft 22s ease-in-out infinite alternate;
  pointer-events: none;
}
.whaleGlassLiquidPane {
  position: absolute;
  inset: 22px 16px 14px;
  z-index: 1;
  border-radius: 28px;
  pointer-events: none;
}
.whaleGlassLiquidPane::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background:
    radial-gradient(62% 20% at 18% 0%, rgba(255, 255, 255, 0.18), transparent 72%),
    linear-gradient(116deg, transparent 39%, rgba(224, 252, 255, 0.08) 46%, transparent 53%);
}
.whaleGlassLiquidPane::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 24px rgba(168, 242, 255, 0.08);
}
@keyframes whaleGlassOceanBreathe {
  from { transform: scale(var(--wg-ocean-zoom, 1)) translate3d(0, 0, 0); }
  to { transform: scale(var(--wg-ocean-zoom-end, 1.04)) translate3d(-0.7%, -0.5%, 0); }
}
@keyframes whaleGlassShaft {
  from { opacity: 0.6; transform: translateX(-16px) rotate(-1.2deg); }
  to { opacity: 1; transform: translateX(34px) rotate(1.4deg); }
}
@media (prefers-reduced-motion: reduce) {
  .whaleGlassOceanPhoto,
  .whaleGlassOceanRay {
    animation: none;
  }
}
` + RIM_GLASS_CSS

    // Window-level glass. The ocean scene lives once, behind every column of the
    // app frame; the left sidebar and right content area paint their own tint on
    // top of it, so lowering the tint's alpha reveals the same photo or video
    // behind both sides without seams or duplicated video playback.
    const WORKSPACE_STYLES = OCEAN_STYLES + `
[data-wg-glass='on'] {
  isolation: isolate;
}
[data-wg-glass='on'][data-wg-mode='dark'] {
  --wg-side-rgb: 7 31 47;
  --wg-main-rgb: 5 24 38;
}
[data-wg-glass='on'][data-wg-mode='light'] {
  --wg-side-rgb: 227 241 247;
  --wg-main-rgb: 226 243 249;
}
[data-wg-glass='on'] > .wgWorkspaceScene {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  border-radius: 0;
  pointer-events: none;
  background: #04121d;
}
.wgWorkspaceScene[data-mode='light'] .whaleGlassOceanPhoto {
  --wg-photo-brightness: 1.08;
}
.wgWorkspaceScene[data-mode='light'] .whaleGlassOceanShade {
  background:
    radial-gradient(74% 70% at 50% 48%, rgba(244, 252, 255, 0.58) 0%, rgba(244, 252, 255, 0.27) 55%, rgba(244, 252, 255, 0.04) 100%),
    linear-gradient(180deg, rgba(240, 251, 255, 0.68) 0%, rgba(240, 251, 255, 0.22) 24%, rgba(240, 251, 255, 0.10) 58%, rgba(225, 246, 252, 0.70) 100%);
}
[data-wg-glass='on'] > [data-wg-sidebar-col] {
  background: rgb(var(--wg-side-rgb) / var(--wg-side-alpha, 1)) !important;
}
[data-wg-glass='on'] > [data-wg-sidebar-col] > * {
  background: transparent !important;
}
[data-wg-glass='on'] > [data-wg-main-col] {
  --dsw-alias-bg-base: transparent;
  background: rgb(var(--wg-main-rgb) / var(--wg-main-alpha, 1)) !important;
}
/* The conversation pane keeps only its backdrop refraction. Its tinted fill,
   border, box-shadow and both sheen pseudo-elements created a bright strip
   where the pane's top edge peeked out above the conversation content, so
   they are removed or made transparent here. */
.whaleGlassLiquidPane.rim-glass {
  border-color: transparent !important;
  box-shadow: none !important;
  background: transparent !important;
}
.whaleGlassLiquidPane::before,
.whaleGlassLiquidPane::after {
  display: none !important;
}
`

    // Floating glass for the composer card, menus and the Settings dialog.
    // The conversation header stays in its native in-flow position.
    // Every surface is attached to the same rimGlass runtime
    // as the conversation pane, so refraction, dispersion and bevel come from
    // the live Rim sliders rather than fixed values.
    const FLOATING_STYLES = `
[data-wg-float][data-wg-mode='dark'] {
  --wg-float-rgb: 8 31 50;
  --wg-float-edge: rgba(196, 236, 250, 0.38);
  --wg-float-highlight: rgba(255, 255, 255, 0.34);
  --wg-float-bottom: rgba(168, 236, 255, 0.08);
  --wg-float-sheen: rgba(255, 255, 255, 0.07);
  --wg-float-shadow: 0 18px 44px rgba(0, 7, 18, 0.36), 0 2px 8px rgba(0, 7, 18, 0.18);
}
[data-wg-float][data-wg-mode='light'] {
  --wg-float-rgb: 232 247 252;
  --wg-float-edge: rgba(255, 255, 255, 0.76);
  --wg-float-highlight: rgba(255, 255, 255, 0.9);
  --wg-float-bottom: rgba(255, 255, 255, 0.3);
  --wg-float-sheen: rgba(255, 255, 255, 0.22);
  --wg-float-shadow: 0 18px 44px rgba(3, 30, 48, 0.2), 0 2px 8px rgba(3, 30, 48, 0.1);
}
[data-wg-float] {
  --wg-float-alpha: 0.58;
  background:
    linear-gradient(180deg, var(--wg-float-sheen) 0%, rgba(255, 255, 255, 0) 44%),
    rgb(var(--wg-float-rgb) / var(--wg-float-alpha)) !important;
  border: 1px solid var(--wg-float-edge) !important;
  box-shadow:
    inset 0 1px 0 var(--wg-float-highlight),
    inset 0 -1px 0 var(--wg-float-bottom),
    var(--wg-float-shadow) !important;
}
[data-wg-float='composer'] {
  --wg-float-alpha: 0.56;
  border-radius: 28px !important;
}
[data-wg-float='composer'][data-wg-mode='light'] {
  --wg-float-alpha: 0.62;
}
[data-wg-float='menu'] {
  --dsw-menu-surface-fill: transparent !important;
  --dsw-menu-backdrop-filter: none !important;
}
[data-wg-float='menu'][data-wg-mode='dark'] {
  --wg-float-alpha: 0.66;
}
[data-wg-float='menu'][data-wg-mode='light'] {
  --wg-float-alpha: 0.7;
}
[data-wg-float='menu'] > [aria-hidden='true'] {
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
[data-wg-float='settings'][data-wg-mode='dark'] {
  --wg-float-alpha: 0.22;
  --dsw-alias-settings-card-fill: rgb(7 28 45 / 0.28);
  --dsw-alias-settings-card-stroke: rgba(196, 236, 250, 0.18);
  --dsw-alias-bg-layer-1: rgb(8 30 47 / 0.24);
  --dsw-alias-bg-layer-2: rgb(10 36 54 / 0.28);
  --dsw-alias-bg-layer-3: rgb(18 58 80 / 0.32);
  --dsw-alias-bg-module-platform: rgb(10 38 56 / 0.28);
}
[data-wg-float='settings'][data-wg-mode='light'] {
  --wg-float-alpha: 0.38;
  --dsw-alias-settings-card-fill: rgb(244 251 254 / 0.36);
  --dsw-alias-settings-card-stroke: rgba(18, 88, 110, 0.16);
  --dsw-alias-bg-layer-1: rgb(244 251 254 / 0.34);
  --dsw-alias-bg-layer-2: rgb(233 245 250 / 0.38);
  --dsw-alias-bg-layer-3: rgb(217 237 245 / 0.42);
  --dsw-alias-bg-module-platform: rgb(233 246 251 / 0.38);
}
[data-wg-dialog-mask='settings'] {
  background: rgba(1, 11, 21, 0.06) !important;
  backdrop-filter: blur(1px) !important;
  -webkit-backdrop-filter: blur(1px) !important;
}
[data-wg-dialog-mask='settings'][data-wg-mode='light'] {
  background: rgba(214, 241, 249, 0.06) !important;
  backdrop-filter: blur(1px) !important;
  -webkit-backdrop-filter: blur(1px) !important;
}
`

    // A tiny module-scoped store keeps every mark and the Settings page in sync.
    let storageError = false
    let skinEnabled = readSavedSkinEnabled()
    let oceanPrefs = readSavedOceanPrefs()
    const listeners = new Set()
    let languagePreference = readSavedLanguagePreference()
    let settingsLanguage = languagePreference !== null ? languagePreference : detectSystemLanguage()

    function readSavedSkinEnabled() {
      try {
        return window.localStorage.getItem(SKIN_STORAGE_KEY) !== '0'
      } catch (error) {
        storageError = true
        return true
      }
    }

    function normalizeLanguage(value) {
      return value === 'zh' || value === 'en' ? value : null
    }

    function detectSystemLanguage() {
      try {
        const tags = typeof navigator !== 'undefined'
          ? [navigator.language].concat(Array.isArray(navigator.languages) ? navigator.languages : [])
          : []
        const primary = tags.find((tag) => typeof tag === 'string' && tag.trim() !== '') || ''
        return /^zh(?:[-_]|$)/i.test(primary) ? 'zh' : 'en'
      } catch (error) {
        return 'en'
      }
    }

    function readSavedLanguagePreference() {
      try {
        return normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY))
      } catch (error) {
        storageError = true
        return null
      }
    }

    function clampNumber(value, min, max, fallback) {
      const number = Number(value)
      return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback
    }

    function isHttpImageUrl(value) {
      if (typeof value !== 'string' || value.trim() === '') return false
      try {
        const parsed = new URL(value)
        return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      } catch (error) {
        return false
      }
    }

    function normalizeOceanPrefs(value) {
      const source = value !== null && typeof value === 'object' ? value : {}
      const customImage = typeof source.customImage === 'string' && source.customImage.startsWith('data:image/')
        ? source.customImage
        : ''
      const imageUrl = isHttpImageUrl(source.imageUrl) ? source.imageUrl.trim() : ''
      const legacyImage = source.image === 'wake' ? 'breach' : source.image
      let image = OCEAN_IMAGE_IDS.includes(legacyImage) ? legacyImage : ''
      if (source.image === 'custom' && customImage !== '') image = 'custom'
      else if (source.image === 'url' && imageUrl !== '') image = 'url'
      else if (source.image === 'video') image = 'video'
      if (image === '') image = OCEAN_DEFAULTS.image
      return {
        opacity: clampNumber(source.opacity, 0, 100, OCEAN_DEFAULTS.opacity),
        blur: clampNumber(source.blur, 0, 24, OCEAN_DEFAULTS.blur),
        glassBlur: clampNumber(source.glassBlur, 0, 24, OCEAN_DEFAULTS.glassBlur),
        refraction: clampNumber(source.refraction, 0, 100, OCEAN_DEFAULTS.refraction),
        dispersion: clampNumber(source.dispersion, 0, 100, OCEAN_DEFAULTS.dispersion),
        bevel: clampNumber(source.bevel, 6, 60, OCEAN_DEFAULTS.bevel),
        zoom: clampNumber(source.zoom, 70, 160, OCEAN_DEFAULTS.zoom),
        sidebarTransparency: clampNumber(source.sidebarTransparency, 0, 100, OCEAN_DEFAULTS.sidebarTransparency),
        mainTransparency: clampNumber(source.mainTransparency, 0, 100, OCEAN_DEFAULTS.mainTransparency),
        image,
        customImage,
        imageUrl,
        mode: source.mode === 'light' ? 'light' : 'dark',
      }
    }

    function readSavedOceanPrefs() {
      try {
        return normalizeOceanPrefs(JSON.parse(window.localStorage.getItem(OCEAN_PREFS_KEY) || 'null'))
      } catch (error) {
        storageError = true
        return normalizeOceanPrefs(null)
      }
    }

    function subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    }

    function getSkinEnabled() {
      return skinEnabled
    }

    function getOceanPrefs() {
      return oceanPrefs
    }

    function getSettingsLanguage() {
      return settingsLanguage
    }

    function emitChoice() {
      for (const listener of Array.from(listeners)) {
        try { listener() } catch (error) { /* one view must not silence the rest */ }
      }
    }

    function setSkinEnabled(next) {
      const value = Boolean(next)
      if (value === skinEnabled) return
      skinEnabled = value
      try {
        window.localStorage.setItem(SKIN_STORAGE_KEY, value ? '1' : '0')
        storageError = false
      } catch (error) {
        storageError = true
      }
      emitChoice()
    }

    function setOceanPrefs(patch) {
      oceanPrefs = normalizeOceanPrefs({...oceanPrefs, ...patch})
      try {
        window.localStorage.setItem(OCEAN_PREFS_KEY, JSON.stringify(oceanPrefs))
        storageError = false
      } catch (error) {
        storageError = true
      }
      emitChoice()
    }

    function resetOceanPrefs() {
      oceanPrefs = normalizeOceanPrefs({...OCEAN_DEFAULTS, mode: oceanPrefs.mode})
      try {
        window.localStorage.setItem(OCEAN_PREFS_KEY, JSON.stringify(oceanPrefs))
        storageError = false
      } catch (error) {
        storageError = true
      }
      emitChoice()
    }

    function setSettingsLanguage(next) {
      const value = normalizeLanguage(next)
      if (value === null) return
      if (value === settingsLanguage && languagePreference === value) return
      languagePreference = value
      settingsLanguage = value
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, value)
        storageError = false
      } catch (error) {
        storageError = true
      }
      emitChoice()
    }

    function syncSystemLanguage() {
      if (languagePreference !== null) return
      const next = detectSystemLanguage()
      if (next === settingsLanguage) return
      settingsLanguage = next
      emitChoice()
    }

    function onChangeStorage(event) {
      if (event.key === SKIN_STORAGE_KEY) {
        const next = event.newValue !== '0'
        if (next === skinEnabled) return
        skinEnabled = next
        emitChoice()
      } else if (event.key === OCEAN_PREFS_KEY) {
        try {
          oceanPrefs = normalizeOceanPrefs(JSON.parse(event.newValue || 'null'))
        } catch (error) {
          oceanPrefs = normalizeOceanPrefs(null)
        }
        emitChoice()
      } else if (event.key === LANGUAGE_STORAGE_KEY) {
        languagePreference = normalizeLanguage(event.newValue)
        settingsLanguage = languagePreference !== null ? languagePreference : detectSystemLanguage()
        emitChoice()
      }
    }

    function useSkinEnabled() {
      return React.useSyncExternalStore(subscribe, getSkinEnabled, getSkinEnabled)
    }

    function useOceanPrefs() {
      return React.useSyncExternalStore(subscribe, getOceanPrefs, getOceanPrefs)
    }

    function useSettingsLanguage() {
      return React.useSyncExternalStore(subscribe, getSettingsLanguage, getSettingsLanguage)
    }

    // The local video is kept in IndexedDB (not localStorage): large files stay
    // on this machine and survive a page reload without entering any prompt.
    let videoState = {status: 'loading', url: '', name: '', size: 0, type: '', error: ''}
    const videoListeners = new Set()

    function getVideoState() {
      return videoState
    }

    function useVideoState() {
      return React.useSyncExternalStore(subscribeVideo, getVideoState, getVideoState)
    }

    function subscribeVideo(listener) {
      videoListeners.add(listener)
      return () => { videoListeners.delete(listener) }
    }

    function setVideoState(next) {
      videoState = {...videoState, ...next}
      for (const listener of Array.from(videoListeners)) {
        try { listener() } catch (error) { /* one view must not silence the rest */ }
      }
    }

    function openVideoDb() {
      return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
          reject(new Error('IndexedDB is unavailable'))
          return
        }
        let request
        try {
          request = indexedDB.open(VIDEO_DB_NAME, 1)
        } catch (error) {
          reject(error)
          return
        }
        request.onupgradeneeded = () => {
          const database = request.result
          if (!database.objectStoreNames.contains(VIDEO_STORE_NAME)) {
            database.createObjectStore(VIDEO_STORE_NAME)
          }
        }
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error || new Error('Could not open the video store'))
        request.onblocked = () => reject(new Error('The video store is busy'))
      })
    }

    async function readStoredVideo() {
      const database = await openVideoDb()
      try {
        return await new Promise((resolve, reject) => {
          const transaction = database.transaction(VIDEO_STORE_NAME, 'readonly')
          const request = transaction.objectStore(VIDEO_STORE_NAME).get(VIDEO_RECORD_KEY)
          request.onsuccess = () => resolve(request.result || null)
          request.onerror = () => reject(request.error || new Error('Could not read the video'))
        })
      } finally {
        database.close()
      }
    }

    async function hydrateVideo() {
      try {
        const record = await readStoredVideo()
        if (record === null || record === undefined || record.blob === null || record.blob === undefined) {
          setVideoState({status: 'empty', url: '', name: '', size: 0, type: '', error: ''})
          return
        }
        if (videoState.url !== '') URL.revokeObjectURL(videoState.url)
        const url = URL.createObjectURL(record.blob)
        setVideoState({
          status: 'ready',
          url,
          name: typeof record.name === 'string' ? record.name : 'video',
          size: Number.isFinite(Number(record.size)) ? Number(record.size) : (record.blob.size || 0),
          type: typeof record.type === 'string' ? record.type : (record.blob.type || ''),
          error: '',
        })
      } catch (error) {
        setVideoState({status: 'error', url: '', name: '', size: 0, type: '', error: error instanceof Error ? error.message : String(error)})
      }
    }

    async function storeVideoFile(file) {
      const database = await openVideoDb()
      try {
        await new Promise((resolve, reject) => {
          const transaction = database.transaction(VIDEO_STORE_NAME, 'readwrite')
          transaction.oncomplete = () => resolve(undefined)
          transaction.onerror = () => reject(transaction.error || new Error('Could not save the video'))
          transaction.onabort = () => reject(transaction.error || new Error('Could not save the video'))
          transaction.objectStore(VIDEO_STORE_NAME).put({
            blob: file,
            name: file.name || 'video',
            type: file.type || '',
            size: file.size || 0,
            savedAt: Date.now(),
          }, VIDEO_RECORD_KEY)
        })
      } finally {
        database.close()
      }
      await hydrateVideo()
    }

    async function deleteStoredVideo() {
      const database = await openVideoDb()
      try {
        await new Promise((resolve, reject) => {
          const transaction = database.transaction(VIDEO_STORE_NAME, 'readwrite')
          transaction.oncomplete = () => resolve(undefined)
          transaction.onerror = () => reject(transaction.error || new Error('Could not remove the video'))
          transaction.onabort = () => reject(transaction.error || new Error('Could not remove the video'))
          transaction.objectStore(VIDEO_STORE_NAME).delete(VIDEO_RECORD_KEY)
        })
      } finally {
        database.close()
      }
      if (videoState.url !== '') URL.revokeObjectURL(videoState.url)
      setVideoState({status: 'empty', url: '', name: '', size: 0, type: '', error: ''})
    }

    function formatVideoBytes(bytes) {
      const size = Number(bytes)
      if (!Number.isFinite(size) || size <= 0) return ''
      if (size >= 1024 * 1024 * 1024) return (size / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
      if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(1) + ' MB'
      return Math.max(1, Math.round(size / 1024)) + ' KB'
    }

    function oceanImageSrc(prefs) {
      if (prefs.image === 'custom' && prefs.customImage !== '') return prefs.customImage
      if (prefs.image === 'url' && prefs.imageUrl !== '') return prefs.imageUrl
      return OCEAN_IMAGES[prefs.image] || OCEAN_IMAGES[OCEAN_DEFAULTS.image]
    }

    const optimizedBackdropUrls = new Map()
    const pendingBackdropOptimizations = new Map()

    function scaledBackdropCanvas(image) {
      const width = image.naturalWidth
      const height = image.naturalHeight
      if (!width || !height) throw new Error('empty image')
      const scale = Math.min(1, BACKDROP_MAX_EDGE / Math.max(width, height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(width * scale))
      canvas.height = Math.max(1, Math.round(height * scale))
      const context = canvas.getContext('2d')
      if (context === null) throw new Error('canvas unavailable')
      context.imageSmoothingEnabled = true
      context.imageSmoothingQuality = 'high'
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      return canvas
    }

    function rememberOptimizedBackdrop(url, optimized) {
      optimizedBackdropUrls.set(url, optimized)
      while (optimizedBackdropUrls.size > 6) {
        const oldest = optimizedBackdropUrls.keys().next().value
        optimizedBackdropUrls.delete(oldest)
      }
    }

    function optimizeBackdropUrl(url) {
      const cached = optimizedBackdropUrls.get(url)
      if (cached !== undefined) return Promise.resolve(cached)
      const pending = pendingBackdropOptimizations.get(url)
      if (pending !== undefined) return pending
      const task = new Promise((resolve) => {
        const image = new Image()
        let settled = false
        const finish = (result) => {
          if (settled) return
          settled = true
          pendingBackdropOptimizations.delete(url)
          rememberOptimizedBackdrop(url, result)
          resolve(result)
        }
        image.crossOrigin = 'anonymous'
        image.decoding = 'async'
        image.onload = () => {
          try {
            if (Math.max(image.naturalWidth, image.naturalHeight) <= BACKDROP_MAX_EDGE) {
              finish(url)
              return
            }
            const encoded = scaledBackdropCanvas(image).toDataURL('image/webp', BACKDROP_WEBP_QUALITY)
            finish(encoded.startsWith('data:image/webp') ? encoded : url)
          } catch (error) {
            finish(url)
          }
        }
        image.onerror = () => { finish(url) }
        image.src = url
      })
      pendingBackdropOptimizations.set(url, task)
      return task
    }

    // Presets are pre-scaled WebP assets inlined by build.py and uploads are
    // already resized in readOceanImageFile. Remote URL images are decoded,
    // downscaled to 1280 px max edge and re-encoded as WebP before first paint;
    // a CORS-restricted source falls back to its original URL.
    function displayBackdropImageSrc(prefs) {
      if (prefs.image === 'url' && prefs.imageUrl !== '') {
        const url = prefs.imageUrl
        const optimized = optimizedBackdropUrls.get(url)
        if (optimized !== undefined) return optimized
        if (!pendingBackdropOptimizations.has(url)) {
          optimizeBackdropUrl(url).then(() => { if (skinEnabled) syncWorkspaceGlass() })
        }
        return OCEAN_IMAGES[OCEAN_DEFAULTS.image]
      }
      return oceanImageSrc(prefs)
    }

    const WORKSPACE_VARS = [
      '--wg-ocean-opacity', '--wg-ocean-blur', '--wg-ocean-zoom', '--wg-ocean-zoom-end',
      '--wg-side-alpha', '--wg-main-alpha',
    ]
    const workspace = {
      frame: null,
      scene: null,
      media: null,
      mediaKey: '',
      sidebarCol: null,
      centerCol: null,
    }

    function workspacePrefersReducedMotion() {
      try {
        return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      } catch (error) {
        return false
      }
    }

    function findWorkspaceFrame() {
      const rightbar = document.querySelector('[data-rightbar-col]')
      if (rightbar !== null && rightbar.parentElement !== null) return rightbar.parentElement
      const overlay = document.querySelector('[data-shell-overlay]')
      return overlay !== null ? overlay.parentElement : null
    }

    function findLayoutColumn(frame, suffix) {
      for (const child of Array.from(frame.children)) {
        if (child.classList && Array.from(child.classList).some((name) => name.endsWith(suffix))) return child
      }
      return null
    }

    function detachWorkspaceGlass() {
      const {frame, scene, sidebarCol, centerCol} = workspace
      if (scene !== null && scene.parentNode !== null) scene.parentNode.removeChild(scene)
      if (sidebarCol !== null) sidebarCol.removeAttribute('data-wg-sidebar-col')
      if (centerCol !== null) centerCol.removeAttribute('data-wg-main-col')
      if (frame !== null) {
        frame.removeAttribute('data-wg-glass')
        frame.removeAttribute('data-wg-mode')
        for (const name of WORKSPACE_VARS) frame.style.removeProperty(name)
      }
      workspace.frame = null
      workspace.scene = null
      workspace.media = null
      workspace.mediaKey = ''
      workspace.sidebarCol = null
      workspace.centerCol = null
    }

    function syncWorkspacePlayback() {
      const media = workspace.media
      if (media === null || media.tagName !== 'VIDEO') return
      media.muted = true
      if (workspacePrefersReducedMotion()) {
        media.pause()
        return
      }
      const playing = media.play()
      if (playing !== undefined && typeof playing.catch === 'function') playing.catch(() => {})
    }

    function syncWorkspaceMedia() {
      const scene = workspace.scene
      if (scene === null) return
      const usingVideo = oceanPrefs.image === 'video' && videoState.url !== ''
      const src = usingVideo ? videoState.url : displayBackdropImageSrc(oceanPrefs)
      const key = (usingVideo ? 'video:' : 'image:') + src
      if (workspace.mediaKey !== key) {
        if (workspace.media !== null && workspace.media.parentNode !== null) workspace.media.parentNode.removeChild(workspace.media)
        let media
        if (usingVideo) {
          media = document.createElement('video')
          media.className = 'whaleGlassOceanPhoto whaleGlassOceanVideo'
          media.muted = true
          media.loop = true
          media.playsInline = true
          media.setAttribute('playsinline', '')
          media.preload = 'auto'
          media.src = src
        } else {
          media = document.createElement('img')
          media.className = 'whaleGlassOceanPhoto'
          media.alt = ''
          media.draggable = false
          media.decoding = 'async'
          media.src = src
        }
        scene.insertBefore(media, scene.firstChild)
        workspace.media = media
        workspace.mediaKey = key
      }
      syncWorkspacePlayback()
    }

    function syncWorkspaceGlass() {
      if (!skinEnabled) {
        if (workspace.frame !== null) detachWorkspaceGlass()
        return
      }
      const frame = findWorkspaceFrame()
      if (frame === null) return
      if (workspace.frame !== frame) detachWorkspaceGlass()
      if (workspace.frame === null) {
        const sidebarCol = findLayoutColumn(frame, '_sidebarCol')
        const centerCol = findLayoutColumn(frame, '_centerCol')
        const scene = document.createElement('div')
        scene.className = 'whaleGlassOceanScene wgWorkspaceScene'
        scene.setAttribute('data-wg-workspace-scene', '')
        scene.setAttribute('aria-hidden', 'true')
        frame.insertBefore(scene, frame.firstChild)
        if (sidebarCol !== null) sidebarCol.setAttribute('data-wg-sidebar-col', '')
        if (centerCol !== null) centerCol.setAttribute('data-wg-main-col', '')
        workspace.frame = frame
        workspace.scene = scene
        workspace.sidebarCol = sidebarCol
        workspace.centerCol = centerCol
        workspace.media = null
        workspace.mediaKey = ''
      }
      frame.setAttribute('data-wg-glass', 'on')
      frame.setAttribute('data-wg-mode', oceanPrefs.mode)
      const zoom = oceanPrefs.zoom / 100
      frame.style.setProperty('--wg-ocean-opacity', String(oceanPrefs.opacity / 100))
      frame.style.setProperty('--wg-ocean-blur', oceanPrefs.blur + 'px')
      frame.style.setProperty('--wg-ocean-zoom', String(zoom))
      frame.style.setProperty('--wg-ocean-zoom-end', String(zoom * 1.04))
      frame.style.setProperty('--wg-side-alpha', String((100 - oceanPrefs.sidebarTransparency) / 100))
      frame.style.setProperty('--wg-main-alpha', String((100 - oceanPrefs.mainTransparency) / 100))
      workspace.scene.setAttribute('data-mode', oceanPrefs.mode)
      syncWorkspaceMedia()
    }

    const FLOATING_SELECTOR = '[data-composer-card], [data-menu-material="translucent"], [role="dialog"][aria-modal="true"][data-shortcut-modal="settings"]'
    const FLOATING_OPTIC_VARS = [
      '--rim-glass-radius', '--rim-glass-refraction', '--rim-glass-bevel',
      '--rim-glass-blur', '--rim-glass-dispersion', '--rim-glass-saturate',
    ]
    const floatingGlass = new Map()

    function floatingRadius(el, fallback) {
      const value = parseFloat(getComputedStyle(el).borderTopLeftRadius)
      return Number.isFinite(value) && value > 0 ? value : fallback
    }

    function applyFloatingExtras(record) {
      for (const extra of record.extras) {
        for (const name of Object.keys(extra.attrs)) extra.el.setAttribute(name, extra.attrs[name])
        if (extra.mode) extra.el.setAttribute('data-wg-mode', oceanPrefs.mode)
      }
    }

    function applyFloatingOptics(el, record) {
      el.setAttribute('data-wg-mode', oceanPrefs.mode)
      applyFloatingExtras(record)
      el.style.setProperty('--rim-glass-radius', String(floatingRadius(el, record.fallbackRadius)))
      // Same mapping as the conversation pane: the three live Rim sliders drive
      // every floating surface; glassBlur drives their backdrop blur as well.
      el.style.setProperty('--rim-glass-refraction', String(oceanPrefs.refraction * 0.6))
      el.style.setProperty('--rim-glass-bevel', String(oceanPrefs.bevel))
      el.style.setProperty('--rim-glass-blur', String(oceanPrefs.glassBlur))
      el.style.setProperty('--rim-glass-dispersion', String(oceanPrefs.dispersion / 100))
      el.style.setProperty('--rim-glass-saturate', '1.26')
    }

    function releaseFloatingGlass(el, record) {
      rimGlassDetach(el)
      el.removeAttribute('data-wg-float')
      el.removeAttribute('data-wg-mode')
      for (const name of FLOATING_OPTIC_VARS) el.style.removeProperty(name)
      for (const extra of record.extras) {
        for (const name of Object.keys(extra.attrs)) extra.el.removeAttribute(name)
        if (extra.mode) extra.el.removeAttribute('data-wg-mode')
      }
    }

    function collectFloatingTargets() {
      const targets = []
      for (const el of document.querySelectorAll('[data-composer-card]')) {
        targets.push({el, kind: 'composer', fallbackRadius: 28, extras: []})
      }
      for (const el of document.querySelectorAll('[data-menu-material="translucent"]')) {
        targets.push({el, kind: 'menu', fallbackRadius: 16, extras: []})
      }
      for (const el of document.querySelectorAll('[role="dialog"][aria-modal="true"][data-shortcut-modal="settings"]')) {
        const host = el.parentElement
        const extras = []
        if (host !== null) {
          extras.push({el: host, attrs: {'data-wg-float-host': 'settings'}})
          for (const child of Array.from(host.children)) {
            if (child !== el && child.getAttribute('aria-hidden') === 'true') {
              extras.push({el: child, attrs: {'data-wg-dialog-mask': 'settings'}, mode: true})
            }
          }
        }
        targets.push({el, kind: 'settings', fallbackRadius: 28, extras})
      }
      return targets
    }

    function syncFloatingGlass(reconcileOnly = false) {
      if (!skinEnabled) {
        for (const [el, record] of floatingGlass) releaseFloatingGlass(el, record)
        floatingGlass.clear()
        return
      }
      const targets = collectFloatingTargets()
      const wanted = new Set()
      for (const target of targets) {
        const el = target.el
        wanted.add(el)
        let record = floatingGlass.get(el)
        if (record === undefined) {
          record = {kind: target.kind, fallbackRadius: target.fallbackRadius, extras: target.extras}
          floatingGlass.set(el, record)
          el.setAttribute('data-wg-float', target.kind)
          try {
            applyFloatingOptics(el, record)
            rimGlassAttach(el, RIM_GLASS_FALLBACK)
          } catch (error) {
            rimGlassDetach(el)
            floatingGlass.delete(el)
            el.removeAttribute('data-wg-float')
            el.removeAttribute('data-wg-mode')
            for (const name of FLOATING_OPTIC_VARS) el.style.removeProperty(name)
            for (const extra of record.extras) {
              for (const name of Object.keys(extra.attrs)) extra.el.removeAttribute(name)
              if (extra.mode) extra.el.removeAttribute('data-wg-mode')
            }
          }
        } else {
          if (reconcileOnly) continue
          record.extras = target.extras
          applyFloatingOptics(el, record)
          rimGlassRefresh(el, RIM_GLASS_FALLBACK)
        }
      }
      for (const [el, record] of Array.from(floatingGlass)) {
        if (wanted.has(el)) continue
        releaseFloatingGlass(el, record)
        floatingGlass.delete(el)
      }
    }

    function nodeMayContainFloatingTarget(node) {
      return node.nodeType === 1 && (node.matches(FLOATING_SELECTOR) || node.querySelector(FLOATING_SELECTOR) !== null)
    }

    async function readOceanImageFile(file) {
      if (file === null || file === undefined || !String(file.type).startsWith('image/')) {
        throw new Error('not an image')
      }
      const url = URL.createObjectURL(file)
      try {
        const image = await new Promise((resolve, reject) => {
          const candidate = new Image()
          candidate.onload = () => resolve(candidate)
          candidate.onerror = () => reject(new Error('image could not be decoded'))
          candidate.src = url
        })
        return scaledBackdropCanvas(image).toDataURL('image/webp', BACKDROP_WEBP_QUALITY)
      } finally {
        URL.revokeObjectURL(url)
      }
    }

    function useStorageError() {
      return React.useSyncExternalStore(subscribe, () => storageError, () => storageError)
    }

    // Rim Glass runtime, adapted from the rim-glass MCP glass_css output.
    // It builds one rounded-rectangle displacement map per element, with
    // three displaced copies for the subtle red/green/blue fringe.
    const RIM_GLASS_FALLBACK = Object.freeze({
      radius: 20,
      refraction: 30,
      bevel: 22,
      blur: 4,
      dispersion: 0.22,
      saturate: 1.28,
    })
    // ResizeObserver reports continuously while a column or window is dragged.
    // Throttle expensive displacement-map and backdrop-filter rebuilds instead
    // of running them every frame; preference commits refresh immediately.
    const RIM_GLASS_REFRESH_INTERVAL_MS = 120
    const RIM_GLASS_NEUTRAL = 128
    const RIM_GLASS_SERIAL_PREFIX = 'wg-rim-' + Math.random().toString(36).slice(2, 8) + '-'
    let rimGlassSerial = 0
    const rimGlassRecords = new WeakMap()

    function rimGlassRoundedRectSdf(x, y, width, height, radius) {
      const halfW = width / 2
      const halfH = height / 2
      const r = Math.max(0, Math.min(radius, halfW, halfH))
      const px = Math.abs(x - halfW) - (halfW - r)
      const py = Math.abs(y - halfH) - (halfH - r)
      const ox = Math.max(px, 0)
      const oy = Math.max(py, 0)
      return Math.hypot(ox, oy) + Math.min(Math.max(px, py), 0) - r
    }

    function rimGlassOutwardNormal(x, y, width, height, radius) {
      const dx = rimGlassRoundedRectSdf(x + 1, y, width, height, radius) - rimGlassRoundedRectSdf(x - 1, y, width, height, radius)
      const dy = rimGlassRoundedRectSdf(x, y + 1, width, height, radius) - rimGlassRoundedRectSdf(x, y - 1, width, height, radius)
      const length = Math.hypot(dx, dy) || 1
      return {nx: dx / length, ny: dy / length}
    }

    function rimGlassRimStrength(inset, bevel) {
      if (inset <= 0 || inset >= bevel || bevel <= 0) return 0
      const t = 1 - inset / bevel
      return t * t
    }

    function rimGlassDisplacementMap(width, height, radius, bevel) {
      const w = Math.max(1, Math.round(width))
      const h = Math.max(1, Math.round(height))
      const data = new Uint8ClampedArray(w * h * 4)
      const rim = Math.max(1, Math.min(bevel, Math.min(w, h) / 2))
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const inset = -rimGlassRoundedRectSdf(x + 0.5, y + 0.5, w, h, radius)
          const i = (y * w + x) * 4
          let red = RIM_GLASS_NEUTRAL
          let green = RIM_GLASS_NEUTRAL
          let blue = 0
          if (inset > 0 && inset < rim) {
            const n = rimGlassOutwardNormal(x + 0.5, y + 0.5, w, h, radius)
            const strength = rimGlassRimStrength(inset, rim)
            red = RIM_GLASS_NEUTRAL - n.nx * strength * 127
            green = RIM_GLASS_NEUTRAL - n.ny * strength * 127
            blue = Math.round(strength * 255)
          }
          data[i] = red
          data[i + 1] = green
          data[i + 2] = blue
          data[i + 3] = 255
        }
      }
      return {width: w, height: h, data}
    }

    function rimGlassMapToDataUrl(map) {
      const canvas = document.createElement('canvas')
      canvas.width = map.width
      canvas.height = map.height
      const context = canvas.getContext('2d')
      if (!context) return ''
      const image = context.createImageData(map.width, map.height)
      image.data.set(map.data)
      context.putImageData(image, 0, 0)
      return canvas.toDataURL('image/png')
    }

    function rimGlassSupportsSvgBackdrop() {
      const ua = navigator.userAgent || ''
      const chromium = /Chrome|Chromium|Edg|OPR/.test(ua) && !/Firefox/.test(ua)
      const safari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|OPR/.test(ua)
      if (safari) return false
      return chromium && typeof CSS !== 'undefined' && CSS.supports('backdrop-filter', 'blur(1px)')
    }

    function rimGlassEnsureHost() {
      let host = document.getElementById('whale-rim-glass-defs')
      if (host) return host
      host = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      host.setAttribute('id', 'whale-rim-glass-defs')
      host.setAttribute('aria-hidden', 'true')
      host.setAttribute('width', '0')
      host.setAttribute('height', '0')
      host.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none'
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
      host.appendChild(defs)
      document.body.appendChild(host)
      return host
    }

    function rimGlassReadNumber(el, name, fallback) {
      const raw = el.style.getPropertyValue(name) || getComputedStyle(el).getPropertyValue(name)
      const value = parseFloat(raw)
      return Number.isFinite(value) ? value : fallback
    }

    function rimGlassOpticsOf(el, fallback) {
      return {
        radius: rimGlassReadNumber(el, '--rim-glass-radius', fallback.radius),
        refraction: rimGlassReadNumber(el, '--rim-glass-refraction', fallback.refraction),
        bevel: rimGlassReadNumber(el, '--rim-glass-bevel', fallback.bevel),
        blur: rimGlassReadNumber(el, '--rim-glass-blur', fallback.blur),
        dispersion: rimGlassReadNumber(el, '--rim-glass-dispersion', fallback.dispersion),
        saturate: rimGlassReadNumber(el, '--rim-glass-saturate', fallback.saturate),
      }
    }

    function rimGlassBuildFilter(id) {
      const ns = 'http://www.w3.org/2000/svg'
      const filter = document.createElementNS(ns, 'filter')
      filter.setAttribute('id', id)
      filter.setAttribute('filterUnits', 'userSpaceOnUse')
      filter.setAttribute('primitiveUnits', 'userSpaceOnUse')
      filter.setAttribute('x', '0')
      filter.setAttribute('y', '0')
      filter.setAttribute('width', '100')
      filter.setAttribute('height', '100')
      filter.setAttribute('color-interpolation-filters', 'sRGB')

      const image = document.createElementNS(ns, 'feImage')
      image.setAttribute('result', 'map')
      image.setAttribute('preserveAspectRatio', 'none')
      image.setAttribute('width', '100%')
      image.setAttribute('height', '100%')

      const soft = document.createElementNS(ns, 'feGaussianBlur')
      soft.setAttribute('in', 'SourceGraphic')
      soft.setAttribute('stdDeviation', '0.45')
      soft.setAttribute('result', 'soft')

      const maps = [0, 1, 2].map((index) => {
        const node = document.createElementNS(ns, 'feDisplacementMap')
        node.setAttribute('in', 'soft')
        node.setAttribute('in2', 'map')
        node.setAttribute('xChannelSelector', 'R')
        node.setAttribute('yChannelSelector', 'G')
        node.setAttribute('result', 'shift' + index)
        return node
      })

      filter.appendChild(image)
      filter.appendChild(soft)
      maps.forEach((node) => { filter.appendChild(node) })

      const matrices = [
        ['shift0', '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', 'red'],
        ['shift1', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', 'green'],
        ['shift2', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', 'blue'],
      ]
      matrices.forEach((item) => {
        const matrix = document.createElementNS(ns, 'feColorMatrix')
        matrix.setAttribute('in', item[0])
        matrix.setAttribute('type', 'matrix')
        matrix.setAttribute('values', item[1])
        matrix.setAttribute('result', item[2])
        filter.appendChild(matrix)
      })

      const rg = document.createElementNS(ns, 'feComposite')
      rg.setAttribute('in', 'red')
      rg.setAttribute('in2', 'green')
      rg.setAttribute('operator', 'arithmetic')
      rg.setAttribute('k2', '1')
      rg.setAttribute('k3', '1')
      rg.setAttribute('result', 'rg')
      filter.appendChild(rg)

      const rgb = document.createElementNS(ns, 'feComposite')
      rgb.setAttribute('in', 'rg')
      rgb.setAttribute('in2', 'blue')
      rgb.setAttribute('operator', 'arithmetic')
      rgb.setAttribute('k2', '1')
      rgb.setAttribute('k3', '1')
      filter.appendChild(rgb)

      return {filter, image, maps}
    }

    function rimGlassRefresh(el, fallback) {
      const record = rimGlassRecords.get(el)
      if (!record) return
      const rect = el.getBoundingClientRect()
      const width = Math.round(rect.width)
      const height = Math.round(rect.height)
      if (width < 8 || height < 8) return
      const optics = rimGlassOpticsOf(el, fallback || RIM_GLASS_FALLBACK)
      const radius = Math.max(0, Math.min(optics.radius, width / 2, height / 2))
      const bevel = Math.max(6, Math.min(optics.bevel, Math.min(width, height) / 2))
      const pad = Math.ceil(Math.max(0, optics.refraction) * 1.35 + 8)
      record.filter.setAttribute('x', String(-pad))
      record.filter.setAttribute('y', String(-pad))
      record.filter.setAttribute('width', String(width + pad * 2))
      record.filter.setAttribute('height', String(height + pad * 2))
      record.image.setAttribute('x', '0')
      record.image.setAttribute('y', '0')
      record.image.setAttribute('width', String(width))
      record.image.setAttribute('height', String(height))
      const key = width + 'x' + height + 'x' + radius.toFixed(1) + 'x' + bevel.toFixed(1)
      if (record.key !== key) {
        record.image.setAttribute('href', rimGlassMapToDataUrl(rimGlassDisplacementMap(width, height, radius, bevel)))
        record.key = key
      }
      const base = Math.max(0, optics.refraction) * 2
      const spread = Math.max(0, optics.dispersion) * 0.18
      const scales = [base * (1 + spread), base, base * (1 - spread)]
      record.maps.forEach((node, index) => {
        node.setAttribute('scale', String(scales[index]))
      })
      const frost = 'blur(' + Math.max(optics.blur, 12) + 'px) saturate(' + optics.saturate + ')'
      const live = rimGlassSupportsSvgBackdrop()
        ? 'url(#' + record.id + ') blur(' + Math.max(0, optics.blur) + 'px) saturate(' + optics.saturate + ')'
        : frost
      el.style.setProperty('--rim-glass-filter', live)
      el.style.backdropFilter = live
      el.style.webkitBackdropFilter = live
    }

    function scheduleRimGlassRefresh(el, fallback) {
      const record = rimGlassRecords.get(el)
      if (!record) return
      if (record.refreshTimer !== null) return
      record.refreshTimer = setTimeout(() => {
        record.refreshTimer = null
        if (rimGlassRecords.get(el) === record && el.isConnected) rimGlassRefresh(el, fallback)
      }, RIM_GLASS_REFRESH_INTERVAL_MS)
    }

    function rimGlassAttach(el, fallback) {
      if (!el) return
      if (rimGlassRecords.get(el)) {
        rimGlassRefresh(el, fallback)
        return
      }
      const host = rimGlassEnsureHost()
      const defs = host.querySelector('defs')
      const id = RIM_GLASS_SERIAL_PREFIX + (++rimGlassSerial)
      const built = rimGlassBuildFilter(id)
      defs.appendChild(built.filter)
      const observer = new ResizeObserver(() => scheduleRimGlassRefresh(el, fallback))
      observer.observe(el)
      rimGlassRecords.set(el, {
        id,
        filter: built.filter,
        image: built.image,
        maps: built.maps,
        observer,
        key: '',
        refreshTimer: null,
      })
      el.classList.add('rim-glass-lens')
      rimGlassRefresh(el, fallback)
    }

    function rimGlassDetach(el) {
      const record = el ? rimGlassRecords.get(el) : undefined
      if (!record) return
      record.observer.disconnect()
      if (record.refreshTimer !== null) {
        clearTimeout(record.refreshTimer)
        record.refreshTimer = null
      }
      record.filter.remove()
      rimGlassRecords.delete(el)
      el.classList.remove('rim-glass-lens')
      el.style.removeProperty('--rim-glass-filter')
      el.style.removeProperty('backdrop-filter')
      el.style.removeProperty('-webkit-backdrop-filter')
    }

    function rimGlassMount(selector, fallback) {
      for (const el of document.querySelectorAll(selector)) rimGlassAttach(el, fallback)
    }

    function ConversationOceanFrame(props) {
      const skinOn = useSkinEnabled()
      const ocean = useOceanPrefs()
      const paneRef = React.useRef(null)

      React.useEffect(() => {
        if (!skinOn) return undefined
        const element = paneRef.current
        if (element === null) return undefined
        rimGlassAttach(element, RIM_GLASS_FALLBACK)
        return () => { rimGlassDetach(element) }
      }, [skinOn])

      React.useEffect(() => {
        if (!skinOn || paneRef.current === null) return
        rimGlassRefresh(paneRef.current, RIM_GLASS_FALLBACK)
      }, [skinOn, ocean.glassBlur, ocean.refraction, ocean.dispersion, ocean.bevel, ocean.mode])

      if (!skinOn) return props.children
      // The ocean photo/video itself now lives at the app-frame level so it can
      // show behind the sidebar too; this layer keeps only the refractive pane.
      return h('div', {
        className: 'whaleGlassOceanFrame',
        'data-whale-glass-ocean': '',
        'data-mode': ocean.mode,
        style: {
          '--rim-glass-radius': '28',
          '--rim-glass-refraction': String(ocean.refraction * 0.6),
          '--rim-glass-bevel': String(ocean.bevel),
          '--rim-glass-blur': String(ocean.glassBlur),
          '--rim-glass-dispersion': String(ocean.dispersion / 100),
          '--rim-glass-highlight': ocean.mode === 'light' ? '0.64' : '0.58',
          '--rim-glass-tint': ocean.mode === 'light' ? '0.34' : '0.22',
          '--rim-glass-saturate': '1.28',
          '--rim-glass-tint-rgb': ocean.mode === 'light' ? '255 255 255' : '215 230 255',
        },
      },
        h('div', {
          ref: paneRef,
          className: 'whaleGlassLiquidPane rim-glass',
          'aria-hidden': true,
        }),
        h('div', {className: 'whaleGlassOceanContent'}, props.children),
      )
    }

    function CheckIcon() {
      return h('svg', {width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': true},
        h('path', {
          d: 'M11.65 4.2 5.8 10.05 2.35 6.6',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }))
    }

    // Original LiquidWhale mark: a raised whale fluke drawn as one solid
    // vector silhouette. It inherits currentColor so the Settings rail can
    // tint it in either theme, and needs no raster asset.
    const WHALE_TAIL_PATH = 'M12 22.3C11.5 18.4 10.4 15.3 6.8 12.6 4.7 10.8 2.9 8.4 2 4.8 5.9 5.9 9.3 7.7 12 10.5 14.7 7.7 18.1 5.9 22 4.8 21.1 8.4 19.3 10.8 17.2 12.6 13.6 15.3 12.5 18.4 12 22.3Z'

    function LiquidWhaleTailIcon(props) {
      const requested = Number(props.size)
      const size = Number.isFinite(requested) && requested > 0 ? requested : 16
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'currentColor',
        'aria-hidden': true,
        focusable: 'false',
        className: 'whaleGlassTailMark',
        style: {display: 'block', flex: 'none'},
      },
        h('path', {d: WHALE_TAIL_PATH, transform: 'translate(0 -1.2)'}),
      )
    }

    const OCEAN_IMAGE_OPTIONS = [
      {id: 'tail', src: BG_TAIL_SRC, key: 'oceanTail'},
      {id: 'breach', src: BG_BREACH_SRC, key: 'oceanBreach'},
      {id: 'dolphins', src: BG_DOLPHINS_SRC, key: 'oceanDolphins'},
      {id: 'calves', src: BG_CALVES_SRC, key: 'oceanCalves'},
    ]

    function OceanRange(props) {
      const propValue = Number(props.value)
      const [draftValue, setDraftValue] = React.useState(propValue)
      const draftRef = React.useRef(propValue)
      const appliedRef = React.useRef(propValue)
      appliedRef.current = propValue
      React.useEffect(() => {
        const next = Number(props.value)
        if (draftRef.current === next) return
        draftRef.current = next
        setDraftValue(next)
      }, [props.value])
      const updateDraft = (raw) => {
        const next = Number(raw)
        draftRef.current = next
        setDraftValue(next)
      }
      const commit = () => {
        const next = draftRef.current
        if (next === appliedRef.current) return
        appliedRef.current = next
        props.onChange(next)
      }
      const shown = props.unit === '%'
        ? Math.round(draftValue) + '%'
        : (Math.round(draftValue * 10) / 10) + ' px'
      const min = Number(props.min)
      const max = Number(props.max)
      const value = draftValue
      const span = max - min
      const progress = span > 0 ? Math.min(100, Math.max(0, ((value - min) / span) * 100)) : 0
      return h('label', {className: 'whaleGlassRangeRow'},
        h('span', {className: 'whaleGlassRangeHead'},
          h('span', null, props.label),
          h('span', {className: 'whaleGlassRangeValue'}, shown),
        ),
        h('input', {
          type: 'range',
          className: 'whaleGlassRange',
          min: props.min,
          max: props.max,
          step: props.step,
          value: draftValue,
          style: {'--wg-range-progress': progress.toFixed(2) + '%'},
          'aria-label': props.label,
          onChange: (event) => updateDraft(event.target.value),
          onPointerUp: commit,
          onPointerCancel: commit,
          onLostPointerCapture: commit,
          onKeyUp: commit,
          onBlur: commit,
        }),
      )
    }

    function OceanThumb(props) {
      return h('button', {
        type: 'button',
        className: 'whaleGlassThumb',
        'aria-pressed': props.selected,
        title: props.label,
        onClick: props.onClick,
      },
        h('img', {className: 'whaleGlassThumbImage', src: props.src, alt: ''}),
        h('span', {className: 'whaleGlassThumbLabel'}, props.label),
      )
    }

    const inject = ['slots', 'locale', 'theme']

    function apply(ctx) {
      document.documentElement.setAttribute('data-wg-build', BUILD_TAG)
      const t = ctx.locale.bind(NS)
      ctx.effect(() => ctx.locale.register(NS, COPY), 'whale-glass: dictionaries')
      let disposePalette
      let appliedPaletteKey
      function syncPalette() {
        const wanted = skinEnabled ? oceanPrefs.mode : 'off'
        if (wanted === appliedPaletteKey) return
        if (disposePalette !== undefined) {
          const dispose = disposePalette
          disposePalette = undefined
          dispose()
        }
        if (skinEnabled) {
          const tokens = oceanPrefs.mode === 'light' ? SKIN_TOKENS_LIGHT : SKIN_TOKENS
          disposePalette = ctx.theme.overrideTokens('whale-glass-skin', tokens)
        }
        appliedPaletteKey = wanted
      }
      ctx.effect(() => {
        const unsubscribe = subscribe(syncPalette)
        syncPalette()
        return () => {
          unsubscribe()
          if (disposePalette !== undefined) {
            const dispose = disposePalette
            disposePalette = undefined
            dispose()
          }
        }
      }, 'whale-glass: deep-sea palette')
      ctx.effect(() => {
        window.addEventListener('storage', onChangeStorage)
        return () => { window.removeEventListener('storage', onChangeStorage) }
      }, 'whale-glass: cross-window preference sync')
      ctx.effect(() => {
        const onLanguageChange = () => { syncSystemLanguage() }
        window.addEventListener('languagechange', onLanguageChange)
        return () => { window.removeEventListener('languagechange', onLanguageChange) }
      }, 'whale-glass: system language follow')
      ctx.effect(() => {
        hydrateVideo()
        return () => {
          if (videoState.url !== '') URL.revokeObjectURL(videoState.url)
        }
      }, 'whale-glass: local video background')
      ctx.effect(() => {
        const stale = document.getElementById('whale-glass-workspace-styles')
        if (stale !== null) stale.remove()
        const style = document.createElement('style')
        style.id = 'whale-glass-workspace-styles'
        style.textContent = WORKSPACE_STYLES
        document.head.appendChild(style)

        const unsubscribePrefs = subscribe(syncWorkspaceGlass)
        const unsubscribeVideo = subscribeVideo(syncWorkspaceGlass)
        let motionQuery = null
        const onMotionChange = () => { syncWorkspaceGlass() }
        try {
          motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
          if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', onMotionChange)
          else if (typeof motionQuery.addListener === 'function') motionQuery.addListener(onMotionChange)
        } catch (error) {
          motionQuery = null
        }
        let frameRequest = null
        const mutationObserver = new MutationObserver(() => {
          if (!skinEnabled) return
          if (workspace.frame !== null && workspace.frame.isConnected) return
          if (frameRequest !== null) return
          frameRequest = requestAnimationFrame(() => {
            frameRequest = null
            syncWorkspaceGlass()
          })
        })
        mutationObserver.observe(document.documentElement, {childList: true, subtree: true})
        syncWorkspaceGlass()
        return () => {
          mutationObserver.disconnect()
          if (frameRequest !== null) cancelAnimationFrame(frameRequest)
          unsubscribePrefs()
          unsubscribeVideo()
          if (motionQuery !== null) {
            if (typeof motionQuery.removeEventListener === 'function') motionQuery.removeEventListener('change', onMotionChange)
            else if (typeof motionQuery.removeListener === 'function') motionQuery.removeListener(onMotionChange)
          }
          detachWorkspaceGlass()
          style.remove()
        }
      }, 'whale-glass: workspace transparency')
      ctx.effect(() => {
        const stale = document.getElementById('whale-glass-floating-styles')
        if (stale !== null) stale.remove()
        const style = document.createElement('style')
        style.id = 'whale-glass-floating-styles'
        style.textContent = FLOATING_STYLES
        document.head.appendChild(style)

        const unsubscribe = subscribe(syncFloatingGlass)
        let scheduled = null
        const schedule = () => {
          if (scheduled !== null) return
          scheduled = requestAnimationFrame(() => {
            scheduled = null
            syncFloatingGlass()
          })
        }
        const observer = new MutationObserver((mutations) => {
          for (const mutation of mutations) {
            if (mutation.type === 'attributes') {
              if (mutation.attributeName === 'data-phase' && nodeMayContainFloatingTarget(mutation.target)) {
                schedule()
              }
              continue
            }
            for (const node of mutation.addedNodes) {
              if (nodeMayContainFloatingTarget(node)) {
                schedule()
                break
              }
            }
            if (scheduled === null) {
              for (const node of mutation.removedNodes) {
                if (node.nodeType !== 1) continue
                for (const record of floatingGlass.values()) {
                  if (!record.el.isConnected) {
                    schedule()
                    break
                  }
                }
                if (scheduled !== null) break
              }
            }
          }
        })
        observer.observe(document.documentElement, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['data-phase'],
        })
        // Safety net: some portal mounts can escape the batched observer
        // callback (e.g. a modal created while the renderer is throttled).
        // Reconcile lightweight target presence a few times per second.
        const sweep = setInterval(() => { syncFloatingGlass(true) }, 350)
        syncFloatingGlass()
        return () => {
          clearInterval(sweep)
          observer.disconnect()
          if (scheduled !== null) cancelAnimationFrame(scheduled)
          unsubscribe()
          for (const [el, record] of floatingGlass) releaseFloatingGlass(el, record)
          floatingGlass.clear()
          style.remove()
        }
      }, 'whale-glass: floating glass')

      function SettingsPage() {
        const language = useSettingsLanguage()
        const t = (key) => {
          const table = COPY[language] || COPY.en
          if (table[key] !== undefined) return table[key]
          return COPY.en[key] !== undefined ? COPY.en[key] : key
        }
        const skinOn = useSkinEnabled()
        const saveFailed = useStorageError()
        const ocean = useOceanPrefs()
        const video = useVideoState()
        const [uploadFailed, setUploadFailed] = React.useState(false)
        const [urlDraft, setUrlDraft] = React.useState(ocean.imageUrl)
        const [urlError, setUrlError] = React.useState(false)
        const [videoBusy, setVideoBusy] = React.useState(false)
        const [videoError, setVideoError] = React.useState('')
        const pageRef = React.useRef(null)
        const headingId = React.useId()
        const leadId = React.useId()
        const oceanTitleId = React.useId()
        const workspaceTitleId = React.useId()
        const oceanModeLabelId = React.useId()
        const oceanUrlId = React.useId()
        const videoTitleId = React.useId()

        React.useEffect(() => {
          setUrlDraft(ocean.imageUrl)
          setUrlError(false)
        }, [ocean.imageUrl])

        React.useEffect(() => {
          if (!skinOn || pageRef.current === null) return undefined
          const nodes = pageRef.current.querySelectorAll('.rim-glass')
          for (const node of nodes) rimGlassAttach(node, RIM_GLASS_FALLBACK)
          return () => {
            for (const node of nodes) rimGlassDetach(node)
          }
        }, [skinOn, ocean.image, ocean.imageUrl, ocean.customImage])

        const applyImageUrl = () => {
          const value = urlDraft.trim()
          if (!isHttpImageUrl(value)) {
            setUrlError(true)
            return
          }
          setUrlError(false)
          setOceanPrefs({image: 'url', imageUrl: value})
        }
        const onVideoFile = (event) => {
          const input = event.currentTarget
          const file = input.files && input.files[0]
          if (!file) return
          const name = String(file.name || '')
          if (!(String(file.type || '').startsWith('video/') || /\.(mp4|m4v|webm|mov)$/i.test(name))) {
            setVideoError(t('videoWrongType'))
            input.value = ''
            return
          }
          setVideoError('')
          setVideoBusy(true)
          storeVideoFile(file).then(() => {
            setOceanPrefs({image: 'video'})
          }).catch((error) => {
            setVideoError(t('videoSaveFailed') + (error instanceof Error ? error.message : String(error)))
          }).finally(() => {
            setVideoBusy(false)
            input.value = ''
          })
        }
        const selectVideo = () => {
          if (video.url !== '') setOceanPrefs({image: 'video'})
        }
        const removeVideo = () => {
          setVideoError('')
          setVideoBusy(true)
          deleteStoredVideo().then(() => {
            if (ocean.image === 'video') setOceanPrefs({image: OCEAN_DEFAULTS.image})
          }).catch((error) => {
            setVideoError(t('videoDeleteFailed') + (error instanceof Error ? error.message : String(error)))
          }).finally(() => {
            setVideoBusy(false)
          })
        }
        const onOceanFile = (event) => {
          const input = event.currentTarget
          const file = input.files && input.files[0]
          if (!file) return
          readOceanImageFile(file).then((dataUrl) => {
            setOceanPrefs({image: 'custom', customImage: dataUrl})
            setUploadFailed(false)
          }).catch(() => {
            setUploadFailed(true)
          }).finally(() => {
            input.value = ''
          })
        }
        return h(React.Fragment, null,
          h('style', null, STYLES),
          h('style', null, RIM_GLASS_CSS),
          h('section', {
            ref: pageRef,
            className: 'whaleGlassPage',
            'aria-labelledby': headingId,
            'aria-describedby': leadId,
          },
            h('header', {className: 'whaleGlassHead'},
              h('div', {className: 'whaleGlassHeadRow'},
                h('h2', {id: headingId, className: 'whaleGlassTitle'}, t('title')),
                h('div', {
                  className: 'whaleGlassLanguage',
                  role: 'group',
                  'aria-label': t('languageLabel'),
                },
                  h('button', {
                    type: 'button',
                    className: 'whaleGlassLanguageButton',
                    'aria-pressed': language === 'zh',
                    onClick: () => setSettingsLanguage('zh'),
                  }, t('languageZh')),
                  h('button', {
                    type: 'button',
                    className: 'whaleGlassLanguageButton',
                    'aria-pressed': language === 'en',
                    onClick: () => setSettingsLanguage('en'),
                  }, t('languageEn')),
                ),
              ),
              h('p', {id: leadId, className: 'whaleGlassLead'}, t('lead')),
            ),
            h('div', {className: 'whaleGlassSkinRow'},
              h('div', {className: 'whaleGlassSkinCopy'},
                h('p', {className: 'whaleGlassSkinTitle'}, t('skinTitle')),
                h('p', {className: 'whaleGlassSkinCaption'}, t('skinCaption')),
              ),
              h('button', {
                type: 'button',
                role: 'switch',
                'aria-checked': skinOn,
                'aria-label': t('skinTitle'),
                className: 'whaleGlassSwitch' + (skinOn ? ' whaleGlassSwitch--on' : ''),
                onClick: () => setSkinEnabled(!skinOn),
              },
                h('span', {className: 'whaleGlassSwitchLabel'}, t(skinOn ? 'skinOn' : 'skinOff')),
                h('span', {className: 'whaleGlassSwitchTrack', 'aria-hidden': true},
                  h('span', {className: 'whaleGlassSwitchThumb'}),
                ),
              ),
            ),
            h('section', {
              className: 'whaleGlassSubSection',
              'aria-labelledby': oceanTitleId,
            },
              h('div', {className: 'whaleGlassSubHead'},
                h('h3', {id: oceanTitleId, className: 'whaleGlassSubTitle'}, t('oceanTitle')),
                h('p', {className: 'whaleGlassSubCaption'}, t('oceanCaption')),
              ),
              h('div', {className: 'whaleGlassOceanPanel'},
                h('div', {className: 'whaleGlassImageRow'},
                  h('span', {className: 'whaleGlassLabel'}, t('oceanImage')),
                  h('div', {
                    className: 'whaleGlassImageGroup',
                    role: 'group',
                    'aria-label': t('oceanImage'),
                  },
                    OCEAN_IMAGE_OPTIONS.map((option) => h(OceanThumb, {
                      key: option.id,
                      src: option.src,
                      label: t(option.key),
                      selected: ocean.image === option.id,
                      onClick: () => setOceanPrefs({image: option.id}),
                    })),
                    ocean.customImage !== '' && h(OceanThumb, {
                      key: 'custom',
                      src: ocean.customImage,
                      label: t('oceanCustom'),
                      selected: ocean.image === 'custom',
                      onClick: () => setOceanPrefs({image: 'custom'}),
                    }),
                  ),
                  h('label', {className: 'whaleGlassUpload'},
                    t('oceanUpload'),
                    h('input', {
                      type: 'file',
                      accept: 'image/png,image/jpeg,image/webp',
                      className: 'whaleGlassUploadInput',
                      onChange: onOceanFile,
                    }),
                  ),
                ),
                h('div', {className: 'whaleGlassUrlRow'},
                  h('label', {htmlFor: oceanUrlId, className: 'whaleGlassLabel'}, t('oceanUrlLabel')),
                  h('input', {
                    id: oceanUrlId,
                    type: 'url',
                    inputMode: 'url',
                    className: 'whaleGlassUrlInput',
                    placeholder: t('oceanUrlPlaceholder'),
                    value: urlDraft,
                    onChange: (event) => {
                      setUrlDraft(event.target.value)
                      if (urlError) setUrlError(false)
                    },
                    onKeyDown: (event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        applyImageUrl()
                      }
                    },
                  }),
                  h('button', {
                    type: 'button',
                    className: 'whaleGlassUrlApply',
                    'aria-pressed': ocean.image === 'url',
                    onClick: applyImageUrl,
                  }, t('oceanUrlApply')),
                ),
                urlError && h('p', {className: 'whaleGlassUploadError', role: 'alert'}, t('oceanUrlInvalid')),
                uploadFailed && h('p', {className: 'whaleGlassUploadError', role: 'alert'}, t('oceanUploadError')),
                h('div', {
                  className: 'whaleGlassVideoBlock',
                  role: 'group',
                  'aria-labelledby': videoTitleId,
                },
                  h('span', {id: videoTitleId, className: 'whaleGlassLabel'}, t('videoTitle')),
                  h('div', {className: 'whaleGlassUrlRow'},
                    h('label', {className: 'whaleGlassUpload'},
                      videoBusy ? t('videoSaving') : t('videoPick'),
                      h('input', {
                        type: 'file',
                        accept: 'video/mp4,video/webm,video/quicktime,video/x-m4v,video/*',
                        className: 'whaleGlassUploadInput',
                        disabled: videoBusy,
                        onChange: onVideoFile,
                      }),
                    ),
                    video.url !== '' && h('button', {
                      type: 'button',
                      className: 'whaleGlassUrlApply',
                      'aria-pressed': ocean.image === 'video',
                      disabled: videoBusy,
                      onClick: selectVideo,
                    }, t('videoUse')),
                    video.url !== '' && h('button', {
                      type: 'button',
                      className: 'whaleGlassUrlApply',
                      disabled: videoBusy,
                      onClick: removeVideo,
                    }, t('videoRemove')),
                  ),
                  h('p', {className: 'whaleGlassVideoHint'},
                    video.url !== ''
                      ? t('videoHint') + ' ' + video.name + ' · ' + formatVideoBytes(video.size)
                      : t('videoEmpty') + ' ' + t('videoHint')),
                  videoError && h('p', {className: 'whaleGlassVideoError', role: 'alert'}, videoError),
                ),
                h('div', {className: 'whaleGlassRangeGrid'},
                  h(OceanRange, {label: t('opacity'), value: ocean.opacity, min: 0, max: 100, step: 1, unit: '%', onChange: (value) => setOceanPrefs({opacity: value})}),
                  h(OceanRange, {label: t('blur'), value: ocean.blur, min: 0, max: 24, step: 0.5, unit: 'px', onChange: (value) => setOceanPrefs({blur: value})}),
                  h(OceanRange, {label: t('glassBlur'), value: ocean.glassBlur, min: 0, max: 24, step: 0.1, unit: 'px', onChange: (value) => setOceanPrefs({glassBlur: value})}),
                  h(OceanRange, {label: t('refraction'), value: ocean.refraction, min: 0, max: 100, step: 1, unit: '%', onChange: (value) => setOceanPrefs({refraction: value})}),
                  h(OceanRange, {label: t('dispersion'), value: ocean.dispersion, min: 0, max: 100, step: 1, unit: '%', onChange: (value) => setOceanPrefs({dispersion: value})}),
                  h(OceanRange, {label: t('bevel'), value: ocean.bevel, min: 6, max: 60, step: 1, unit: 'px', onChange: (value) => setOceanPrefs({bevel: value})}),
                  h(OceanRange, {label: t('zoom'), value: ocean.zoom, min: 70, max: 160, step: 1, unit: '%', onChange: (value) => setOceanPrefs({zoom: value})}),
                ),
                h('div', {className: 'whaleGlassModeRow'},
                  h('span', {id: oceanModeLabelId, className: 'whaleGlassLabel'}, t('modeLabel')),
                  h('div', {
                    className: 'whaleGlassModes',
                    role: 'group',
                    'aria-labelledby': oceanModeLabelId,
                  },
                    h('button', {
                      type: 'button',
                      className: 'whaleGlassModeButton',
                      'aria-pressed': ocean.mode === 'dark',
                      onClick: () => setOceanPrefs({mode: 'dark'}),
                    }, t('modeDark')),
                    h('button', {
                      type: 'button',
                      className: 'whaleGlassModeButton',
                      'aria-pressed': ocean.mode === 'light',
                      onClick: () => setOceanPrefs({mode: 'light'}),
                    }, t('modeLight')),
                  ),
                ),
                h('button', {
                  type: 'button',
                  className: 'whaleGlassReset',
                  onClick: resetOceanPrefs,
                }, t('resetDefaults')),
              ),
            ),
            h('section', {
              className: 'whaleGlassSubSection',
              'aria-labelledby': workspaceTitleId,
            },
              h('div', {className: 'whaleGlassSubHead'},
                h('h3', {id: workspaceTitleId, className: 'whaleGlassSubTitle'}, t('workspaceTitle')),
                h('p', {className: 'whaleGlassSubCaption'}, t('workspaceCaption')),
              ),
              h('div', {className: 'whaleGlassOceanPanel'},
                h('div', {className: 'whaleGlassRangeGrid'},
                  h(OceanRange, {label: t('sidebarTransparency'), value: ocean.sidebarTransparency, min: 0, max: 100, step: 1, unit: '%', onChange: (value) => setOceanPrefs({sidebarTransparency: value})}),
                  h(OceanRange, {label: t('mainTransparency'), value: ocean.mainTransparency, min: 0, max: 100, step: 1, unit: '%', onChange: (value) => setOceanPrefs({mainTransparency: value})}),
                ),
              ),
            ),
            h('p', {className: 'whaleGlassFoot'},
              h(CheckIcon),
              h('span', null, t(saveFailed ? 'footnoteSessionOnly' : 'footnote')),
            ),
          ),
        )
      }

      // The hero frame is an HOC layer around the Conversation scroll body in
      // every phase. It keeps the refractive Rim Glass pane above the shared
      // window backdrop without covering transcript or composer.
      ctx.slots.inject('conversation.hero.frame', () =>
        ctx.slots.register({
          name: 'conversation.hero.frame',
          id: 'whale-glass-ocean',
          order: 10,
        }, ConversationOceanFrame))

      ctx.slots.inject('settings.section', () =>
        ctx.slots.register({
          name: 'settings.section',
          id: 'liquidwhale',
          order: 30,
          label: () => t('nav'),
          locale: NS,
        }, SettingsPage))
      ctx.slots.inject('settings.section.icon', () =>
        ctx.slots.register({
          name: 'settings.section.icon',
          id: 'liquidwhale',
          order: 30,
          label: () => t('nav'),
        }, LiquidWhaleTailIcon))

    }

    return {inject, apply}
  },
})
