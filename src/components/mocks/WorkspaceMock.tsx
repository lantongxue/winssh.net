// 完整工作台：按应用真实像素（1680×999）搭版，等比缩放到容器宽度。
// 总览用终端状态，「新特性」用 Docker 状态。
import { useLanguage } from '../../i18n/LanguageContext'
import { Scaled } from './winssh/Scale'
import { Workspace, type WorkspaceState } from './winssh/Workspace'

export function WorkspaceMock({ state = 'terminal', label }: { state?: WorkspaceState; label: string }) {
  const { lang } = useLanguage()
  return (
    <Scaled width={1680} height={999} label={label} className="border border-rule-strong">
      <Workspace lang={lang} state={state} />
    </Scaled>
  )
}
