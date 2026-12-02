// 保险箱章节：独立窗口（标题栏 + 头部 + 左栏分类/分组 + 右主区卡片）。
import { useLanguage } from '../../i18n/LanguageContext'
import { Scaled } from './winssh/Scale'
import { VaultWindow } from './winssh/Vault'

export function VaultMock() {
  const { t, lang } = useLanguage()
  return (
    <Scaled width={1040} height={720} maxScale={1} label={t.whatsNew.vault.alt} className="border border-rule-strong">
      <VaultWindow lang={lang} />
    </Scaled>
  )
}
