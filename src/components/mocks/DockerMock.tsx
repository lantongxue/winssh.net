// Docker 章节：中央容器详情（日志页）+ 右栏容器列表。
import { useLanguage } from '../../i18n/LanguageContext'
import { TitleBar } from './winssh/chrome'
import { DockerDetail, DockerList } from './winssh/Docker'
import { Scaled } from './winssh/Scale'
import { C } from './winssh/tokens'

export function DockerMock() {
  const { t, lang } = useLanguage()
  return (
    <Scaled width={1040} height={620} maxScale={1} label={t.whatsNew.dockerAlt} className="border border-rule-strong">
      <div className="flex h-full flex-col">
        <TitleBar lang={lang} />
        <div className="flex min-h-0 flex-1">
          <div className="min-w-0 flex-1">
            <DockerDetail lang={lang} />
          </div>
          <div className="shrink-0" style={{ borderLeft: `1px solid ${C.border}` }}>
            <DockerList lang={lang} />
          </div>
        </div>
      </div>
    </Scaled>
  )
}
