// 资源监控面板（panels/monitor.rs）：头 32px、Uptime/Load 横幅、页签 28px、
// 五张卡片（CPU 面积图 88px、每核环形 44px、RAM 面积图 40px、磁盘条 6px、网络读数）。
// 图表色取 VS Code 暗色族，卡片标题是应用里的英文字面量。
import { Activity, Cpu, Gauge, HardDrive, List, MemoryStick, Network, Redo2, Settings, X } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { tr } from './copy'
import { C, CHART, CORE_COLORS, MONO_FONT, P, UI_FONT, alpha } from './tokens'

/** 面积图：无轴线无网格，描边 + 自上而下的同色渐变填充 */
function AreaChart({ data, height, color, id }: { data: number[]; height: number; color: string; id: string }) {
  const n = data.length
  const pts = data.map((v, i) => [(i / (n - 1)) * 100, height - (Math.max(0, Math.min(100, v)) / 100) * (height - 2) - 1])
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
  const area = `${line} L100,${height} L0,${height} Z`
  return (
    <svg width="100%" height={height} viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={alpha(color, 0.45)} />
          <stop offset="100%" stopColor={alpha(color, 0.02)} />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  )
}

/** 每核环形进度：环心写占用、环下写核心编号 */
function CoreRing({ percent, index, color }: { percent: number; index: number; color: string }) {
  const size = 44
  const stroke = 4
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  return (
    <div className="text-center" style={{ width: size, height: 56 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.border} strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - percent / 100)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fill={C.fg} style={{ fontFamily: MONO_FONT, fontSize: 11 }}>
          {Math.round(percent)}%
        </text>
      </svg>
      <div style={{ fontSize: 10, lineHeight: '12px', color: C.muted }}>{index}</div>
    </div>
  )
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col" style={{ gap: 4, padding: 8, borderRadius: 6, background: C.bg, border: `1px solid ${C.border}` }}>
      {children}
    </div>
  )
}

function CardHead({ icon, title, value, color }: { icon: ReactNode; title: string; value?: string; color: string }) {
  return (
    <div className="flex items-center" style={{ gap: 4, fontSize: 12, fontWeight: 600, color: C.fg }}>
      <span className="flex shrink-0" style={{ color }}>{icon}</span>
      <span>{title}</span>
      {value && <span className="ml-auto" style={{ color, fontFamily: MONO_FONT, fontWeight: 700 }}>{value}</span>}
    </div>
  )
}

const CPU_HISTORY = [22, 25, 28, 24, 31, 35, 30, 27, 33, 38, 34, 29, 26, 30, 36, 41, 37, 32, 28, 31, 34, 30, 27, 29, 33, 36, 32, 30, 28, 31, 33, 30, 29, 31, 30, 32, 30, 31, 30, 30]
const RAM_HISTORY = [8, 8, 9, 9, 8, 9, 9, 10, 9, 9, 8, 9, 9, 9, 10, 9, 9, 8, 9, 9, 9, 10, 9, 9, 9, 8, 9, 9, 9, 9, 10, 9, 9, 9, 9, 9, 9, 9, 9, 9]
const CORES = [34, 28, 41, 22, 30, 18, 37, 25, 29, 33]

/** 完整监控面板（右栏 380px 宽，内容自适应高度） */
export function MonitorPanel({ lang }: { lang: Language }) {
  return (
    <div className="flex w-full flex-col" style={{ background: C.bg, color: C.fg, fontFamily: UI_FONT }}>
      {/* 头 */}
      <div className="flex shrink-0 items-center justify-between" style={{ height: 32, paddingLeft: 8, paddingRight: 8, borderBottom: `1px solid ${C.border}` }}>
        <div className="flex min-w-0 items-center" style={{ gap: 8 }}>
          <span className="shrink-0 rounded-full" style={{ width: 8, height: 8, background: P.green }} />
          <Activity size={14} style={{ color: P.green }} />
          <span className="min-w-0 truncate font-semibold" style={{ fontFamily: MONO_FONT, fontSize: 12 }}>demo-web-01 (127.0.0.1)</span>
        </div>
        <div className="flex shrink-0 items-center" style={{ gap: 4 }}>
          <span style={{ color: C.idle, fontFamily: MONO_FONT, fontSize: 12 }}>18ms</span>
          <span className="flex items-center justify-center rounded" style={{ width: 22, height: 22, color: C.idle }}><Redo2 size={12} /></span>
          <span className="flex items-center justify-center rounded" style={{ width: 22, height: 22, color: C.idle }}><X size={12} /></span>
        </div>
      </div>
      {/* Uptime / Load 横幅 */}
      <div className="flex shrink-0 items-center justify-between" style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 6, paddingBottom: 6, background: C.bg, borderBottom: `1px solid ${C.border}`, fontFamily: MONO_FONT, fontSize: 12 }}>
        <span style={{ color: C.fg }}>Uptime: 46 mins</span>
        <span className="flex items-center" style={{ gap: 4, color: C.muted }}>
          Load:
          <span className="font-semibold" style={{ color: CHART.teal }}>0.27 0.19 0.13</span>
        </span>
      </div>
      {/* 页签 */}
      <div className="flex shrink-0 items-center" style={{ height: 28, paddingLeft: 8, paddingRight: 8, borderBottom: `1px solid ${C.border}`, fontSize: 12 }}>
        <span className="flex flex-1 items-center justify-center" style={{ height: 28, gap: 4, background: C.surface, borderBottom: `2px solid ${P.blue}`, color: C.fg, fontWeight: 500 }}>
          <Gauge size={12} style={{ color: P.teal }} />
          {tr(lang, 'monitor.tab_metrics')}
        </span>
        <span className="flex flex-1 items-center justify-center" style={{ height: 28, gap: 4, color: C.muted }}>
          <List size={12} style={{ color: C.idle }} />
          {tr(lang, 'monitor.tab_processes_count', { count: 15 })}
        </span>
        <span className="flex shrink-0 items-center justify-center" style={{ width: 30, height: 28, color: C.idle }}><Settings size={12} /></span>
      </div>
      {/* 指标卡片 */}
      <div className="flex flex-col" style={{ gap: 8, padding: 8 }}>
        <Card>
          <CardHead icon={<Cpu size={14} />} title="CPU Usage" value="30.3%" color={CHART.blue} />
          <AreaChart data={CPU_HISTORY} height={88} color={CHART.blue} id="mon-cpu" />
        </Card>
        <Card>
          <CardHead icon={<Cpu size={14} />} title="CPU Cores" value="10 cores" color={CHART.teal} />
          <div className="flex flex-wrap" style={{ columnGap: 12, rowGap: 8, minHeight: 56 }}>
            {CORES.map((p, i) => <CoreRing key={i} percent={p} index={i} color={CORE_COLORS[i % CORE_COLORS.length]} />)}
          </div>
        </Card>
        <Card>
          <CardHead icon={<MemoryStick size={14} />} title="RAM Usage" value="9%" color={CHART.teal} />
          <AreaChart data={RAM_HISTORY} height={40} color={CHART.teal} id="mon-ram" />
          <div className="flex justify-between" style={{ fontFamily: MONO_FONT, fontSize: 12, color: C.muted }}>
            <span>0.7 GB</span><span>8 GB</span>
          </div>
        </Card>
        <Card>
          <CardHead icon={<HardDrive size={14} />} title="Disk / Root" value="1%" color={CHART.orange} />
          <div className="flex flex-col" style={{ gap: 4, marginTop: 4 }}>
            <span className="relative w-full overflow-hidden rounded-full" style={{ height: 6, background: alpha(C.border, 0.5) }}>
              <span className="absolute left-0 top-0 h-full rounded-full" style={{ width: '1%', background: CHART.orange }} />
            </span>
            <div className="flex justify-between" style={{ fontFamily: MONO_FONT, fontSize: 12, color: C.muted }}>
              <span>6.4 GB</span><span>911 GB</span>
            </div>
          </div>
        </Card>
        <Card>
          <CardHead icon={<Network size={14} />} title="Network I/O" color={CHART.purple} />
          <div className="flex flex-col" style={{ gap: 4, marginTop: 4, fontFamily: MONO_FONT, fontSize: 12 }}>
            <div className="flex justify-between">
              <span style={{ color: C.muted }}>▲ Out:</span>
              <span className="font-bold" style={{ color: CHART.purple }}>2.1 KB/s</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: C.muted }}>▼ In:</span>
              <span className="font-bold" style={{ color: CHART.teal }}>1.5 KB/s</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
