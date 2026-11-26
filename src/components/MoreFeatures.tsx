import {
  ArchiveRestore,
  Braces,
  Command,
  Fingerprint,
  KeyRound,
  Languages,
  PanelTop,
  Server,
  type LucideIcon
} from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Heading, Section } from './ui'

const ICONS: Record<string, LucideIcon> = {
  key: KeyRound,
  backup: ArchiveRestore,
  fingerprint: Fingerprint,
  command: Command,
  snippet: Braces,
  hosts: Server,
  tray: PanelTop,
  language: Languages
}

export function MoreFeatures() {
  const { t } = useLanguage()

  return (
    <Section id="details" flush>
      <div data-block className="relative">
        <Heading>{t.more.title}</Heading>
      </div>
      <div className="-mx-5 mt-10 grid gap-px border-y border-rule bg-rule sm:-mx-8 sm:grid-cols-2 lg:grid-cols-4">
        {t.more.items.map((item, index) => {
          const Icon = ICONS[item.icon]
          return (
            <div key={item.icon} data-block="soft" className="relative bg-sheet">
              <div className="group h-full px-5 py-7 transition-colors duration-200 hover:bg-sheet-raised sm:p-8">
                <div className="flex items-center justify-between">
                  <Icon
                    className="size-5 text-ink-dim transition-colors duration-200 group-hover:text-signal"
                    strokeWidth={1.5}
                  />
                  <span aria-hidden className="font-mono text-[11px] text-ink-dim">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-base font-medium text-ink-strong">{item.title}</h3>
                <p className="mt-2.5 text-pretty text-sm leading-relaxed text-ink-dim">
                  {item.desc}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
