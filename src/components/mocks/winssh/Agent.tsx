// AI 助手章节：Agent 面板 V2（多主机 · 解耦会话 · Gemini 侧栏）。
// 按 winssh-pro/design/sketches/agent_panel_v2.html 的宽屏双栏默认态复刻：
// 左侧类 Gemini 会话管理栏 + 右侧主对话区（多主机归属徽标 + 对比表格）。
// 配色严格对齐该视觉稿的冷调 neutral（与主应用 shadcn neutral 略有差异，以稿为准）。
import {
  ArrowUp,
  Brain,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  PanelLeft,
  Pin,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  type LucideIcon
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { MONO_FONT, P, UI_FONT, alpha } from './tokens'

/** V2 视觉稿的结构色（冷调 neutral，区别于主应用的 #0a0a0a 族） */
const V = {
  win: '#0e0e10', // 主对话区底
  rail: '#0a0a0c', // 会话栏 / 壳底
  recessed: '#0a0a0c', // 命令输出凹陷底
  surface: '#151518', // 卡片 / 输入框 / 胶囊
  hover: '#1a1a1f',
  selected: '#1e2028',
  border: '#232328',
  borderStrong: '#2f2f37',
  subtle: '#1c1c21',
  fg: '#f4f4f5',
  soft: '#d4d4d8',
  idle: '#8e8e96',
  faint: '#62626b',
  railLine: '#2a2a32'
} as const

const VIOLET = '#9b82f3' // 多主机区分色（克制点缀）
const SW = 1.85 // 图标描边，对齐视觉稿 .ic

const mono: CSSProperties = { fontFamily: MONO_FONT }

/** 把 `反引号` 包住的片段渲染成行内 code */
function inline(text: string, codeStyle: CSSProperties): ReactNode {
  return text.split('`').map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} style={codeStyle}>
        {part}
      </code>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

const inlineCode: CSSProperties = {
  ...mono,
  fontSize: 11,
  background: V.hover,
  color: V.soft,
  padding: '0 4px',
  borderRadius: 3
}

function Icon({ icon: I, size, color }: { icon: LucideIcon; size: number; color?: string }) {
  return <I size={size} strokeWidth={SW} style={color ? { color } : undefined} />
}

/** 顶栏 / 会话栏的 24×24 ghost 图标按钮 */
function IconBtn({ icon, size = 14, on = false }: { icon: LucideIcon; size?: number; on?: boolean }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center"
      style={{
        width: 24,
        height: 24,
        borderRadius: 5,
        background: on ? V.selected : 'transparent',
        color: on ? V.fg : V.idle
      }}
    >
      <Icon icon={icon} size={size} />
    </span>
  )
}

/** 会话条目左侧状态点（进行中 / 待审批 / 待选主机），带轻微脉冲 */
function StatusDot({ kind }: { kind: 'run' | 'appr' | 'ask' }) {
  const color = kind === 'run' ? P.teal : kind === 'appr' ? P.amber : P.sky
  return (
    <span
      className="shrink-0 animate-pulse rounded-full"
      style={{
        width: 6,
        height: 6,
        background: color,
        boxShadow: kind === 'appr' ? `0 0 0 2px ${alpha(P.amber, 0.28)}` : undefined
      }}
    />
  )
}

/** 会话标题正下方的绑定主机小胶囊 */
function HostChipXs({
  name,
  online = true,
  more = false,
  none = false,
  active = false
}: {
  name: string
  online?: boolean
  more?: boolean
  none?: boolean
  active?: boolean
}) {
  if (none) {
    return (
      <span
        className="inline-flex items-center"
        style={{
          height: 16,
          padding: '0 5px',
          borderRadius: 3.5,
          border: `1px dashed ${V.border}`,
          color: V.faint,
          fontSize: 9.5
        }}
      >
        {name}
      </span>
    )
  }
  if (more) {
    return (
      <span
        className="inline-flex shrink-0 items-center"
        style={{
          ...mono,
          height: 16,
          padding: '0 4px',
          borderRadius: 3.5,
          fontSize: 9.5,
          color: P.sky,
          background: alpha(P.sky, 0.1),
          border: `1px solid ${alpha(P.sky, 0.28)}`
        }}
      >
        {name}
      </span>
    )
  }
  return (
    <span
      className="inline-flex min-w-0 items-center"
      style={{
        ...mono,
        height: 16,
        padding: '0 5px',
        borderRadius: 3.5,
        gap: 3.5,
        fontSize: 9.5,
        maxWidth: 96,
        background: active ? V.rail : V.surface,
        border: `1px ${online ? 'solid' : 'dashed'} ${active ? V.border : V.subtle}`,
        color: active ? V.soft : V.idle,
        opacity: online ? 1 : 0.68
      }}
    >
      <span className="shrink-0 rounded-full" style={{ width: 4.5, height: 4.5, background: online ? P.magenta : V.faint }} />
      <span className="truncate">{name}</span>
    </span>
  )
}

type Conv = {
  active?: boolean
  status?: 'run' | 'appr' | 'ask'
  title: string
  badge?: { text: string; tone: 'appr' | 'ask' }
  time?: string
  hosts: ReactNode
}

function ConvItem({ conv }: { conv: Conv }) {
  const { active, status, title, badge, time, hosts } = conv
  return (
    <div
      className="relative flex flex-col"
      style={{
        padding: '7px 8px 7px 10px',
        marginBottom: 2,
        borderRadius: 7,
        gap: 5,
        background: active ? V.selected : 'transparent',
        border: `1px solid ${active ? V.border : 'transparent'}`
      }}
    >
      {active && (
        <span
          className="absolute"
          style={{ left: 0, top: 7, bottom: 7, width: 2.5, borderRadius: '0 2px 2px 0', background: P.blue }}
        />
      )}
      <div className="flex min-w-0 items-center" style={{ gap: 5 }}>
        {status && <StatusDot kind={status} />}
        <span
          className="min-w-0 flex-1 truncate"
          style={{ fontSize: 12, fontWeight: active ? 600 : 500, color: active ? V.fg : V.soft }}
        >
          {title}
        </span>
        {badge ? (
          <span
            className="inline-flex shrink-0 items-center"
            style={{
              fontSize: 9.5,
              fontWeight: 500,
              padding: '0 5px',
              height: 15,
              borderRadius: 3,
              color: badge.tone === 'appr' ? P.amber : P.sky,
              background: alpha(badge.tone === 'appr' ? P.amber : P.sky, 0.14),
              border: `1px solid ${alpha(badge.tone === 'appr' ? P.amber : P.sky, 0.38)}`
            }}
          >
            {badge.text}
          </span>
        ) : (
          time && <span className="shrink-0" style={{ ...mono, fontSize: 9.5, color: V.faint }}>{time}</span>
        )}
      </div>
      <div className="flex min-w-0 items-center overflow-hidden" style={{ gap: 4 }}>
        {hosts}
      </div>
    </div>
  )
}

function GroupLabel({ text, count }: { text: string; count: number }) {
  return (
    <div
      className="flex items-center justify-between"
      style={{ padding: '6px 6px 4px', fontSize: 10, fontWeight: 600, color: V.faint, letterSpacing: '0.03em' }}
    >
      <span>{text}</span>
      <span>{count}</span>
    </div>
  )
}

/** 顶部主机绑定条上的胶囊 */
function HbChip({ name, more = false }: { name: string; more?: boolean }) {
  if (more) {
    return (
      <span
        className="inline-flex shrink-0 items-center"
        style={{
          ...mono,
          height: 20,
          padding: '0 6px',
          borderRadius: 4,
          fontSize: 10,
          color: P.sky,
          background: alpha(P.sky, 0.1),
          border: `1px solid ${alpha(P.sky, 0.38)}`
        }}
      >
        {name}
      </span>
    )
  }
  return (
    <span
      className="inline-flex min-w-0 items-center"
      style={{
        height: 20,
        padding: '0 5px 0 6px',
        borderRadius: 4,
        gap: 4,
        maxWidth: 122,
        background: V.win,
        border: `1px solid ${V.border}`,
        color: V.fg
      }}
    >
      <span className="shrink-0 rounded-full" style={{ width: 5.5, height: 5.5, background: P.magenta }} />
      <span className="truncate" style={{ ...mono, fontSize: 10.5, fontWeight: 500 }}>{name}</span>
      <span className="flex shrink-0 items-center justify-center" style={{ width: 13, height: 13, color: V.faint, fontSize: 11, lineHeight: 1 }}>×</span>
    </span>
  )
}

/** 命令卡上的多主机归属小标 */
function HostBadge({ label, tone }: { label: string; tone: 'h0' | 'h1' | 'h2' | 'local' }) {
  if (tone === 'local') {
    return (
      <span
        className="inline-flex shrink-0 items-center"
        style={{
          height: 16,
          padding: '0 5px',
          borderRadius: 3.5,
          fontSize: 9.5,
          fontWeight: 500,
          color: P.sky,
          background: alpha(P.sky, 0.12),
          border: `1px solid ${alpha(P.sky, 0.32)}`
        }}
      >
        {label}
      </span>
    )
  }
  const dot = tone === 'h0' ? P.teal : tone === 'h1' ? P.sky : VIOLET
  return (
    <span
      className="inline-flex shrink-0 items-center"
      style={{
        ...mono,
        height: 16,
        padding: '0 5px',
        borderRadius: 3.5,
        gap: 3.5,
        fontSize: 9.5,
        fontWeight: 500,
        background: V.win,
        border: `1px solid ${V.border}`,
        color: V.soft
      }}
    >
      <span className="shrink-0 rounded-full" style={{ width: 4.5, height: 4.5, background: dot }} />
      {label}
    </span>
  )
}

/** 命令卡：头部状态 + 归属徽标 + 命令行 + 行数 + 折叠箭头；open 时展开输出 */
function CmdCard({
  tone,
  host,
  line,
  meta,
  open = false,
  children
}: {
  tone: 'h0' | 'h1' | 'h2' | 'local'
  host: string
  line: ReactNode
  meta: string
  open?: boolean
  children?: ReactNode
}) {
  return (
    <div style={{ background: V.surface, border: `1px solid ${V.subtle}`, borderRadius: 5, overflow: 'hidden' }}>
      <div className="flex items-center" style={{ height: 26, padding: '0 7px', gap: 6 }}>
        <Icon icon={CircleCheck} size={12} color={P.green} />
        <HostBadge label={host} tone={tone} />
        <span className="min-w-0 flex-1 truncate" style={{ ...mono, fontSize: 11, color: V.soft }}>
          {line}
        </span>
        <span className="shrink-0" style={{ ...mono, fontSize: 10, color: V.faint }}>{meta}</span>
        <span style={{ color: V.faint, transform: open ? 'rotate(90deg)' : undefined, display: 'flex' }}>
          <Icon icon={ChevronRight} size={11} />
        </span>
      </div>
      {open && (
        <div style={{ borderTop: `1px solid ${V.subtle}`, background: V.recessed, padding: '6px 8px' }}>
          {children}
        </div>
      )}
    </div>
  )
}

const cmdFull: CSSProperties = {
  ...mono,
  fontSize: 10.5,
  lineHeight: 1.44,
  color: V.fg,
  wordBreak: 'break-all',
  marginBottom: 5,
  paddingBottom: 5,
  borderBottom: `1px dashed ${V.border}`
}
const cmdOut: CSSProperties = {
  ...mono,
  fontSize: 10.5,
  lineHeight: 1.42,
  color: V.idle,
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-all'
}
const pr: CSSProperties = { color: V.faint, marginRight: 3 }

export function AgentPanel({ lang }: { lang: Language }) {
  const zh = lang === 'zh'
  const S = zh
    ? {
        sessions: '会话',
        newChat: '发起新会话',
        search: '搜索会话标题或主机名…',
        fAll: '全部',
        fActive: '进行中',
        fCurrent: '当前终端',
        gRunning: '进行中',
        gPinned: '置顶',
        gToday: '今天',
        gEarlier: '更早',
        appr: '待审批',
        ask: '待选主机',
        waitBind: '等待绑定主机…',
        noHost: '无绑定主机 · 纯对话',
        footActive: '4 台活跃会话',
        footNote: '独立于终端 Tab',
        c2: '批量轮换 Nginx SSL 证书',
        c1: '排查生产 Web 集群 502 超时',
        c3: '检查生产节点磁盘与慢查询',
        c4: '编写 Docker Compose 多阶段构建',
        c5: '核对灾备库主从复制延迟',
        yesterday: '昨日',
        hostAdd: '主机',
        user: '同时查下 `web-prod-01`、`web-prod-02` 的 Nginx 502 错误日志和 `db-prod-01` 活跃连接数，顺便对照下本机 `deploy/nginx.conf`',
        think: '思考过程',
        thinkMeta: '· 跨 3 台主机并行采集',
        local: '本机',
        readLocal: '读取 ./deploy/nginx.conf（upstream 配置）',
        reply1Lead: '多机对比定位完成：',
        reply1: '仅 `web-prod-01` 发生配置漂移，数据库与 `web-prod-02` 均健康。',
        thHost: '主机',
        thPort: '上游端口',
        thErr: 'Nginx 报错',
        thVerdict: '结论',
        old: '8080 (旧)',
        refused: '111 拒连',
        needSync: '需同步配置',
        ample: '连接充裕',
        ok: '正常',
        reply2: '需要我把本机 `deploy/nginx.conf` 上传覆盖到 `web-prod-01` 并重载 Nginx 吗？',
        composer: '向 3 台主机提问（web-prod-01 等）…',
        manual: '手动'
      }
    : {
        sessions: 'Sessions',
        newChat: 'New chat',
        search: 'Search chats or host names…',
        fAll: 'All',
        fActive: 'Active',
        fCurrent: 'This terminal',
        gRunning: 'Running',
        gPinned: 'Pinned',
        gToday: 'Today',
        gEarlier: 'Earlier',
        appr: 'Approval',
        ask: 'Pick hosts',
        waitBind: 'Awaiting hosts…',
        noHost: 'No hosts · chat only',
        footActive: '4 active chats',
        footNote: 'Independent of tabs',
        c2: 'Rotate Nginx SSL certs in bulk',
        c1: 'Debug prod web cluster 502 timeouts',
        c3: 'Check prod disk & slow queries',
        c4: 'Write a multi-stage Docker Compose',
        c5: 'Verify DR replica lag',
        yesterday: 'Yesterday',
        hostAdd: 'Hosts',
        user: 'Check the Nginx 502 error logs on `web-prod-01` and `web-prod-02` plus active connections on `db-prod-01`, and compare with local `deploy/nginx.conf`',
        think: 'Thinking',
        thinkMeta: '· parallel across 3 hosts',
        local: 'Local',
        readLocal: 'Read ./deploy/nginx.conf (upstream block)',
        reply1Lead: 'Cross-host comparison done: ',
        reply1: 'only `web-prod-01` drifted; the database and `web-prod-02` are healthy.',
        thHost: 'Host',
        thPort: 'Upstream',
        thErr: 'Nginx errors',
        thVerdict: 'Verdict',
        old: '8080 (old)',
        refused: '111 refused',
        needSync: 'needs sync',
        ample: 'ample',
        ok: 'OK',
        reply2: 'Want me to upload local `deploy/nginx.conf` to `web-prod-01` and reload Nginx?',
        composer: 'Ask 3 hosts (web-prod-01, …)…',
        manual: 'Manual'
      }

  const cmdLine = (
    <>
      <span style={pr}>$</span>tail -n 20 /var/log/nginx/error.log &amp;&amp; ss -tlnp | grep 808
    </>
  )

  return (
    <div className="flex h-full w-full" style={{ background: V.win, fontFamily: UI_FONT, color: V.soft }}>
      {/* ── 左：类 Gemini 会话管理栏（232px） ── */}
      <aside className="flex h-full shrink-0 flex-col" style={{ width: 232, background: V.rail, borderRight: `1px solid ${V.border}` }}>
        <div className="flex shrink-0 items-center" style={{ height: 36, padding: '0 8px 0 10px', gap: 6, borderBottom: `1px solid ${V.subtle}` }}>
          <IconBtn icon={PanelLeft} />
          <div className="flex flex-1 items-center" style={{ gap: 6, fontSize: 12, fontWeight: 600, color: V.fg }}>
            <span>{S.sessions}</span>
            <span className="inline-flex items-center" style={{ ...mono, fontSize: 10, color: V.faint, background: V.surface, borderRadius: 4, padding: '0 5px', height: 16 }}>5</span>
          </div>
          <IconBtn icon={Pin} size={13} on />
        </div>

        <div className="flex shrink-0 flex-col" style={{ padding: '8px 8px 6px', gap: 6, borderBottom: `1px solid ${V.subtle}` }}>
          <div className="flex w-full items-center" style={{ height: 30, padding: '0 10px', borderRadius: 7, gap: 7, background: V.surface, border: `1px solid ${V.borderStrong}`, color: V.fg, fontSize: 12, fontWeight: 500 }}>
            <Icon icon={Plus} size={14} color={P.teal} />
            <span>{S.newChat}</span>
            <span className="ml-auto inline-flex items-center" style={{ ...mono, fontSize: 9.5, color: V.faint, background: V.rail, border: `1px solid ${V.border}`, padding: '0 4px', borderRadius: 3, height: 16 }}>⌘N</span>
          </div>
          <div className="flex w-full items-center" style={{ height: 26, padding: '0 7px', borderRadius: 6, gap: 5, background: V.surface, border: `1px solid ${V.subtle}` }}>
            <Icon icon={Search} size={12} color={V.faint} />
            <span className="truncate" style={{ fontSize: 11.5, color: V.faint }}>{S.search}</span>
          </div>
          <div className="flex" style={{ gap: 4 }}>
            <span className="flex flex-1 items-center justify-center" style={{ height: 20, borderRadius: 4, fontSize: 10.5, fontWeight: 500, background: V.selected, border: `1px solid ${V.borderStrong}`, color: V.fg }}>{S.fAll}</span>
            <span className="flex flex-1 items-center justify-center" style={{ height: 20, borderRadius: 4, gap: 4, fontSize: 10.5, color: V.idle }}>
              <span className="rounded-full" style={{ width: 5, height: 5, background: P.teal }} />
              {S.fActive}
            </span>
            <span className="flex flex-1 items-center justify-center" style={{ height: 20, borderRadius: 4, fontSize: 10.5, color: V.idle }}>{S.fCurrent}</span>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden" style={{ padding: '6px 6px 10px' }}>
          <GroupLabel text={S.gRunning} count={1} />
          <ConvItem
            conv={{
              status: 'appr',
              title: S.c2,
              badge: { text: S.appr, tone: 'appr' },
              hosts: (
                <>
                  <HostChipXs name="web-prod-01" />
                  <HostChipXs name="web-prod-02" />
                </>
              )
            }}
          />
          <GroupLabel text={S.gPinned} count={1} />
          <ConvItem
            conv={{
              active: true,
              title: S.c1,
              time: '14:32',
              hosts: (
                <>
                  <HostChipXs name="web-prod-01" active />
                  <HostChipXs name="web-prod-02" active />
                  <HostChipXs name="+1" more />
                </>
              )
            }}
          />
          <GroupLabel text={S.gToday} count={2} />
          <ConvItem
            conv={{
              status: 'ask',
              title: S.c3,
              badge: { text: S.ask, tone: 'ask' },
              hosts: <HostChipXs name={S.waitBind} none />
            }}
          />
          <ConvItem
            conv={{
              title: S.c4,
              time: '11:05',
              hosts: <HostChipXs name={S.noHost} none />
            }}
          />
          <GroupLabel text={S.gEarlier} count={1} />
          <ConvItem
            conv={{
              title: S.c5,
              time: S.yesterday,
              hosts: (
                <>
                  <HostChipXs name="db-prod-01" />
                  <HostChipXs name="db-backup-02" online={false} />
                </>
              )
            }}
          />
        </div>

        <div className="flex shrink-0 items-center justify-between" style={{ height: 30, padding: '0 10px', borderTop: `1px solid ${V.subtle}`, fontSize: 10.5, color: V.faint }}>
          <span className="inline-flex items-center" style={{ ...mono, fontSize: 10, gap: 5 }}>
            <span className="rounded-full" style={{ width: 5, height: 5, background: P.magenta }} />
            {S.footActive}
          </span>
          <span>{S.footNote}</span>
        </div>
      </aside>

      {/* ── 右：主对话区 ── */}
      <main className="flex h-full min-w-0 flex-1 flex-col" style={{ background: V.win }}>
        {/* 顶栏 36px */}
        <div className="flex shrink-0 items-center" style={{ height: 36, padding: '0 8px', gap: 5, borderBottom: `1px solid ${V.border}` }}>
          <IconBtn icon={PanelLeft} size={15} on />
          <div className="flex min-w-0 flex-1 items-center" style={{ gap: 6 }}>
            <Icon icon={Sparkles} size={14} color={P.teal} />
            <span className="truncate" style={{ fontSize: 12.5, fontWeight: 600, color: V.fg }}>{S.c1}</span>
          </div>
          <IconBtn icon={Plus} />
          <IconBtn icon={ChevronRight} />
        </div>

        {/* 多主机上下文绑定条 28px */}
        <div className="flex shrink-0 items-center" style={{ minHeight: 28, padding: '3px 8px', gap: 5, background: V.surface, borderBottom: `1px solid ${V.border}` }}>
          <div className="flex min-w-0 flex-1 items-center overflow-hidden" style={{ gap: 4 }}>
            <HbChip name="web-prod-01" />
            <HbChip name="web-prod-02" />
            <HbChip name="+1" more />
          </div>
          <span className="inline-flex shrink-0 items-center" style={{ height: 20, padding: '0 6px', borderRadius: 4, gap: 3, border: `1px dashed ${V.borderStrong}`, color: V.idle, fontSize: 10.5 }}>
            <Icon icon={Plus} size={11} />
            {S.hostAdd}
          </span>
        </div>

        {/* 消息流 */}
        <div className="min-h-0 flex-1 overflow-hidden" style={{ padding: '10px 11px 14px' }}>
          {/* 用户消息：左蓝边凹陷块（非右对齐气泡） */}
          <div style={{ background: V.surface, borderLeft: `2px solid ${P.blue}`, borderRadius: '0 6px 6px 0', padding: '6px 9px', fontSize: 12.5, lineHeight: 1.48, color: V.fg }}>
            {inline(S.user, inlineCode)}
          </div>

          {/* 执行轨迹 */}
          <div className="flex flex-col" style={{ marginTop: 5, paddingLeft: 8, borderLeft: `1px solid ${V.railLine}`, gap: 3 }}>
            <div className="flex items-center" style={{ height: 21, gap: 5, fontSize: 11, color: V.idle }}>
              <Icon icon={ChevronRight} size={11} />
              <span>{S.think}</span>
              <span style={{ ...mono, fontSize: 10, color: V.faint }}>{S.thinkMeta}</span>
            </div>

            <CmdCard tone="h0" host="web-prod-01" line={cmdLine} meta="14L" open>
              <div style={cmdFull}>@web-prod-01 $ tail -n 20 /var/log/nginx/error.log &amp;&amp; ss -tlnp | grep 808</div>
              <div style={cmdOut}>
                14:28:01 <span style={{ color: P.coral }}>[error]</span> connect() failed (111: Connection refused) upstream: "http://127.0.0.1:8080/v1/jobs"{'\n'}LISTEN 0 4096 127.0.0.1:<span style={{ color: P.green }}>8081</span> users:(("api-server",pid=2840))
              </div>
            </CmdCard>

            <CmdCard tone="h1" host="web-prod-02" line={cmdLine} meta="3L" />
            <CmdCard
              tone="h2"
              host="db-prod-01"
              line={<><span style={pr}>$</span>psql -tAc "SELECT state, count(*) FROM pg_stat_activity GROUP BY 1"</>}
              meta="3L"
            />
            <CmdCard tone="local" host={S.local} line={S.readLocal} meta="32L" />
          </div>

          {/* 助手回复 + 多主机对比表 */}
          <div style={{ marginTop: 6, fontSize: 12.5, lineHeight: 1.52, color: V.fg }}>
            <p style={{ marginBottom: 5 }}>
              <strong style={{ fontWeight: 600 }}>{S.reply1Lead}</strong>
              {inline(S.reply1, inlineCode)}
            </p>
            <table style={{ width: '100%', borderCollapse: 'collapse', margin: '6px 0', fontSize: 11, border: `1px solid ${V.border}`, borderRadius: 5, overflow: 'hidden' }}>
              <thead>
                <tr>
                  {[S.thHost, S.thPort, S.thErr, S.thVerdict].map((h) => (
                    <th key={h} style={{ padding: '4px 7px', textAlign: 'left', borderBottom: `1px solid ${V.subtle}`, background: V.surface, color: V.idle, fontWeight: 500, fontSize: 10 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={td}>web-prod-01</td>
                  <td style={td}>{S.old}</td>
                  <td style={{ ...td, color: P.coral }}>{S.refused}</td>
                  <td style={{ ...td, color: P.coral }}>{S.needSync}</td>
                </tr>
                <tr>
                  <td style={td}>web-prod-02</td>
                  <td style={td}>8081</td>
                  <td style={{ ...td, color: P.green }}>0</td>
                  <td style={{ ...td, color: P.green }}>{S.ok}</td>
                </tr>
                <tr>
                  <td style={{ ...td, borderBottom: 'none' }}>db-prod-01</td>
                  <td style={{ ...td, borderBottom: 'none' }}>active 18</td>
                  <td style={{ ...td, borderBottom: 'none', color: P.green }}>{S.ample}</td>
                  <td style={{ ...td, borderBottom: 'none', color: P.green }}>{S.ok}</td>
                </tr>
              </tbody>
            </table>
            <p>{inline(S.reply2, inlineCode)}</p>
          </div>

          <div className="flex items-center" style={{ ...mono, marginTop: 4, height: 18, gap: 6, fontSize: 10, color: V.faint }}>
            <span>claude-sonnet-4.5</span>
            <span>·</span>
            <span>58.4 tok/s</span>
          </div>
        </div>

        {/* 紧凑输入卡 */}
        <div className="shrink-0" style={{ padding: '0 9px 9px' }}>
          <div className="flex flex-col" style={{ background: V.surface, border: `1px solid ${V.border}`, borderRadius: 8, padding: '6px 7px 5px', gap: 5 }}>
            <div style={{ minHeight: 34, padding: '2px 3px', fontSize: 12.5, lineHeight: 1.44, color: V.faint }}>{S.composer}</div>
            <div className="flex items-center" style={{ height: 24, gap: 2 }}>
              <span className="inline-flex items-center" style={{ height: 22, padding: '0 5px', borderRadius: 4, gap: 3, fontSize: 11, color: V.idle }}>
                <Icon icon={ShieldCheck} size={12} color={P.teal} />
                {S.manual}
                <Icon icon={ChevronDown} size={10} />
              </span>
              <span style={{ width: 1, height: 12, background: V.border, margin: '0 2px' }} />
              <span className="inline-flex min-w-0 items-center" style={{ height: 22, padding: '0 5px', borderRadius: 4, gap: 3, fontSize: 11, color: V.idle, maxWidth: 165 }}>
                <span className="truncate">claude-sonnet-4.5</span>
                <Icon icon={ChevronDown} size={10} />
              </span>
              <span className="inline-flex shrink-0 items-center" style={{ ...mono, height: 22, padding: '0 5px', borderRadius: 4, gap: 3, fontSize: 10.5, color: V.idle }}>
                <Icon icon={Brain} size={11} />
                med
                <Icon icon={ChevronDown} size={10} />
              </span>
              <span className="ml-auto flex shrink-0 items-center justify-center rounded-full" style={{ width: 22, height: 22, background: P.blue, color: '#fff' }}>
                <Icon icon={ArrowUp} size={12} />
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

const td: CSSProperties = {
  ...mono,
  padding: '4px 7px',
  textAlign: 'left',
  borderBottom: `1px solid ${V.subtle}`,
  fontSize: 10.5,
  color: V.soft
}
