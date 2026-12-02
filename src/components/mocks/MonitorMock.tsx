// 监控章节：右栏资源监控面板（380px 宽，按真实像素复刻）。
import { useLanguage } from '../../i18n/LanguageContext'
import { MonitorPanel } from './winssh/Monitor'
import { Scaled } from './winssh/Scale'

export function MonitorMock() {
  const { t, lang } = useLanguage()
  return (
    <Scaled width={380} height={680} maxScale={1} label={t.features.chapters.monitor.title} className="border border-rule-strong">
      <MonitorPanel lang={lang} />
    </Scaled>
  )
}
