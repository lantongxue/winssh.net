// 终端会话：信息栏（bars/session_info.rs）、网格（panels/terminal/pane.rs，
// 13px 等宽 / 1.4 行高 / 左右 8px 内边距）、状态栏（bars/session_status.rs）。
import {
  Activity,
  Columns2,
  Copy,
  CopyPlus,
  FolderSync,
  History,
  Network,
  RefreshCw,
  Rows2,
  Square,
  Trash2
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { Dot } from './chrome'
import { tr } from './copy'
import { C, MONO_FONT, P, TERM_DEFAULT, UI_FONT, alpha } from './tokens'

export interface TermScheme {
  background: string
  foreground: string
  cursor: string
  ansi: readonly string[]
}

/** 一段着色文本：c 取 ANSI 序号（0–15），b 加粗，fg 直接指定前景 */
export interface Seg {
  t: string
  c?: number
  b?: boolean
  fg?: string
}
export type Line = Seg[]

const MONITOR_GREEN = '#27c93f'

/** 信息栏右端一颗小按钮：ghost 或点亮（同色淡底 + 同色描边） */
function InfoBtn({
  icon,
  label,
  tone,
  active = false,
  iconOnly = false
}: {
  icon: ReactNode
  label?: string
  tone?: string
  active?: boolean
  iconOnly?: boolean
}) {
  const color = active && tone ? tone : C.idle
  return (
    <span
      className="flex shrink-0 items-center rounded-[4px]"
      style={{
        height: 20,
        gap: 4,
        paddingLeft: iconOnly ? 0 : 6,
        paddingRight: iconOnly ? 0 : 6,
        width: iconOnly ? 22 : undefined,
        justifyContent: iconOnly ? 'center' : undefined,
        color,
        background: active && tone ? alpha(tone, 0.15) : 'transparent',
        border: active && tone ? `1px solid ${alpha(tone, 0.4)}` : '1px solid transparent'
      }}
    >
      {icon}
      {label && <span style={{ fontSize: 11 }}>{label}</span>}
    </span>
  )
}

/** 会话信息栏：左端连接点 + 地址 + 当前目录，右端分屏 / 转发 / 历史 / SFTP / 监控等 */
export function SessionInfoBar({
  lang,
  address = 'demo@demo-web-01',
  directory = '~/projects',
  sftpActive = false,
  monitorActive = false,
  scheme = TERM_DEFAULT
}: {
  lang: Language
  address?: string
  directory?: string
  sftpActive?: boolean
  monitorActive?: boolean
  scheme?: TermScheme
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-between"
      style={{ height: 26, paddingLeft: 8, paddingRight: 8, background: C.bg, borderBottom: `1px solid ${C.border}`, fontFamily: UI_FONT, fontSize: 12, color: C.idle }}
    >
      <div className="flex min-w-0 items-center" style={{ gap: 8 }}>
        <Dot color={P.green} size={6} />
        <span className="shrink-0 font-semibold" style={{ color: C.fg, fontFamily: MONO_FONT }}>{address}</span>
        <span className="shrink-0" style={{ color: C.border }}>|</span>
        <span className="min-w-0 truncate" style={{ color: P.sky, fontFamily: MONO_FONT }}>{directory}</span>
      </div>
      <div className="flex shrink-0 items-center" style={{ gap: 4 }}>
        <span className="flex shrink-0 items-center" style={{ gap: 2 }}>
          <InfoBtn icon={<Square size={12} />} tone={P.sky} active iconOnly />
          <InfoBtn icon={<Rows2 size={12} />} iconOnly />
          <InfoBtn icon={<Columns2 size={12} />} iconOnly />
        </span>
        <InfoBtn icon={<Network size={12} />} label={tr(lang, 'session_info.tunnels')} />
        <InfoBtn icon={<History size={12} />} label={tr(lang, 'session_info.history')} />
        <InfoBtn icon={<FolderSync size={12} />} label={tr(lang, 'session_info.sftp')} tone={P.teal} active={sftpActive} />
        <InfoBtn icon={<Activity size={12} style={{ color: MONITOR_GREEN }} />} label={tr(lang, 'session_info.monitor')} tone={MONITOR_GREEN} active={monitorActive} />
        <InfoBtn icon={<CopyPlus size={12} />} label={tr(lang, 'session_info.duplicate')} />
        <InfoBtn icon={<RefreshCw size={12} />} label={tr(lang, 'session_info.reconnect')} />
        <span
          className="flex shrink-0 items-center justify-center rounded-[3px]"
          style={{ width: 18, height: 18, background: scheme.background, border: `1px solid ${C.border}`, color: scheme.foreground, fontSize: 8 }}
        >
          Aa
        </span>
        <InfoBtn icon={<Copy size={12} />} iconOnly />
        <InfoBtn icon={<Trash2 size={12} />} iconOnly />
      </div>
    </div>
  )
}

/** 状态栏一格：暗标签 + 定宽读数 */
function Cell({ label, value, width, color = C.fg }: { label: string; value: string; width: number; color?: string }) {
  return (
    <span className="flex shrink-0 items-center" style={{ gap: 6 }}>
      <span style={{ color: C.idle }}>{label}</span>
      <span style={{ width, color }}>{value}</span>
    </span>
  )
}

/** 会话状态栏：连接点 + 主机名 · RTT | CPU MEM DISK ↓ ↑ · 网格尺寸 */
export function SessionStatusBar({
  host = 'demo-web-01',
  rtt = '18ms',
  cpu = '30%',
  mem = '9%',
  disk = '1%',
  down = '1.5 KB/s',
  up = '2.1 KB/s',
  grid = '117×32'
}: {
  host?: string
  rtt?: string
  cpu?: string
  mem?: string
  disk?: string
  down?: string
  up?: string
  grid?: string
}) {
  return (
    <div
      className="flex shrink-0 items-center"
      style={{ height: 26, gap: 16, paddingLeft: 8, paddingRight: 8, background: C.bg, borderTop: `1px solid ${C.border}`, fontFamily: MONO_FONT, fontSize: 12, color: C.idle }}
    >
      <span className="flex min-w-0 items-center" style={{ gap: 8 }}>
        <Dot color={P.green} size={6} />
        <span className="truncate font-semibold" style={{ color: C.fg, maxWidth: 180 }}>{host}</span>
      </span>
      <Cell label="RTT" value={rtt} width={52} />
      <span className="shrink-0" style={{ width: 1, height: 10, background: C.border }} />
      <Cell label="CPU" value={cpu} width={34} />
      <Cell label="MEM" value={mem} width={34} />
      <Cell label="DISK" value={disk} width={34} />
      <Cell label="↓" value={down} width={66} />
      <Cell label="↑" value={up} width={66} />
      <span className="min-w-0 flex-1" />
      <span className="shrink-0 text-right" style={{ width: 58 }}>{grid}</span>
    </div>
  )
}

/** 终端网格：铺配色方案底色，等宽 13px / 18.2px 行高，内容贴底（最新输出在下） */
export function TerminalGrid({
  scheme = TERM_DEFAULT,
  lines,
  cursor = true,
  blink = false
}: {
  scheme?: TermScheme
  lines: Line[]
  cursor?: boolean
  blink?: boolean
}) {
  return (
    <div
      className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden transition-colors duration-300"
      style={{ background: scheme.background, paddingLeft: 8, paddingRight: 8, fontFamily: MONO_FONT, fontSize: 13, lineHeight: '18.2px' }}
    >
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre" style={{ color: scheme.foreground }}>
          {line.length === 0 ? ' ' : line.map((seg, j) => (
            <span key={j} style={{ color: seg.fg ?? (seg.c != null ? scheme.ansi[seg.c] : scheme.foreground), fontWeight: seg.b ? 700 : 400 }}>
              {seg.t}
            </span>
          ))}
          {cursor && i === lines.length - 1 && (
            <span className={blink ? 'animate-blink' : undefined} style={{ background: scheme.cursor, color: scheme.background }}> </span>
          )}
        </div>
      ))}
    </div>
  )
}

/** bash 提示符：亮绿粗体 user@host : 亮蓝粗体路径 $ */
export function prompt(path = '~', user = 'demo', host = 'demo-web-01'): Line {
  return [
    { t: `${user}@${host}`, c: 10, b: true },
    { t: ':' },
    { t: path, c: 12, b: true },
    { t: '$ ' }
  ]
}

const cmd = (text: string, path = '~'): Line => [...prompt(path), { t: text }]

/** 演示脚本：一段真实的运维会话（输出取静态快照，光标停在最后的提示符） */
export function demoScript(): Line[] {
  return [
    cmd('uname -a'),
    [{ t: 'Linux demo-web-01 6.8.0-45-generic #45-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' }],
    [],
    cmd('docker service ls'),
    [{ t: 'ID             NAME         MODE         REPLICAS   IMAGE           PORTS', b: true }],
    [{ t: 'ws3j8k2p9q1a   demo-cache   replicated   1/1        redis:alpine    *:6379->6379/tcp' }],
    [{ t: 'x9oe4m7n2b8c   demo-web     replicated   3/3        nginx:stable    *:80->80/tcp' }],
    [],
    cmd('docker ps --format "table {{.Names}}\\t{{.Status}}"'),
    [{ t: 'NAMES            STATUS', b: true }],
    [{ t: 'demo-redis       Up 42 minutes' }],
    [{ t: 'demo-web.1.yap   Up 41 minutes' }],
    [{ t: 'demo-web.2.x9o   Up 41 minutes' }],
    [],
    cmd('ls -la projects/', '~/projects'),
    [{ t: 'total 24' }],
    [{ t: 'drwxr-xr-x  4 demo demo 4096 Nov 22 15:16 ', c: 7 }, { t: '.', c: 12, b: true }],
    [{ t: 'drwxr-xr-x 12 demo demo 4096 Nov 22 14:02 ', c: 7 }, { t: '..', c: 12, b: true }],
    [{ t: 'drwxr-xr-x  3 demo demo 4096 Nov 20 09:41 ', c: 7 }, { t: 'api', c: 12, b: true }],
    [{ t: 'drwxr-xr-x  2 demo demo 4096 Nov 21 18:07 ', c: 7 }, { t: 'web', c: 12, b: true }],
    [{ t: '-rwxr-xr-x  1 demo demo 2048 Nov 22 15:16 ', c: 7 }, { t: 'deploy.sh', c: 10, b: true }],
    [{ t: '-rw-r--r--  1 demo demo  512 Nov 19 11:30 ', c: 7 }, { t: 'notes.md', c: 7 }],
    [],
    cmd('cat documents/runbook.md', '~'),
    [{ t: '# demo-web-01 运行手册', b: true }],
    [{ t: '回滚：deploy.sh --rollback 到上一个镜像标签。', c: 7 }],
    [{ t: '扩容：docker service scale demo-web=5。', c: 7 }],
    [],
    [...prompt('~')]
  ]
}
