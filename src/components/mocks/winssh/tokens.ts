// WinSSH Pro 界面复刻的色彩与尺寸令牌。
// 结构色取自 gpui-kit 组件库的 shadcn neutral 暗色主题
// （refs/gpui-kit/crates/component/src/theme/default-theme.json）；
// 品牌语义色取自 src/ui/theme/palette.rs；终端出厂档取自 src/ui/theme/ansi.rs（VS Code Dark+）。
// 半透明表面已按底色 #0a0a0a 预混合成实色，避免叠加层数不同导致色差。

/** 结构色（shadcn neutral dark） */
export const C = {
  bg: '#0a0a0a', // background / sidebar / recessed / table
  fg: '#fafafa', // foreground
  fgSidebar: '#f5f5f5', // sidebar.foreground
  border: '#262626', // border / sidebar.border
  muted: '#a3a3a3', // muted.foreground
  chrome: '#171717', // title_bar / tab_bar / status_bar
  tabFg: '#d4d4d4', // tab.foreground
  inputBorder: '#2f2f2f',
  danger: '#f87171', // red-400
  warning: '#facc15', // yellow-400
  success: '#4ade80', // green-400
  ring: '#737373', // neutral-500，卡片悬停描边
  // 预混合表面：sidebar_accent(#262626) 叠在 bg(#0a0a0a) 上
  surface: '#151515', // @0.4，内容表面 / 悬停
  surfaceStrong: '#1b1b1b', // @0.6，选中表面
  hostHover: '#171717', // @0.45
  hostSelected: '#1d1d1d', // @0.68
  idle: '#757575', // muted_foreground @0.7，安静前景
  selectedRow: '#0a2038' // blue @0.25，文件选中行
} as const

/** 品牌语义色（src/ui/theme/palette.rs） */
export const P = {
  teal: '#43c1a0', // 当前所在
  blue: '#0c64c0', // 位置与主操作
  coral: '#c27e65', // 分组与即时动作
  sky: '#4c8dc0', // 配置与编辑
  magenta: '#e42b87', // 活着的会话
  green: '#29c231', // 网络可达
  amber: '#d9a03c' // 暂停与等待
} as const

/** 监控图表色（src/ui/panels/monitor.rs，VS Code 暗色族） */
export const CHART = {
  blue: '#569CD6',
  teal: '#4EC9B0',
  purple: '#C586C0',
  orange: '#CE9178',
  yellow: '#DCDCAA',
  lightBlue: '#9CDCFE',
  green: '#B5CEA8',
  brown: '#D7BA7D'
} as const

/** 每核环形图配色轮盘（monitor.rs CORE_COLORS） */
export const CORE_COLORS = [
  CHART.blue,
  CHART.teal,
  CHART.purple,
  CHART.orange,
  CHART.yellow,
  CHART.lightBlue,
  CHART.green,
  CHART.brown
] as const

/** 终端出厂档（跟随界面主题，VS Code Dark+） */
export const TERM_DEFAULT = {
  background: C.bg,
  foreground: '#d4d4d4',
  cursor: C.fg,
  ansi: [
    '#000000', '#cd3131', '#0dbc79', '#e5e510', '#2472c8', '#bc3fbc', '#11a8cd', '#e5e5e5',
    '#666666', '#f14c4c', '#23d18b', '#f5f543', '#3b8eea', '#d670d6', '#29b8db', '#ffffff'
  ]
} as const

/** 主题圆角（gpui-kit theme.radius = 6px） */
export const RADIUS = 6

/** 界面字体：应用按平台用苹方 / 微软雅黑，这里用同族系统栈，不用官网的 Space Grotesk */
export const UI_FONT =
  "'PingFang SC', 'HarmonyOS Sans SC', 'Microsoft YaHei UI', 'Microsoft YaHei', 'Noto Sans CJK SC', ui-sans-serif, system-ui, sans-serif"
/** 等宽字体：应用用系统等宽（Menlo / Consolas），终端与地址、读数共用 */
export const MONO_FONT =
  "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace"

/** 把十六进制色压成半透明（用于底色叠层） */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `rgba(${r}, ${g}, ${b}, ${a})`
}
