import type { ReactNode } from 'react'
import { SCHEMES } from '../content/schemes'
import { screenshots } from '../content/screenshots'
import { fmt } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'
import { Brackets, FigLabel, Heading, Section } from './ui'

function Rows({ rows, labelWidth }: { rows: { label: string; value: string }[]; labelWidth: string }) {
  return (
    <dl className="text-sm">
      {rows.map((row) => (
        <div key={row.label} className="flex gap-4 border-t border-rule py-3 last:border-b">
          <dt className={`shrink-0 font-mono text-xs leading-6 text-ink-dim ${labelWidth}`}>
            {row.label}
          </dt>
          <dd className="leading-6 text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function Plate({
  label,
  title,
  desc,
  children
}: {
  label: string
  title: string
  desc: string
  children: ReactNode
}) {
  return (
    <div
      data-block="soft"
      className="relative flex min-h-80 flex-col bg-sheet px-5 pb-8 pt-7 sm:px-8"
    >
      <span className="font-mono text-[11px] tracking-[0.08em] text-signal">{label}</span>
      <h3 className="mt-2.5 text-xl font-medium leading-snug text-ink-strong">{title}</h3>
      <p className="mt-2.5 text-pretty text-sm leading-[1.75] text-ink-dim">{desc}</p>
      <div className="mt-auto pt-6">{children}</div>
    </div>
  )
}

export function WhatsNew() {
  const { t, lang } = useLanguage()
  const docker = screenshots.whatsNew.docker[lang]
  const vault = screenshots.whatsNew.vault[lang]

  return (
    <Section id="new" flush>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-10">
        <div data-block className="relative min-w-0 flex-[5_1_23rem]">
          <FigLabel n="02">{t.whatsNew.fig}</FigLabel>
          <Heading className="mt-4">{t.whatsNew.title}</Heading>
          <p className="mb-6 mt-4 text-pretty text-[15px] leading-[1.8] text-ink-dim">
            {t.whatsNew.desc}
          </p>
          <Rows rows={t.whatsNew.rows} labelWidth="w-[5.25rem]" />
        </div>
        <div data-block data-block-dir="y" className="relative min-w-0 flex-[7_1_32rem]">
          <img
            src={docker.src}
            width={docker.width}
            height={docker.height}
            alt={t.whatsNew.dockerAlt}
            loading="lazy"
            className="block h-auto w-full border border-rule-strong"
          />
          <Brackets corners={['tl', 'br']} />
        </div>
      </div>

      <div className="-mx-5 mt-14 grid gap-px border-y border-rule bg-rule sm:-mx-8 sm:mt-16 md:grid-cols-3">
        <Plate label="PLATE A" title={t.whatsNew.vault.title} desc={t.whatsNew.vault.desc}>
          {/* 保险箱窗口只露出左上角：分类栏和第一张凭据卡片 */}
          <div className="relative h-[150px] overflow-hidden border border-rule-strong">
            <img
              src={vault.src}
              width={vault.width}
              height={vault.height}
              alt={t.whatsNew.vault.alt}
              loading="lazy"
              className="absolute left-0 top-0 h-auto w-[820px] max-w-none"
            />
          </div>
        </Plate>

        <Plate
          label="PLATE B"
          title={t.whatsNew.themes.title}
          desc={fmt(t.whatsNew.themes.desc, { count: SCHEMES.length })}
        >
          {/* 每一列是一套终端配色：底色 + 红、绿、蓝三条 ANSI 色 */}
          <ul
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${SCHEMES.length}, minmax(0, 1fr))` }}
          >
            {SCHEMES.map((scheme) => (
              <li
                key={scheme.id}
                title={scheme.name}
                className="flex h-[150px] flex-col justify-end gap-1 border border-rule-strong p-1.5"
                style={{ background: scheme.background }}
              >
                <span className="sr-only">{scheme.name}</span>
                {[1, 2, 4].map((color) => (
                  <span
                    key={color}
                    aria-hidden
                    className="h-1"
                    style={{ background: scheme.ansi[color] }}
                  />
                ))}
              </li>
            ))}
          </ul>
        </Plate>

        <Plate label="PLATE C" title={t.whatsNew.wsl.title} desc={t.whatsNew.wsl.desc}>
          <Rows rows={t.whatsNew.wsl.rows} labelWidth="w-[3.75rem]" />
        </Plate>
      </div>
    </Section>
  )
}
