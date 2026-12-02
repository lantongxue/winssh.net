// 窗口外壳：标题栏、左右活动栏。尺寸与配色按应用源码复刻
// （TitleBar 34px、活动栏 48px、药丸 36×36、指示条 3×24，见 bars/activity_bar.rs）。
import {
  Activity,
  CodeXml,
  History,
  Network,
  Route,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Sparkles,
  Terminal,
  type LucideIcon
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { tr } from './copy'
import { C, MONO_FONT, P, UI_FONT, alpha } from './tokens'

/** 应用瘦身 Logo（assets/logo-slim.svg）：左眼终端提示符、右眼光标药丸、微笑弧线 */
export function LogoSlim({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" fill="none" aria-hidden>
      <defs>
        <linearGradient id="wslNeon" x1="100" y1="130" x2="245" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="wslCeramic" x1="200" y1="140" x2="380" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>
      <path d="M 122 148 L 226 212 L 122 276" stroke="url(#wslNeon)" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="368" cy="212" rx="28" ry="58" fill="url(#wslCeramic)" />
      <path d="M 96 322 C 168 396 324 396 432 274 C 330 376 186 376 96 322 Z" fill="url(#wslCeramic)" />
    </svg>
  )
}

/** Docker 鲸鱼标（assets/icons/docker.svg），随 currentColor 着色 */
export function DockerIcon({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" fill="currentColor" className={className} aria-hidden>
      <path d="M205.653333 737.066667c-29.184 0-55.637333-23.893333-55.637333-52.906667s23.893333-53.034667 55.68-53.034667c31.914667 0 55.893333 23.893333 55.893333 52.992s-26.538667 52.906667-55.68 52.906667z m683.178667-288.554667c-5.76-42.325333-32-76.8-66.56-103.253333l-13.44-10.666667-10.837333 13.226667c-21.077333 23.893333-29.44 66.261333-26.88 97.92 2.56 23.978667 10.24 47.786667 23.637333 66.304-10.837333 5.546667-24.234667 10.666667-34.56 16.085333a225.706667 225.706667 0 0 1-71.68 10.666667H4.138667l-2.56 15.786666a297.813333 297.813333 0 0 0 23.978666 151.04l10.410667 18.56v2.56c64 105.941333 177.92 153.6 301.994667 153.6 238.677333 0 434.432-103.253333 527.232-325.674666 60.8 2.645333 122.197333-13.226667 151.04-71.509334l7.68-13.226666-12.8-7.978667c-34.56-21.077333-81.92-23.893333-121.6-13.226667l-0.768 0.085334z m-341.674667-42.325333h-103.594666v103.253333h103.68V406.101333l-0.085334 0.128z m0-129.834667h-103.594666v103.253333h103.68V276.48l-0.085334-0.128z m0-132.437333h-103.594666v103.253333h103.68v-103.253333h-0.085334z m126.72 262.272H570.88v103.253333h103.253333V406.101333l-0.298666 0.128z m-383.914666 0H187.008v103.253333h103.338667V406.101333l-0.426667 0.128z m129.28 0h-102.4v103.253333H419.84V406.101333l-0.64 0.128z m-257.28 0H59.733333v103.253333h103.594667V406.101333l-1.28 0.128z m257.28-129.834667h-102.4v103.253333H419.84V276.48l-0.64-0.128z m-129.92 0H187.178667v103.253333H290.133333V276.48l-0.682666-0.128z" />
    </svg>
  )
}

/** 快捷键提示（Kbd：muted 底、3px 圆角） */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex shrink-0 items-center rounded-[3px] px-1 font-medium"
      style={{ background: C.surfaceStrong, color: C.muted, fontFamily: MONO_FONT, fontSize: 10, lineHeight: '16px' }}
    >
      {children}
    </span>
  )
}

/** 标题栏：左端应用名，正中命令中心 + 本地 Shell，右端补窗口按钮留白 */
export function TitleBar({ lang, title }: { lang: Language; title?: string }) {
  return (
    <div
      className="flex shrink-0 items-center gap-2 px-3"
      style={{ height: 34, background: C.chrome, borderBottom: `1px solid ${C.border}`, fontFamily: UI_FONT }}
    >
      <div className="flex flex-1 items-center gap-2 min-w-0">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-[11px] rounded-full" style={{ background: '#ff5f57' }} />
          <span className="size-[11px] rounded-full" style={{ background: '#febc2e' }} />
          <span className="size-[11px] rounded-full" style={{ background: '#28c840' }} />
        </div>
        <LogoSlim size={18} />
        <span className="truncate text-[13px] font-semibold" style={{ color: C.fg }}>
          {title ?? 'WinSSH Pro'}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div
          className="flex items-center justify-between gap-2 rounded-md px-2"
          style={{ width: 240, height: 26, background: C.bg, border: `1px solid ${C.border}` }}
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <Search size={14} style={{ color: C.idle }} />
            <span className="truncate text-[11px]" style={{ color: C.idle }}>
              {tr(lang, 'command_center.search')}
            </span>
          </span>
          <Kbd>⌘K</Kbd>
        </div>
        <span className="flex items-center gap-1.5 rounded-md px-2 text-[12px]" style={{ height: 26, color: C.fgSidebar }}>
          <Terminal size={14} />
          {tr(lang, 'workspace.local_shell')}
        </span>
      </div>
      <div className="flex-1" style={{ minWidth: 80 }} />
    </div>
  )
}

/** 活动栏药丸：36×36 圆角方块 + 18px 图标，选中左缘 3×24 蓝指示条 */
function RailPill({
  icon: Icon,
  selected,
  rightEdge = false,
  custom
}: {
  icon?: LucideIcon
  selected?: boolean
  rightEdge?: boolean
  custom?: ReactNode
}) {
  return (
    <div className="relative flex w-full items-center justify-center" style={{ height: 36 }}>
      {selected && (
        <span
          className="absolute top-[6px]"
          style={{
            [rightEdge ? 'right' : 'left']: 0,
            width: 3,
            height: 24,
            background: P.blue,
            borderRadius: rightEdge ? '2px 0 0 2px' : '0 2px 2px 0'
          }}
        />
      )}
      <span
        className="flex items-center justify-center rounded-lg"
        style={{
          width: 36,
          height: 36,
          background: selected ? C.surfaceStrong : 'transparent',
          color: selected ? P.teal : C.idle
        }}
      >
        {custom ?? (Icon ? <Icon size={18} strokeWidth={1.75} /> : null)}
      </span>
    </div>
  )
}

const LEFT_VIEWS: { key: string; icon: LucideIcon }[] = [
  { key: 'sidebar.hosts', icon: Server },
  { key: 'sidebar.snippets', icon: CodeXml },
  { key: 'sidebar.clash', icon: Route },
  { key: 'sidebar.keys', icon: ShieldCheck }
]

/** 左活动栏：48px 宽，导航在上、设置沉底，中间分隔线 */
export function ActivityBar({ active = 0 }: { active?: number }) {
  return (
    <div
      className="flex shrink-0 flex-col py-2"
      style={{ width: 48, background: C.bg, borderRight: `1px solid ${C.border}` }}
    >
      <div className="flex flex-col" style={{ gap: 6 }}>
        {LEFT_VIEWS.map((view, i) => (
          <RailPill key={view.key} icon={view.icon} selected={i === active} />
        ))}
      </div>
      <div className="flex-1" />
      <div style={{ height: 1, background: C.border }} />
      <div className="pt-2">
        <RailPill icon={Settings} />
      </div>
    </div>
  )
}

const RIGHT_TOOLS: { key: string; icon?: LucideIcon; docker?: boolean }[] = [
  { key: 'monitor', icon: Activity },
  { key: 'docker', docker: true },
  { key: 'forwards', icon: Network },
  { key: 'history', icon: History },
  { key: 'assistant', icon: Sparkles }
]

/** 右活动栏：左栏的镜像，指示条贴右缘 */
export function SessionActivityBar({ active = 0 }: { active?: number }) {
  return (
    <div
      className="flex shrink-0 flex-col py-2"
      style={{ width: 48, background: C.bg, borderLeft: `1px solid ${C.border}` }}
    >
      <div className="flex flex-col" style={{ gap: 6 }}>
        {RIGHT_TOOLS.map((tool, i) => (
          <RailPill
            key={tool.key}
            icon={tool.icon}
            selected={i === active}
            rightEdge
            custom={tool.docker ? <DockerIcon size={18} /> : undefined}
          />
        ))}
      </div>
    </div>
  )
}

/** 面板标题行里的小图标按钮（ghost） */
export function IconBtn({
  children,
  size = 12,
  color = C.idle,
  box = 20
}: {
  children: ReactNode
  size?: number
  color?: string
  box?: number
}) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded"
      style={{ width: box, height: box, color, fontSize: size }}
    >
      {children}
    </span>
  )
}

/** 状态点 */
export function Dot({ color, size = 6 }: { color: string; size?: number }) {
  return <span className="shrink-0 rounded-full" style={{ width: size, height: size, background: color }} />
}

export { alpha }
