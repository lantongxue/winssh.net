import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { WorkspaceMock } from './mocks/WorkspaceMock'
import { Brackets, FigLabel, Section } from './ui'

// 图钉在复刻工作台上的位置（占整张图的百分比），顺序与 translations 里的 overview.pins 一一对应。
// 每个图钉落在对应面板的空白处，不压住文字。
const PINS = [
  { x: 11, y: 26 }, // 主机列表
  { x: 48, y: 40 }, // 终端
  { x: 86, y: 20 }, // 资源监控
  { x: 97.5, y: 30 }, // 右侧会话侧栏
  { x: 40, y: 88 } // SFTP 双栏
]

export function Overview() {
  const { t } = useLanguage()
  const [active, setActive] = useState<number | null>(null)

  return (
    <Section className="pt-10! sm:pb-14!">
      <FigLabel n="01">{t.overview.fig}</FigLabel>

      <div data-block data-block-dir="y" className="relative mt-5">
        <WorkspaceMock state="terminal" label={t.overview.alt} />
        <Brackets />
        {PINS.map((pin, index) => (
          <span
            key={index}
            aria-hidden
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            className={`absolute flex size-5 -translate-x-1/2 -translate-y-1/2 animate-pin cursor-default items-center justify-center rounded-full bg-signal font-mono text-[10px] font-bold text-signal-ink transition-transform duration-200 sm:size-7 sm:text-[13px] ${
              active === index ? 'scale-125' : ''
            }`}
            style={{ left: `${pin.x}%`, top: `${pin.y}%`, animationDelay: `${index * 0.4}s` }}
          >
            {index + 1}
          </span>
        ))}
      </div>

      <ol className="mt-8 grid gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
        {t.overview.pins.map((pin, index) => (
          <li
            key={pin.title}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            data-block="soft"
            className="relative flex gap-3"
          >
            <span
              className={`flex size-[22px] shrink-0 items-center justify-center rounded-full border border-signal font-mono text-xs transition-colors duration-200 ${
                active === index ? 'bg-signal text-signal-ink' : 'text-signal'
              }`}
            >
              {index + 1}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-medium text-ink-strong">
                {pin.title}
                {pin.badge && (
                  <span className="border border-signal px-1.5 py-px font-mono text-[11px] font-normal text-signal">
                    {pin.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-pretty text-[13px] leading-[1.65] text-ink-dim">{pin.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
