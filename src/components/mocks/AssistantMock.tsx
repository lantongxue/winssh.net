// AI 助手章节：Agent 面板 V2（多主机 · Gemini 侧栏），按真实像素复刻。
import { useLanguage } from '../../i18n/LanguageContext'
import { AgentPanel } from './winssh/Agent'
import { Scaled } from './winssh/Scale'

export function AssistantMock() {
  const { t, lang } = useLanguage()
  return (
    <Scaled width={640} height={730} maxScale={1} label={t.features.chapters.assistant.title} className="border border-rule-strong">
      <AgentPanel lang={lang} />
    </Scaled>
  )
}
