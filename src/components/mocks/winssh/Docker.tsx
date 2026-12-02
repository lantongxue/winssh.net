// Docker：右栏容器列表（views/docker.rs）+ 中央容器详情（panels/docker_container.rs）。
// 列表头 36px、分段页签 26px、筛选片 24px、容器行 52px、底部引擎版本 28px；
// 详情头部 + 统计条 + 页签 + 日志（行 18px）+ 跟随提示。
import { ChevronRight, Copy, Network, RefreshCw, Square, Terminal, Trash2, X } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { DockerIcon } from './chrome'
import { tr } from './copy'
import { C, MONO_FONT, P, UI_FONT, alpha } from './tokens'

interface Container {
  name: string
  image: string
  status: string
  ports?: string
  selected?: boolean
}

const CONTAINERS: Container[] = [
  { name: 'demo-redis', image: 'redis:alpine', status: 'Up 42 minutes', ports: '6379→6379', selected: true },
  { name: 'demo-cache.1.ws3j8k2p', image: 'redis:alpine', status: 'Up 42 minutes', ports: '6379→6379' },
  { name: 'demo-web.2.x9oe4m7n', image: 'nginx:stable', status: 'Up 41 minutes', ports: '80→80' },
  { name: 'demo-web.1.yapf3q6r', image: 'nginx:stable', status: 'Up 41 minutes', ports: '80→80' },
  { name: 'demo-web.3.oljw8s2t', image: 'nginx:stable', status: 'Up 41 minutes', ports: '80→80' }
]

function IconBtn({ children }: { children: ReactNode }) {
  return <span className="flex shrink-0 items-center justify-center rounded" style={{ width: 22, height: 22, color: C.idle }}>{children}</span>
}

function ContainerRow({ c }: { c: Container }) {
  return (
    <div className="flex flex-col justify-center" style={{ height: 52, gap: 2, paddingLeft: 8, paddingRight: 8, background: c.selected ? C.surfaceStrong : 'transparent' }}>
      <div className="flex items-center" style={{ gap: 6 }}>
        <span className="shrink-0 rounded-full" style={{ width: 8, height: 8, background: P.green }} />
        <span className="min-w-0 flex-1 truncate font-semibold" style={{ fontSize: 12.5, color: C.fg }}>{c.name}</span>
        <span className="shrink-0" style={{ fontSize: 11, color: C.idle }}>{c.status}</span>
      </div>
      <div className="flex items-center" style={{ gap: 6, paddingLeft: 15 }}>
        <span className="min-w-0 flex-1 truncate" style={{ fontSize: 11, color: C.idle }}>{c.image}</span>
        {c.ports && <span className="shrink-0" style={{ fontSize: 10.5, color: C.idle, fontFamily: MONO_FONT }}>{c.ports}</span>}
      </div>
    </div>
  )
}

/** 右栏 Docker 列表 */
export function DockerList({ lang }: { lang: Language }) {
  const seg = (label: string, count: number, on = false) => (
    <span className="flex flex-1 items-center justify-center rounded-[4px]" style={{ height: 26, gap: 4, background: on ? C.surfaceStrong : 'transparent', color: on ? C.fg : C.idle, fontSize: 12 }}>
      {label}
      <span style={{ fontSize: 10.5, color: C.idle }}>{count}</span>
    </span>
  )
  const chip = (label: string, count: number, on = false) => (
    <span className="flex shrink-0 items-center rounded-md" style={{ height: 24, gap: 4, paddingLeft: 10, paddingRight: 10, background: C.surface, border: `1px solid ${on ? P.blue : C.surface}`, color: on ? C.fg : C.idle, fontSize: 12 }}>
      {label}
      <span style={{ fontSize: 10.5, color: C.idle }}>{count}</span>
    </span>
  )
  return (
    <div className="flex h-full flex-col" style={{ width: 380, background: C.bg, color: C.fg, fontFamily: UI_FONT }}>
      {/* 头 */}
      <div className="flex shrink-0 items-center" style={{ height: 36, gap: 8, paddingLeft: 8, paddingRight: 8, borderBottom: `1px solid ${C.border}` }}>
        <DockerIcon size={16} className="shrink-0" />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold" style={{ color: P.teal }}>Docker</span>
        <span className="shrink-0 truncate" style={{ maxWidth: 120, fontSize: 12, color: C.muted }}>demo-web-01</span>
        <span className="flex shrink-0 items-center rounded-full" style={{ gap: 4, paddingLeft: 6, paddingRight: 6, height: 18, background: alpha(P.green, 0.2), color: P.green, fontSize: 11 }}>
          <span className="rounded-full" style={{ width: 6, height: 6, background: P.green }} />
          {tr(lang, 'docker.engine.running_count', { running: 5, total: 5 })}
        </span>
        <span className="flex shrink-0 items-center rounded-full" style={{ gap: 4, paddingLeft: 6, paddingRight: 6, height: 18, background: alpha(P.teal, 0.15), border: `1px solid ${alpha(P.teal, 0.4)}`, color: P.teal, fontSize: 10.5 }}>
          <Network size={11} />
          {tr(lang, 'docker.swarm.badge', { nodes: 1, managers: 1 })}
        </span>
        <IconBtn><RefreshCw size={12} /></IconBtn>
        <IconBtn><ChevronRight size={12} /></IconBtn>
      </div>
      {/* 分段页签 */}
      <div className="flex shrink-0 rounded-md" style={{ marginLeft: 8, marginRight: 8, marginTop: 8, padding: 2, gap: 2, background: C.surface }}>
        {seg(tr(lang, 'docker.tab.containers'), 5, true)}
        {seg(tr(lang, 'docker.tab.images'), 3)}
        {seg(tr(lang, 'docker.tab.services'), 2)}
        {seg(tr(lang, 'docker.tab.nodes'), 1)}
      </div>
      {/* 筛选片 */}
      <div className="flex shrink-0 items-center" style={{ gap: 6, paddingLeft: 8, paddingRight: 8, paddingTop: 8 }}>
        {chip(tr(lang, 'docker.filter.all'), 5, true)}
        {chip(tr(lang, 'docker.filter.running'), 5)}
        {chip(tr(lang, 'docker.filter.stopped'), 0)}
      </div>
      {/* 搜索 */}
      <div className="flex shrink-0" style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 8 }}>
        <span className="flex w-full items-center rounded-md px-2" style={{ height: 26, background: C.surface, border: `1px solid ${C.inputBorder}`, color: C.idle, fontSize: 11 }}>
          {tr(lang, 'docker.search.placeholder')}
        </span>
      </div>
      {/* 列表 */}
      <div className="min-h-0 flex-1 overflow-hidden" style={{ marginTop: 8, borderTop: `1px solid ${C.border}`, background: C.surface, paddingTop: 4, paddingBottom: 4 }}>
        {CONTAINERS.map((c) => <ContainerRow key={c.name} c={c} />)}
      </div>
      {/* 引擎版本 */}
      <div className="flex shrink-0 items-center" style={{ height: 28, gap: 6, paddingLeft: 10, paddingRight: 10, borderTop: `1px solid ${C.border}`, fontSize: 11, color: C.idle }}>
        <span className="rounded-full" style={{ width: 6, height: 6, background: P.green }} />
        29.10.0 · API 1.57
      </div>
    </div>
  )
}

function ActionBtn({ icon, label, danger }: { icon: ReactNode; label: string; danger?: boolean }) {
  return (
    <span className="flex shrink-0 items-center rounded-md" style={{ height: 26, gap: 4, paddingLeft: 8, paddingRight: 8, background: C.surface, border: `1px solid ${C.border}`, color: danger ? C.danger : C.fg, fontSize: 12 }}>
      {icon}
      {label}
    </span>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex shrink-0 items-center" style={{ gap: 4 }}>
      <span style={{ color: C.idle }}>{label}</span>
      <span className="font-semibold" style={{ color: C.fg, fontFamily: MONO_FONT }}>{value}</span>
    </span>
  )
}

const REDIS_LOGS = [
  '1:M 22 Nov 2026 14:34:02.113 * oO0OoO0OoO0Oo Redis is starting oO0OoO0OoO0Oo',
  '1:M 22 Nov 2026 14:34:02.113 * Redis version=7.4.1, bits=64, commit=00000000, modified=0, pid=1, just started',
  '1:M 22 Nov 2026 14:34:02.113 * Configuration loaded',
  '1:M 22 Nov 2026 14:34:02.114 * monotonic clock: POSIX clock_gettime',
  '1:M 22 Nov 2026 14:34:02.114 * Running mode=standalone, port=6379.',
  '1:M 22 Nov 2026 14:34:02.114 * Server initialized',
  '1:M 22 Nov 2026 14:34:02.115 * Ready to accept connections tcp',
  '1:M 22 Nov 2026 14:35:01.201 * 1 changes in 900 seconds. Saving...',
  '1:M 22 Nov 2026 14:35:01.204 * Background saving started by pid 23',
  '23:C 22 Nov 2026 14:35:01.210 * DB saved on disk',
  '1:M 22 Nov 2026 14:35:01.211 * Background saving terminated with success',
  '1:M 22 Nov 2026 14:42:18.907 * DB saved on disk'
]

/** 中央容器详情（日志页） */
export function DockerDetail({ lang }: { lang: Language }) {
  const tab = (label: string, on = false) => (
    <span className="shrink-0" style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, fontSize: 12.5, color: on ? C.fg : C.idle, fontWeight: on ? 600 : 400, borderBottom: `2px solid ${on ? P.blue : 'transparent'}` }}>
      {label}
    </span>
  )
  return (
    <div className="flex h-full min-h-0 flex-col" style={{ background: C.bg, color: C.fg, fontFamily: UI_FONT }}>
      {/* 头部 */}
      <div className="shrink-0" style={{ paddingLeft: 16, paddingRight: 16, paddingTop: 12, paddingBottom: 8 }}>
        <div className="flex items-center" style={{ gap: 8 }}>
          <span className="shrink-0 rounded-full" style={{ width: 8, height: 8, background: P.green }} />
          <span className="min-w-0 truncate text-[14px] font-semibold">demo-redis</span>
          <span className="flex shrink-0 items-center rounded-full" style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 2, paddingBottom: 2, background: alpha(P.green, 0.12), border: `1px solid ${alpha(P.green, 0.4)}`, color: P.green, fontSize: 10.5 }}>
            {tr(lang, 'docker.state.running')}
          </span>
          <span className="flex-1" />
          <span className="flex shrink-0 items-center" style={{ gap: 4 }}>
            <ActionBtn icon={<Square size={12} />} label={tr(lang, 'docker.action.stop')} />
            <ActionBtn icon={<RefreshCw size={12} />} label={tr(lang, 'docker.action.restart')} />
            <ActionBtn icon={<Terminal size={12} />} label={tr(lang, 'docker.action.terminal')} />
            <ActionBtn icon={<Trash2 size={12} />} label={tr(lang, 'docker.action.remove')} danger />
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center" style={{ paddingLeft: 16, paddingRight: 16, paddingBottom: 8 }}>
        <span className="min-w-0 flex-1 truncate" style={{ fontSize: 12, color: C.idle }}>
          demo-web-01 · {tr(lang, 'docker.detail.created')} 11-22 14:34
        </span>
      </div>
      {/* 统计条 */}
      <div className="flex shrink-0 items-center" style={{ gap: 16, paddingLeft: 16, paddingRight: 16, paddingTop: 8, paddingBottom: 8, background: C.surface, borderBottom: `1px solid ${C.border}`, fontSize: 11.5 }}>
        <Stat label={tr(lang, 'docker.stats.cpu')} value="0.4%" />
        <Stat label={tr(lang, 'docker.stats.mem')} value="12.1 MB / 7.7 GB" />
        <Stat label={tr(lang, 'docker.stats.net')} value="↑126 B ↓1.1 KB" />
        <Stat label={tr(lang, 'docker.stats.pids')} value="6" />
      </div>
      {/* 页签 */}
      <div className="flex shrink-0 items-center" style={{ gap: 4, paddingLeft: 16, paddingRight: 16, borderBottom: `1px solid ${C.border}` }}>
        {tab(tr(lang, 'docker.detail.overview'))}
        {tab(tr(lang, 'docker.detail.files'))}
        {tab(tr(lang, 'docker.detail.logs'), true)}
        {tab(tr(lang, 'docker.detail.terminal'))}
      </div>
      {/* 日志工具条 */}
      <div className="flex shrink-0 items-center" style={{ gap: 6, paddingLeft: 16, paddingRight: 16, paddingTop: 8, paddingBottom: 8, borderBottom: `1px solid ${C.border}` }}>
        <span className="flex shrink-0 items-center rounded-[5px] px-2.5 text-[11px] font-medium" style={{ height: 22, background: P.blue, color: '#fff' }}>{tr(lang, 'docker.logs.follow')}</span>
        <span className="flex shrink-0 items-center rounded-[5px] px-2.5 text-[11px]" style={{ height: 22, color: C.idle }}>{tr(lang, 'docker.logs.timestamps')}</span>
        <span className="flex-1" />
        <IconBtn><Copy size={12} /></IconBtn>
        <IconBtn><X size={12} /></IconBtn>
      </div>
      {/* 日志体 */}
      <div className="min-h-0 flex-1 overflow-hidden" style={{ background: C.bg, fontFamily: MONO_FONT, fontSize: 11, lineHeight: '18px' }}>
        {REDIS_LOGS.map((line, i) => (
          <div key={i} className="truncate" style={{ height: 18, paddingLeft: 12, paddingRight: 12, color: C.fg }}>{line}</div>
        ))}
      </div>
      {/* 跟随提示 */}
      <div className="shrink-0" style={{ paddingLeft: 16, paddingRight: 16, paddingTop: 6, paddingBottom: 6, borderTop: `1px solid ${C.border}`, fontSize: 11, color: C.idle }}>
        {tr(lang, 'docker.logs.following')}
      </div>
    </div>
  )
}
