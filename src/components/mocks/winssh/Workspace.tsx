// 完整应用窗口（ui/workspace.rs）：标题栏 34 + 左活动栏 48 + 主机目录 300 +
// 中央区 + 右栏 380 + 右活动栏 48。两种状态：终端会话（监控 + SFTP）与 Docker。
// 按真实像素搭版，交给 Scaled 等比缩放到容器。
import { Terminal, X } from 'lucide-react'
import type { Language } from '../../../i18n/LanguageContext'
import { ActivityBar, DockerIcon, SessionActivityBar, TitleBar } from './chrome'
import { DockerDetail, DockerList } from './Docker'
import { HostExplorer } from './Hosts'
import { MonitorPanel } from './Monitor'
import { SftpPanel } from './Sftp'
import { SessionInfoBar, SessionStatusBar, TerminalGrid, demoScript } from './Terminal'
import { C, P, UI_FONT } from './tokens'

export type WorkspaceState = 'terminal' | 'docker'

/** 中央页签条：30px，chrome 底，活动页签升起为内容底色 + 两侧描边 */
function TabBar({ state }: { state: WorkspaceState }) {
  return (
    <div className="flex shrink-0 items-end" style={{ height: 30, background: C.chrome, borderBottom: `1px solid ${C.border}`, paddingLeft: 8 }}>
      <span
        className="flex items-center rounded-t-md"
        style={{ height: 29, gap: 6, paddingLeft: 12, paddingRight: 8, background: C.bg, borderLeft: `1px solid ${C.border}`, borderRight: `1px solid ${C.border}`, borderTop: `1px solid ${C.border}`, color: C.fg, fontSize: 12 }}
      >
        {state === 'docker' ? <DockerIcon size={13} className="shrink-0" /> : <Terminal size={13} style={{ color: P.teal }} />}
        <span className="max-w-[180px] truncate">{state === 'docker' ? 'demo-redis' : 'demo-web-01'}</span>
        <span className="flex items-center justify-center rounded" style={{ width: 16, height: 16, color: C.idle }}><X size={11} /></span>
      </span>
    </div>
  )
}

export function Workspace({ lang, state = 'terminal' }: { lang: Language; state?: WorkspaceState }) {
  return (
    <div className="flex h-full w-full flex-col" style={{ background: C.bg, color: C.fg, fontFamily: UI_FONT }}>
      <TitleBar lang={lang} />
      <div className="flex min-h-0 flex-1">
        <ActivityBar active={0} />
        <div className="shrink-0" style={{ borderRight: `1px solid ${C.border}` }}>
          <HostExplorer lang={lang} />
        </div>
        {/* 中央区 */}
        <div className="flex min-w-0 flex-1 flex-col">
          <TabBar state={state} />
          {state === 'terminal' ? (
            <>
              <SessionInfoBar lang={lang} sftpActive monitorActive />
              <TerminalGrid lines={demoScript()} />
              <SessionStatusBar />
              <div className="shrink-0" style={{ height: 303, borderTop: `1px solid ${C.border}` }}>
                <SftpPanel lang={lang} />
              </div>
            </>
          ) : (
            <DockerDetail lang={lang} />
          )}
        </div>
        {/* 右栏 */}
        <div className="flex shrink-0 flex-col" style={{ width: 380, borderLeft: `1px solid ${C.border}`, background: C.bg }}>
          {state === 'terminal' ? <MonitorPanel lang={lang} /> : <DockerList lang={lang} />}
        </div>
        <SessionActivityBar active={state === 'docker' ? 1 : 0} />
      </div>
    </div>
  )
}
