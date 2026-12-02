// 会话组章节：SSH 会话组 + 命令广播工作区（按真实像素复刻）。
import { useLanguage } from '../../i18n/LanguageContext'
import { Scaled } from './winssh/Scale'
import { SessionGroupPanel } from './winssh/SessionGroup'

export function SessionGroupMock() {
  const { t, lang } = useLanguage()
  return (
    <Scaled width={900} height={580} maxScale={1} label={t.features.chapters.group.title} className="border border-rule-strong">
      <SessionGroupPanel lang={lang} />
    </Scaled>
  )
}
