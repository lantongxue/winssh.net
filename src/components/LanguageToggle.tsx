import { useLanguage } from '../i18n/LanguageContext'

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
      aria-label={t.nav.language}
      title={t.nav.language}
      className="flex h-11 items-center gap-1.5 px-2 font-mono text-xs text-ink-dim transition-colors hover:text-signal"
    >
      <span className={lang === 'zh' ? 'text-ink-strong' : ''}>中</span>
      <span className="text-tick">/</span>
      <span className={lang === 'en' ? 'text-ink-strong' : ''}>EN</span>
    </button>
  )
}
