import { useLanguage } from '../i18n/LanguageContext'
import type { Platform } from '../lib/github'
import { FigLabel, Heading, OsIcon, Section } from './ui'

const GPU_APIS: { platform: Platform; name: string; api: string }[] = [
  { platform: 'macos', name: 'macOS', api: 'Metal' },
  { platform: 'windows', name: 'Windows', api: 'DirectX' },
  { platform: 'linux', name: 'Linux', api: 'Vulkan' }
]

const STACK = ['Rust', 'GPUI', 'alacritty_terminal', 'russh', 'Tokio', 'SQLite']

const MARKS = [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]

export function Performance() {
  const { t } = useLanguage()

  return (
    <Section id="performance" flush>
      <div
        data-block
        className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <Heading>{t.performance.title}</Heading>
        <FigLabel n="03">{t.performance.fig}</FigLabel>
      </div>
      <p
        data-block="soft"
        className="relative mt-5 max-w-2xl text-pretty text-[15px] leading-[1.8] text-ink-dim"
      >
        {t.performance.desc}
      </p>

      {/* 一秒的标尺：最左边那一格橙色就是一帧 */}
      <div data-block className="relative mt-10">
        <div className="h-[30px] font-mono text-xs text-signal">{t.performance.frameLabel}</div>
        <div aria-hidden className="frame-ruler relative h-16 overflow-hidden border-x border-tick">
          <span className="absolute inset-y-0 left-0 w-[0.8333%] bg-signal" />
          <span className="absolute inset-y-0 left-0 w-px animate-playhead bg-signal" />
        </div>
        <div
          aria-hidden
          className="mt-2 flex justify-between font-mono text-[11px] text-ink-dim"
        >
          {MARKS.map((mark, index) => (
            <span key={mark} className={index % 2 === 1 ? 'hidden sm:inline' : undefined}>
              {mark === 1000 ? '1000 ms' : mark}
            </span>
          ))}
        </div>
      </div>

      <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-3">
        {t.performance.stats.map((stat) => (
          <div key={stat.value} data-block="soft" className="relative flex flex-col-reverse gap-2">
            <dt className="text-pretty text-sm text-ink-dim">{stat.label}</dt>
            <dd className="text-[2.75rem] font-medium leading-[1.1] tracking-[-0.02em] text-ink-strong sm:text-[3.5rem]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="-mx-5 mt-14 grid gap-px border-y border-rule bg-rule sm:-mx-8 lg:grid-cols-[3fr_2fr]">
        <div data-block="soft" className="relative bg-sheet px-5 py-7 sm:px-8">
          <h3 className="font-mono text-[11px] text-ink-dim">{t.performance.gpuTitle}</h3>
          <div className="mt-5 grid grid-cols-3 gap-4">
            {GPU_APIS.map((item) => (
              <div key={item.platform}>
                <div className="text-xl font-medium text-ink-strong sm:text-[1.75rem]">
                  {item.api}
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[13px] text-ink-dim">
                  <OsIcon platform={item.platform} className="size-3.5" />
                  {item.name}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div data-block="soft" className="relative flex flex-col bg-sheet px-5 py-7 sm:px-8">
          <h3 className="font-mono text-[11px] text-ink-dim">{t.performance.stackTitle}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {STACK.map((item) => (
              <li
                key={item}
                className="border border-rule-strong px-2.5 py-1 font-mono text-xs text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-6 text-pretty text-[13px] leading-relaxed text-ink-dim">
            {t.performance.fpsTip}
          </p>
        </div>
      </div>
    </Section>
  )
}
