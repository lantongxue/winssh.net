// 左侧主机目录（views/host_explorer.rs + cards/host_card.rs）。
// 头 38px、搜索 + 协议筛选片、分组头 28px、主机行 46px、底部状态行。
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, Plus, Search, Server, Terminal } from 'lucide-react'
import type { Language } from '../../../i18n/LanguageContext'
import { Dot, IconBtn } from './chrome'
import { tr } from './copy'
import { C, MONO_FONT, P, UI_FONT, alpha } from './tokens'

interface Host {
  name: string
  addr: string
  platform?: string
  live?: boolean
  selected?: boolean
}

const GROUPS: { name: { zh: string; en: string }; expanded: boolean; hosts: Host[] }[] = [
  {
    name: { zh: '生产环境', en: 'Production' },
    expanded: true,
    hosts: [
      { name: 'demo-web-01', addr: 'demo@127.0.0.1…', platform: 'Ubuntu', live: true, selected: true },
      { name: 'demo-db-01', addr: 'demo@127.0.0.1…', platform: 'Ubuntu' }
    ]
  },
  { name: { zh: '测试环境', en: 'Staging' }, expanded: false, hosts: [{ name: 'demo-cache-01', addr: 'demo@127.0.0.1…' }] }
]

function HostRow({ host }: { host: Host }) {
  return (
    <div
      className="relative flex w-full items-center rounded-[7px]"
      style={{
        height: 46,
        paddingLeft: 10,
        paddingRight: 8,
        gap: 10,
        background: host.selected ? C.hostSelected : 'transparent'
      }}
    >
      {host.selected && (
        <span className="absolute left-0 rounded-full" style={{ top: 10, bottom: 10, width: 2, background: P.blue }} />
      )}
      {/* 协议图标块：有活动会话时品红微底 + 右下角标 */}
      <span
        className="relative flex shrink-0 items-center justify-center rounded-md"
        style={{ width: 26, height: 26, background: host.live ? alpha(P.magenta, 0.12) : C.surface }}
      >
        <Terminal size={14} style={{ color: host.live ? C.fgSidebar : C.idle }} />
        {host.live && (
          <span
            className="absolute rounded-full"
            style={{ right: -2, bottom: -2, width: 8, height: 8, background: P.magenta, border: `1.5px solid ${host.selected ? C.hostSelected : C.bg}` }}
          />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col" style={{ gap: 2 }}>
        <span className="flex h-[18px] items-center gap-1.5">
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium" style={{ color: C.fgSidebar }}>
            {host.name}
          </span>
          {host.platform && (
            <span className="shrink-0 text-[11px]" style={{ color: alpha(C.idle, 0.75) }}>
              {host.platform}
            </span>
          )}
        </span>
        <span className="truncate text-[11px]" style={{ color: C.idle, fontFamily: MONO_FONT, lineHeight: '15px' }}>
          {host.addr}
        </span>
      </span>
    </div>
  )
}

export function HostExplorer({ lang }: { lang: Language }) {
  const total = GROUPS.reduce((n, g) => n + g.hosts.length, 0)
  return (
    <div className="flex h-full flex-col" style={{ width: 300, background: C.bg, color: C.fgSidebar, fontFamily: UI_FONT }}>
      {/* 标题行 */}
      <div className="flex shrink-0 items-center" style={{ height: 38, paddingLeft: 12, paddingRight: 10, gap: 6 }}>
        <Server size={15} style={{ color: P.teal }} />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{tr(lang, 'sidebar.hosts')}</span>
        <IconBtn><Plus size={13} /></IconBtn>
        <IconBtn><ChevronsUpDown size={13} /></IconBtn>
        <IconBtn><ChevronLeft size={13} /></IconBtn>
      </div>
      {/* 搜索 + 协议筛选 */}
      <div className="flex shrink-0 flex-col" style={{ paddingLeft: 10, paddingRight: 10, paddingTop: 2, paddingBottom: 8, gap: 7 }}>
        <div className="flex w-full items-center gap-1.5 rounded-md px-2" style={{ height: 28, background: C.surface, border: `1px solid ${C.inputBorder}` }}>
          <Search size={13} style={{ color: C.idle }} />
          <span className="min-w-0 flex-1 truncate text-[12px]" style={{ color: C.idle }}>
            {tr(lang, 'host_explorer.search_placeholder')}
          </span>
          <span className="rounded-[3px] px-1 text-[10px]" style={{ background: C.surfaceStrong, color: C.muted, fontFamily: MONO_FONT }}>⌘F</span>
        </div>
        <div className="flex items-center" style={{ gap: 2 }}>
          <span className="flex items-center rounded-[5px] px-2 text-[12px]" style={{ height: 22, background: C.surfaceStrong, color: C.fgSidebar }}>
            {tr(lang, 'host_explorer.filter_all')}
            <span className="ml-1 text-[10.5px]" style={{ color: C.idle }}>{total}</span>
          </span>
          <span className="flex items-center rounded-[5px] px-2 text-[12px]" style={{ height: 22, color: C.idle }}>SSH</span>
        </div>
      </div>
      <div style={{ height: 1, background: alpha(C.border, 0.6) }} />
      {/* 分组与主机 */}
      <div className="min-h-0 flex-1 overflow-hidden px-2 pt-1">
        {GROUPS.map((group, gi) => (
          <div key={group.name.en} style={{ paddingTop: gi === 0 ? 0 : 8, paddingBottom: 2 }}>
            <div className="flex w-full items-center rounded-md px-2" style={{ height: 28, gap: 6 }}>
              {group.expanded ? <ChevronDown size={12} style={{ color: alpha(C.fgSidebar, 0.6) }} /> : <ChevronRight size={12} style={{ color: alpha(C.fgSidebar, 0.6) }} />}
              <span className="min-w-0 flex-1 truncate text-[12px] font-medium" style={{ color: alpha(C.fgSidebar, 0.88) }}>
                {group.name[lang]}
              </span>
              {!group.expanded && group.hosts.some((h) => h.live) && <Dot color={P.magenta} size={5} />}
              <span className="shrink-0 text-[11px]" style={{ color: alpha(C.fgSidebar, 0.6) }}>{group.hosts.length}</span>
            </div>
            {group.expanded && group.hosts.map((host) => <HostRow key={host.name} host={host} />)}
          </div>
        ))}
      </div>
      <div style={{ height: 1, background: alpha(C.border, 0.6) }} />
      {/* 底部状态行 */}
      <div className="flex shrink-0 items-center justify-between px-2.5" style={{ height: 34 }}>
        <span className="flex min-w-0 items-center gap-1.5 text-[11px]" style={{ color: C.idle }}>
          <Dot color={P.magenta} size={6} />
          <span className="truncate">{tr(lang, 'host_explorer.status_connected', { count: 1 })}</span>
          <span style={{ color: alpha(C.idle, 0.5) }}>·</span>
          <span className="truncate">{tr(lang, 'host_explorer.status_total', { count: total })}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 rounded-[5px] px-1.5 text-[11px] font-medium" style={{ height: 22, background: P.blue, color: '#fff' }}>
          <Plus size={12} />
          {tr(lang, 'host_explorer.status_add')}
        </span>
      </div>
    </div>
  )
}
