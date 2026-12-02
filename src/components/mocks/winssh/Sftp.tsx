// SFTP 双栏面板（panels/sftp.rs）：导航 32px、左右两栏（标题 28px + 表格行 24px）、
// 底部操作条 28px。条目图标按类型着色：目录橙、压缩包青、图片天蓝。
import {
  Archive,
  ChevronRight,
  ChevronUp,
  Columns2,
  Copy,
  File,
  FileCode,
  FilePlus,
  FileText,
  Folder,
  FolderPlus,
  FolderSync,
  Home,
  Image,
  Laptop,
  ListTree,
  RefreshCw,
  Server,
  Terminal
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { tr } from './copy'
import { C, MONO_FONT, P, UI_FONT, alpha } from './tokens'

export interface SftpTransfer {
  name: string
  progress: number // 0–100
  speed: string
  size: string
  direction: 'up' | 'down'
}

interface Entry {
  name: string
  kind: 'dir' | 'zip' | 'img' | 'md' | 'sh' | 'file'
  size: string
  modified: string
  perm?: string
  owner?: string
}

const LOCAL: Entry[] = [
  { name: 'demo-assets.zip', kind: 'zip', size: '5.0 MB', modified: '11-22 15:16' },
  { name: 'wallpaper.png', kind: 'img', size: '2.3 MB', modified: '11-20 09:41' }
]

const REMOTE: Entry[] = [
  { name: 'projects', kind: 'dir', size: '—', modified: '11-22 15:16', perm: 'drwxr-xr-x', owner: 'demo' },
  { name: 'documents', kind: 'dir', size: '—', modified: '11-21 18:07', perm: 'drwxr-xr-x', owner: 'demo' },
  { name: 'logs', kind: 'dir', size: '—', modified: '11-22 14:02', perm: 'drwxr-xr-x', owner: 'demo' },
  { name: 'backups', kind: 'dir', size: '—', modified: '11-19 11:30', perm: 'drwxr-xr-x', owner: 'demo' },
  { name: '.cache', kind: 'dir', size: '—', modified: '11-18 08:00', perm: 'drwxr-xr-x', owner: 'demo' },
  { name: '.bash_logout', kind: 'file', size: '220 B', modified: '11-10 08:00', perm: '-rw-r--r--', owner: 'demo' }
]

function entryIcon(kind: Entry['kind']): ReactNode {
  const s = 13
  switch (kind) {
    case 'dir': return <Folder size={s} style={{ color: P.coral }} />
    case 'zip': return <Archive size={s} style={{ color: P.teal }} />
    case 'img': return <Image size={s} style={{ color: P.sky }} />
    case 'md': return <FileText size={s} style={{ color: C.idle }} />
    case 'sh': return <FileCode size={s} style={{ color: P.green }} />
    default: return <File size={s} style={{ color: C.idle }} />
  }
}

function NavBtn({ children }: { children: ReactNode }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded" style={{ width: 22, height: 22, color: C.idle }}>
      {children}
    </span>
  )
}

/** 顶部导航条：刷新、跟随开关、远端路径栏、前往、一排图标按钮、过滤、视图开关 */
function Nav({ lang }: { lang: Language }) {
  return (
    <div
      className="flex shrink-0 items-center"
      style={{ height: 32, gap: 8, paddingLeft: 8, paddingRight: 8, background: C.bg, borderBottom: `1px solid ${C.border}` }}
    >
      <NavBtn><RefreshCw size={12} /></NavBtn>
      <span className="flex shrink-0 items-center rounded-[4px]" style={{ height: 20, gap: 4, paddingLeft: 6, paddingRight: 6, color: C.idle, fontSize: 11 }}>
        <FolderSync size={12} />
        {tr(lang, 'sftp.follow_cwd_off')}
      </span>
      <span
        className="flex min-w-0 flex-1 items-center rounded-md px-2"
        style={{ height: 26, background: C.surface, border: `1px solid ${C.inputBorder}`, color: C.fgSidebar, fontFamily: MONO_FONT, fontSize: 12 }}
      >
        /home/demo
      </span>
      <span className="flex shrink-0 items-center rounded-[5px] px-2.5 text-[11px] font-medium" style={{ height: 24, background: P.blue, color: '#fff' }}>
        {tr(lang, 'sftp.go')}
      </span>
      <NavBtn><Terminal size={12} /></NavBtn>
      <NavBtn><Copy size={12} /></NavBtn>
      <NavBtn><RefreshCw size={12} /></NavBtn>
      <span
        className="flex shrink-0 items-center rounded-md px-2"
        style={{ width: 120, height: 26, background: C.surface, border: `1px solid ${C.inputBorder}`, color: C.idle, fontSize: 11 }}
      >
        {tr(lang, 'sftp.filter_placeholder')}
      </span>
      <NavBtn><ChevronUp size={12} /></NavBtn>
      <NavBtn><Home size={12} /></NavBtn>
      <NavBtn><FilePlus size={12} /></NavBtn>
      <NavBtn><FolderPlus size={12} /></NavBtn>
      <span className="flex shrink-0 items-center" style={{ gap: 2 }}>
        <span className="flex items-center justify-center rounded" style={{ width: 22, height: 22, background: C.surfaceStrong, color: P.teal }}><Columns2 size={12} /></span>
        <NavBtn><ListTree size={12} /></NavBtn>
      </span>
    </div>
  )
}

function ColHead({ children, width, flex }: { children: ReactNode; width?: number; flex?: boolean }) {
  return (
    <span className="shrink-0 truncate" style={{ width: flex ? undefined : width, flex: flex ? 1 : undefined, minWidth: 0, color: C.idle, fontSize: 11 }}>
      {children}
    </span>
  )
}

function Row({ entry, remote, striped, selected }: { entry: Entry; remote: boolean; striped: boolean; selected?: boolean }) {
  return (
    <div
      className="flex items-center"
      style={{ height: 24, gap: 6, paddingLeft: 8, paddingRight: 8, background: selected ? C.selectedRow : striped ? alpha('#ffffff', 0.02) : 'transparent', fontSize: 12 }}
    >
      <span className="flex min-w-0 flex-1 items-center" style={{ gap: 6 }}>
        <span className="shrink-0">{entryIcon(entry.kind)}</span>
        <span className="truncate" style={{ color: entry.kind === 'dir' ? C.fgSidebar : C.fg }}>{entry.name}</span>
      </span>
      <span className="shrink-0 text-right" style={{ width: remote ? 56 : 70, color: C.idle, fontFamily: MONO_FONT, fontSize: 11 }}>{entry.size}</span>
      {remote && <span className="shrink-0" style={{ width: 78, color: C.idle, fontFamily: MONO_FONT, fontSize: 11 }}>{entry.perm}</span>}
      {remote && <span className="shrink-0" style={{ width: 44, color: C.idle, fontSize: 11 }}>{entry.owner}</span>}
      <span className="shrink-0 text-right" style={{ width: remote ? 84 : 90, color: C.idle, fontFamily: MONO_FONT, fontSize: 11 }}>{entry.modified}</span>
    </div>
  )
}

function LocalPane({ lang, transfer }: { lang: Language; transfer?: SftpTransfer }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col" style={{ borderRight: `1px solid ${C.border}` }}>
      <div className="flex shrink-0 items-center" style={{ height: 28, gap: 6, paddingLeft: 8, paddingRight: 8 }}>
        <Laptop size={12} style={{ color: P.sky }} />
        <span className="shrink-0 text-[12px] font-semibold" style={{ color: C.fgSidebar }}>{tr(lang, 'sftp.local_workstation')}</span>
        <span className="shrink-0 rounded px-1 text-[11px]" style={{ color: C.idle }}>{tr(lang, 'sftp.quick_jump')}</span>
        <span className="min-w-0 truncate" style={{ color: P.sky, fontFamily: MONO_FONT, fontSize: 11 }}>~/Downloads</span>
      </div>
      <div className="flex shrink-0 items-center" style={{ height: 26, gap: 6, paddingLeft: 8, paddingRight: 8, borderBottom: `1px solid ${C.border}` }}>
        <ColHead flex>{tr(lang, 'sftp.col_name')}</ColHead>
        <ColHead width={70}>{tr(lang, 'sftp.col_size')}</ColHead>
        <ColHead width={90}>{tr(lang, 'sftp.col_modified')}</ColHead>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        {LOCAL.map((e, i) => (
          <Row key={e.name} entry={e} remote={false} striped={i % 2 === 1} selected={transfer?.direction === 'up' && transfer.name === e.name} />
        ))}
      </div>
    </div>
  )
}

function RemotePane({ lang, transfer }: { lang: Language; transfer?: SftpTransfer }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center" style={{ height: 28, gap: 4, paddingLeft: 8, paddingRight: 8 }}>
        <Server size={12} style={{ color: P.green }} />
        <span className="flex min-w-0 items-center" style={{ gap: 4, fontFamily: MONO_FONT, fontSize: 11 }}>
          <span style={{ color: C.idle }}>/</span>
          <ChevronRight size={10} style={{ color: C.idle }} />
          <span style={{ color: C.idle }}>home</span>
          <ChevronRight size={10} style={{ color: C.idle }} />
          <span className="font-semibold" style={{ color: C.fg }}>demo</span>
        </span>
      </div>
      <div className="flex shrink-0 items-center" style={{ height: 26, gap: 6, paddingLeft: 8, paddingRight: 8, borderBottom: `1px solid ${C.border}` }}>
        <ColHead flex>{tr(lang, 'sftp.col_name')}</ColHead>
        <ColHead width={56}>{tr(lang, 'sftp.col_size')}</ColHead>
        <ColHead width={78}>{tr(lang, 'sftp.col_perm')}</ColHead>
        <ColHead width={44}>{tr(lang, 'sftp.col_owner')}</ColHead>
        <ColHead width={84}>{tr(lang, 'sftp.col_modified')}</ColHead>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        {REMOTE.map((e, i) => (
          <Row key={e.name} entry={e} remote striped={i % 2 === 1} selected={transfer?.direction === 'down' && transfer.name === e.name} />
        ))}
      </div>
    </div>
  )
}

/** 底部操作条：提示语 + 传输汇总（速率 / 进度 / 百分比）+ 传输队列开关 */
function Footer({ lang, transfer }: { lang: Language; transfer?: SftpTransfer }) {
  const active = !!transfer
  return (
    <div
      className="flex shrink-0 items-center"
      style={{ height: 28, gap: 8, paddingLeft: 8, paddingRight: 8, background: C.bg, borderTop: `1px solid ${C.border}`, fontSize: 12 }}
    >
      <span className="min-w-0 flex-1 truncate" style={{ color: C.idle }}>{tr(lang, 'sftp.hint')}</span>
      {active && transfer && (
        <span
          className="flex shrink-0 items-center rounded-md"
          style={{ gap: 8, paddingLeft: 6, paddingRight: 6, paddingTop: 2, paddingBottom: 2, background: alpha(C.surface, 0.5), border: `1px solid ${alpha(C.border, 0.6)}` }}
        >
          <span className="flex items-center" style={{ gap: 4, color: P.teal, fontFamily: MONO_FONT, fontSize: 12 }}>
            {transfer.direction === 'up' ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
            {transfer.speed}
          </span>
          <span className="relative overflow-hidden rounded-full" style={{ width: 72, height: 4, background: C.surfaceStrong }}>
            <span className="absolute left-0 top-0 h-full rounded-full" style={{ width: `${transfer.progress}%`, background: P.blue }} />
          </span>
          <span style={{ color: C.idle, fontFamily: MONO_FONT, fontSize: 12 }}>{Math.round(transfer.progress)}% ({transfer.size})</span>
        </span>
      )}
      <span className="flex shrink-0 items-center rounded-[4px]" style={{ height: 20, gap: 4, paddingLeft: 6, paddingRight: 6, color: active ? P.blue : C.idle, fontSize: 11 }}>
        <FolderSync size={12} />
        {active && transfer
          ? tr(lang, 'sftp.transfers_active', { active: 1, total: 1 })
          : tr(lang, 'sftp.transfers', { total: 0 })}
      </span>
    </div>
  )
}

// 传输方向箭头（底部汇总用）
function ArrowUp({ size = 11 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
}
function ArrowDown({ size = 11 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
}

/** 完整 SFTP 面板：导航 + 双栏 + 底部操作条 */
export function SftpPanel({ lang, transfer }: { lang: Language; transfer?: SftpTransfer }) {
  return (
    <div className="flex h-full min-h-0 flex-col" style={{ background: C.bg, color: C.fgSidebar, fontFamily: UI_FONT }}>
      <Nav lang={lang} />
      <div className="flex min-h-0 flex-1">
        <LocalPane lang={lang} transfer={transfer} />
        <RemotePane lang={lang} transfer={transfer} />
      </div>
      <Footer lang={lang} transfer={transfer} />
    </div>
  )
}
