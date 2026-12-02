// 终端章节：按应用源码复刻的会话窗格（信息栏 + 网格 + 状态栏），下方配色切换器
// 可在应用内置配色之间切换，默认「跟随主题」（VS Code Dark+）。
import { useState } from 'react'
import { SCHEMES, type Scheme } from '../../content/schemes'
import { useLanguage } from '../../i18n/LanguageContext'
import { TitleBar } from './winssh/chrome'
import { Scaled } from './winssh/Scale'
import { SessionInfoBar, SessionStatusBar, TerminalGrid, demoScript, type TermScheme } from './winssh/Terminal'
import { TERM_DEFAULT } from './winssh/tokens'

const SCRIPT = demoScript()

export function TerminalMock() {
  const { t, lang } = useLanguage()
  const themeOption: Scheme = {
    id: 'theme',
    name: lang === 'zh' ? '跟随主题' : 'Follow theme',
    background: TERM_DEFAULT.background,
    foreground: TERM_DEFAULT.foreground,
    cursor: TERM_DEFAULT.cursor,
    ansi: [...TERM_DEFAULT.ansi]
  }
  const options = [themeOption, ...SCHEMES]
  const [scheme, setScheme] = useState<Scheme>(themeOption)
  const term: TermScheme = { background: scheme.background, foreground: scheme.foreground, cursor: scheme.cursor ?? scheme.foreground, ansi: scheme.ansi }

  return (
    <div>
      <Scaled width={900} height={540} maxScale={1} label={t.overview.alt} className="border border-rule-strong">
        <div className="flex h-full flex-col">
          <TitleBar lang={lang} />
          <SessionInfoBar lang={lang} scheme={term} />
          <TerminalGrid scheme={term} lines={SCRIPT} blink />
          <SessionStatusBar />
        </div>
      </Scaled>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4 text-xs">
          <span className="font-medium text-slate-300">{t.features.schemeLabel}</span>
          <span className="text-slate-500">{t.features.schemeHint}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map((item) => {
            const active = item.id === scheme.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScheme(item)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-lg border py-1.5 pl-1.5 pr-2.5 text-xs transition-colors ${
                  active
                    ? 'border-sky-400/50 bg-sky-400/10 text-white'
                    : 'border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-slate-200'
                }`}
              >
                <span
                  aria-hidden
                  className="flex size-5 items-center justify-center gap-[2px] rounded ring-1 ring-white/10"
                  style={{ background: item.background }}
                >
                  {[1, 2, 4].map((color) => (
                    <span key={color} className="size-[3px] rounded-full" style={{ background: item.ansi[color] }} />
                  ))}
                </span>
                {item.name}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
