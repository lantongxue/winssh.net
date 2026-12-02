// 会话组章节：SSH 会话组与命令广播（按 winssh-pro/design/sketches/session_group.html 复刻）。
// 默认态：「生产 Web 集群」会话组标签，命令广播开启（琥珀态），2×2 四窗格同步敲键。
// 配色对齐该视觉稿的冷调 neutral（与 Agent 面板同源），语义色取自 palette.rs。
import {
  Check,
  ChevronDown,
  Columns2,
  FolderSync,
  Layers,
  LayoutGrid,
  Maximize2,
  MoreHorizontal,
  Plus,
  Radio,
  Rows2,
  Search,
  SquareArrowOutUpRight,
  SquareTerminal,
  X,
  type LucideIcon
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { MONO_FONT, P, UI_FONT, alpha } from './tokens'

const V = {
  win: '#0e0e10',
  chrome: '#0a0a0c',
  recessed: '#0a0a0c',
  termBg: '#0b0b0d',
  surface: '#151518',
  hover: '#1a1a1f',
  selected: '#1e2028',
  border: '#232328',
  borderStrong: '#31313a',
  subtle: '#1b1b20',
  fg: '#f4f4f5',
  soft: '#d4d4d8',
  idle: '#8e8e96',
  faint: '#62626b'
} as const

const PATH = '#7aa2f7' // 终端路径色（视觉稿 t-path）
const TERM_FG = '#c8ccd4'
const HAIRLINE = 'rgba(255,255,255,0.065)'
const SW = 1.8
const mono: CSSProperties = { fontFamily: MONO_FONT }

function Icon({ icon: I, size, color, strokeWidth }: { icon: LucideIcon; size: number; color?: string; strokeWidth?: number }) {
  return <I size={size} strokeWidth={strokeWidth ?? SW} style={color ? { color } : undefined} />
}

/** 组内四个主机窗格（生产 Web 集群，广播开启，焦点 web-prod-01） */
const PANES = [
  { id: 'web-prod-01', ip: '10.0.1.11', cwd: '/etc/nginx', focused: true },
  { id: 'web-prod-02', ip: '10.0.1.12', cwd: '/etc/nginx', focused: false },
  { id: 'web-prod-03', ip: '10.0.1.13', cwd: '/var/log/nginx', focused: false },
  { id: 'web-prod-04', ip: '10.0.1.14', cwd: '/etc/nginx', focused: false }
]

/** 终端提示符：user@host:path$ */
function Prompt({ host, cwd }: { host: string; cwd: string }) {
  return (
    <>
      <span style={{ color: P.teal }}>root@{host}</span>
      <span style={{ color: V.faint }}>:</span>
      <span style={{ color: PATH }}>{cwd}</span>
      <span style={{ color: V.faint }}>$ </span>
    </>
  )
}

function Pane({ pane, chip }: { pane: (typeof PANES)[number]; chip: string }) {
  const { id, ip, cwd, focused } = pane
  return (
    <div
      className="flex min-h-0 min-w-0 flex-col overflow-hidden"
      style={{
        background: V.termBg,
        borderRadius: 4,
        border: `1px solid ${focused ? P.amber : alpha(P.amber, 0.46)}`,
        boxShadow: focused ? `inset 0 1px 0 0 ${alpha(P.amber, 0.65)}` : undefined
      }}
    >
      {/* 24px 紧凑身份顶条 */}
      <div
        className="flex shrink-0 items-center justify-between"
        style={{
          height: 24,
          padding: '0 5px 0 8px',
          gap: 6,
          background: focused ? alpha(P.amber, 0.13) : alpha(P.amber, 0.065),
          borderBottom: `1px solid ${alpha(P.amber, focused ? 0.34 : 0.22)}`
        }}
      >
        <div className="flex min-w-0 flex-1 items-center" style={{ gap: 6 }}>
          <span className="shrink-0 rounded-full" style={{ width: 6, height: 6, background: P.green }} />
          <span className="truncate" style={{ fontSize: 11, fontWeight: 600, color: V.fg }}>{id}</span>
          <span className="truncate" style={{ ...mono, fontSize: 10, color: V.faint }}>root@{ip}</span>
        </div>
        <div className="flex shrink-0 items-center" style={{ gap: 2 }}>
          <span
            className="inline-flex items-center"
            style={{
              height: 17,
              padding: '0 5px',
              borderRadius: 4,
              gap: 3,
              marginRight: 2,
              fontSize: 9.5,
              fontWeight: 500,
              color: P.amber,
              background: alpha(P.amber, 0.14),
              border: `1px solid ${alpha(P.amber, 0.42)}`
            }}
          >
            <Icon icon={Radio} size={9.5} />
            {chip}
          </span>
          <span className="flex items-center justify-center" style={{ width: 18, height: 18, color: V.faint }}><Icon icon={Maximize2} size={11} /></span>
          <span className="flex items-center justify-center" style={{ width: 18, height: 18, color: V.faint }}><Icon icon={SquareArrowOutUpRight} size={11} /></span>
          <span className="flex items-center justify-center" style={{ width: 18, height: 18, color: V.faint }}><Icon icon={X} size={11} /></span>
        </div>
      </div>

      {/* 终端输出区 */}
      <div className="min-h-0 flex-1 overflow-hidden" style={{ ...mono, padding: '8px 10px', fontSize: 11.5, lineHeight: 1.56, color: TERM_FG }}>
        <div style={{ color: V.faint }}>Last login: Wed Dec 2 22:18:04 2026 from 10.0.0.1</div>
        <div>
          <Prompt host={id} cwd={cwd} />
          <span style={{ color: V.fg }}>hostname -I &amp;&amp; nginx -v 2&gt;&amp;1</span>
        </div>
        <div>{ip}</div>
        <div>nginx version: nginx/1.26.2 (Ubuntu)</div>
        {/* 广播敲键：同一命令实时同步到组内每个窗格（琥珀回显） */}
        <div>
          <Prompt host={id} cwd={cwd} />
          <span style={{ color: P.amber }}>systemctl reload nginx</span>
          <span
            className={focused ? 'animate-blink' : undefined}
            style={{
              display: 'inline-block',
              width: 6.5,
              height: 13,
              verticalAlign: -2,
              marginLeft: 1,
              background: P.amber,
              opacity: focused ? 1 : 0.72
            }}
          />
        </div>
      </div>
    </div>
  )
}

function BarBtn({ icon, label, active }: { icon: LucideIcon; label?: string; active?: boolean }) {
  return (
    <span
      className="inline-flex items-center"
      style={{
        height: 22,
        padding: label ? '0 7px' : 0,
        width: label ? undefined : 22,
        justifyContent: 'center',
        borderRadius: 5,
        gap: 4,
        fontSize: 11,
        color: active ? V.fg : V.idle,
        background: active ? V.selected : 'transparent',
        border: `1px solid ${active ? V.borderStrong : 'transparent'}`
      }}
    >
      <Icon icon={icon} size={label ? 11.5 : 12} />
      {label}
    </span>
  )
}

export function SessionGroupPanel({ lang }: { lang: Language }) {
  const zh = lang === 'zh'
  const S = zh
    ? {
        search: '搜索主机、命令或会话…',
        local: '本地终端',
        newGroup: '新建会话组',
        groupName: '生产 Web 集群',
        online: '4/4 在线',
        focus: '焦点',
        bcast: '命令广播中',
        add: '添加',
        chip: '广播',
        bcastStatus: '广播中 · 4/4 台'
      }
    : {
        search: 'Search hosts, commands, sessions…',
        local: 'Local shell',
        newGroup: 'New group',
        groupName: 'Prod web cluster',
        online: '4/4 online',
        focus: 'Focus',
        bcast: 'Broadcasting',
        add: 'Add',
        chip: 'Live',
        bcastStatus: 'Broadcasting · 4/4'
      }

  return (
    <div className="flex h-full w-full flex-col" style={{ background: V.win, fontFamily: UI_FONT, color: V.soft }}>
      {/* 标题栏 */}
      <div className="flex shrink-0 items-center" style={{ height: 34, padding: '0 12px', gap: 12, background: V.chrome, borderBottom: `1px solid ${V.border}` }}>
        <div className="flex shrink-0" style={{ gap: 6 }} aria-hidden>
          <span className="rounded-full" style={{ width: 11, height: 11, background: '#ff5f57' }} />
          <span className="rounded-full" style={{ width: 11, height: 11, background: '#febc2e' }} />
          <span className="rounded-full" style={{ width: 11, height: 11, background: '#28c840' }} />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-between" style={{ height: 26, maxWidth: 320, margin: '0 auto', padding: '0 8px', borderRadius: 6, background: V.win, border: `1px solid ${V.border}` }}>
          <span className="flex min-w-0 items-center" style={{ gap: 6 }}>
            <Icon icon={Search} size={12} color={V.idle} />
            <span className="truncate" style={{ fontSize: 11, color: V.idle }}>{S.search}</span>
          </span>
          <span style={{ ...mono, fontSize: 10, color: V.faint }}>⌘K</span>
        </div>
        <span className="flex shrink-0 items-center" style={{ height: 26, padding: '0 8px', gap: 6, borderRadius: 6, fontSize: 12, color: V.soft }}>
          <Icon icon={SquareTerminal} size={12} />
          {S.local}
          <Icon icon={ChevronDown} size={10} />
        </span>
      </div>

      {/* Dock 标签栏：单机会话与会话组并存 */}
      <div className="flex shrink-0 items-center justify-between" style={{ height: 36, padding: '0 6px', gap: 6, background: V.chrome, borderBottom: `1px solid ${V.border}` }}>
        <div className="flex min-w-0 flex-1 items-center" style={{ gap: 2 }}>
          <span className="inline-flex shrink-0 items-center" style={{ height: 27, padding: '0 8px 0 9px', borderRadius: 6, gap: 6, fontSize: 12, color: V.idle }}>
            <span className="rounded-full" style={{ width: 6, height: 6, background: P.magenta }} />
            redis-cache-01
          </span>
          <span
            className="inline-flex shrink-0 items-center"
            style={{
              height: 27,
              padding: '0 8px 0 9px',
              borderRadius: 6,
              gap: 6,
              fontSize: 12,
              fontWeight: 500,
              color: V.fg,
              background: `linear-gradient(180deg, ${alpha(P.amber, 0.13)}, ${V.selected})`,
              border: `1px solid ${alpha(P.amber, 0.55)}`
            }}
          >
            <Icon icon={Layers} size={12.5} color={P.amber} />
            {S.groupName}
            <span className="inline-flex items-center" style={{ gap: 2, fontSize: 9.5, fontWeight: 600, color: P.amber, background: alpha(P.amber, 0.16), borderRadius: 4, padding: '0 4px', lineHeight: '15px' }}>
              <Icon icon={Radio} size={9.5} />4
            </span>
          </span>
        </div>
        <div className="flex shrink-0 items-center" style={{ gap: 4, paddingLeft: 6, borderLeft: `1px solid ${V.border}` }}>
          <span className="inline-flex items-center" style={{ height: 24, padding: '0 8px', borderRadius: 5, gap: 5, fontSize: 11, fontWeight: 500, color: V.soft, background: V.surface, border: `1px solid ${V.border}` }}>
            <Icon icon={Layers} size={12} />
            {S.newGroup}
          </span>
        </div>
      </div>

      {/* 会话组顶栏：广播核心控件（琥珀态） */}
      <div
        className="flex shrink-0 items-center justify-between"
        style={{
          height: 32,
          padding: '0 8px 0 10px',
          gap: 8,
          background: `linear-gradient(90deg, ${alpha(P.amber, 0.08)}, ${V.recessed} 48%, ${alpha(P.amber, 0.06)})`,
          borderBottom: `1px solid ${alpha(P.amber, 0.42)}`
        }}
      >
        <div className="flex min-w-0 flex-1 items-center" style={{ gap: 7 }}>
          <span className="inline-flex shrink-0 items-center" style={{ gap: 5, fontSize: 12, fontWeight: 600, color: V.fg }}>
            <Icon icon={Layers} size={13} color={P.teal} />
            {S.groupName}
          </span>
          <span className="shrink-0" style={{ ...mono, fontSize: 10.5, color: P.green, background: alpha(P.green, 0.1), border: `1px solid ${alpha(P.green, 0.28)}`, padding: '0 6px', borderRadius: 99, lineHeight: '17px' }}>{S.online}</span>
          <span className="shrink-0" style={{ color: V.borderStrong }}>|</span>
          <span className="flex min-w-0 items-center" style={{ ...mono, gap: 5, fontSize: 11, color: V.idle }}>
            <span className="shrink-0">{S.focus}</span>
            <span className="shrink-0" style={{ color: V.soft, fontWeight: 500 }}>web-prod-01</span>
            <span className="truncate" style={{ color: P.sky }}>/etc/nginx</span>
          </span>
        </div>

        <div className="flex shrink-0 items-center" style={{ gap: 5 }}>
          {/* 广播主控件 + 目标范围 */}
          <span className="inline-flex items-stretch overflow-hidden" style={{ height: 23, borderRadius: 6, border: `1px solid ${alpha(P.amber, 0.72)}`, background: alpha(P.amber, 0.14), boxShadow: `0 0 0 1px ${alpha(P.amber, 0.12)}` }}>
            <span className="inline-flex items-center" style={{ padding: '0 8px', gap: 6, fontSize: 11.5, fontWeight: 500, color: P.amber }}>
              <span className="inline-flex items-center justify-center" style={{ width: 13, height: 13, borderRadius: 3.5, background: P.amber, color: '#12100b' }}>
                <Icon icon={Check} size={9.5} strokeWidth={2.8} />
              </span>
              <Icon icon={Radio} size={12.5} />
              {S.bcast}
              <span className="animate-pulse rounded-full" style={{ width: 6, height: 6, background: P.amber }} />
            </span>
            <span className="inline-flex items-center" style={{ ...mono, padding: '0 6px', gap: 3, fontSize: 10.5, color: P.amber, borderLeft: `1px solid ${alpha(P.amber, 0.32)}` }}>
              4/4
              <Icon icon={ChevronDown} size={10} />
            </span>
          </span>

          <span style={{ width: 1, height: 14, background: V.border, margin: '0 2px' }} />

          <span className="inline-flex items-center" style={{ gap: 1 }}>
            <BarBtn icon={LayoutGrid} active />
            <BarBtn icon={Columns2} />
            <BarBtn icon={Rows2} />
          </span>

          <span className="inline-flex items-center" style={{ height: 22, padding: '0 7px', borderRadius: 5, gap: 4, fontSize: 11, color: V.soft, background: V.surface, border: `1px solid ${V.border}` }}>
            <Icon icon={Plus} size={11.5} />
            {S.add}
          </span>
          <BarBtn icon={FolderSync} label="SFTP" />
          <BarBtn icon={MoreHorizontal} />
        </div>
      </div>

      {/* 终端分屏网格：2×2 四窗格，广播开启全部亮琥珀边 */}
      <div className="grid min-h-0 flex-1" style={{ gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gridTemplateRows: 'repeat(2, minmax(0,1fr))', gap: 3, padding: 3, background: V.chrome }}>
        {PANES.map((pane) => (
          <Pane key={pane.id} pane={pane} chip={S.chip} />
        ))}
      </div>

      {/* 底部会话状态栏：跟随当前焦点窗格 */}
      <div className="flex shrink-0 items-center overflow-hidden" style={{ ...mono, height: 26, padding: '0 10px', gap: 14, fontSize: 11, color: V.idle, background: V.recessed, borderTop: `1px solid ${V.border}`, whiteSpace: 'nowrap' }}>
        <span className="inline-flex shrink-0 items-center" style={{ gap: 6, color: V.fg, fontWeight: 600 }}>
          <span className="rounded-full" style={{ width: 6, height: 6, background: P.green }} />
          web-prod-01
        </span>
        <span className="shrink-0" style={{ fontFamily: UI_FONT, fontSize: 9.5, fontWeight: 500, color: P.sky, background: alpha(P.sky, 0.14), borderRadius: 3, padding: '0 4px', lineHeight: '15px' }}>{S.focus}</span>
        <SbCell k="RTT" v="11ms" />
        <SbCell k="CPU" v="24%" />
        <SbCell k="MEM" v="61%" />
        <SbCell k="DISK" v="48%" />
        <span className="shrink-0">↓ 1.2 MB/s · ↑ 340 KB/s</span>
        <span className="flex-1" />
        <span className="inline-flex shrink-0 items-center" style={{ fontFamily: UI_FONT, gap: 5, fontSize: 10.5, fontWeight: 500, color: P.amber }}>
          <Icon icon={Radio} size={11} />
          {S.bcastStatus}
        </span>
      </div>
    </div>
  )
}

function SbCell({ k, v }: { k: string; v: string }) {
  return (
    <span className="inline-flex shrink-0 items-center" style={{ gap: 4 }}>
      <span style={{ color: V.faint, fontSize: 10 }}>{k}</span>
      <span style={{ color: V.soft }}>{v}</span>
    </span>
  )
}
