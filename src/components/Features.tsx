import { useRef, useState, type ComponentType, type KeyboardEvent } from 'react'
import { CHAPTERS, type ChapterKey } from '../content/chapters'
import { useLanguage } from '../i18n/LanguageContext'
import { AssistantMock } from './mocks/AssistantMock'
import { DesktopMock } from './mocks/DesktopMock'
import { DockerMock } from './mocks/DockerMock'
import { FilesMock } from './mocks/FilesMock'
import { MeshMock } from './mocks/MeshMock'
import { MonitorMock } from './mocks/MonitorMock'
import { SessionGroupMock } from './mocks/SessionGroupMock'
import { TerminalMock } from './mocks/TerminalMock'
import { VaultMock } from './mocks/VaultMock'
import { Brackets, Heading, Section } from './ui'

// 每个章节都用代码复刻的真实界面（样式取自 winssh-pro 源码），不再使用实机截图
const MOCKS: Record<ChapterKey, ComponentType> = {
  terminal: TerminalMock,
  group: SessionGroupMock,
  files: FilesMock,
  desktop: DesktopMock,
  monitor: MonitorMock,
  docker: DockerMock,
  vault: VaultMock,
  assistant: AssistantMock,
  network: MeshMock
}

const LETTERS = 'abcdefgh'

const plateNo = (index: number) => String(index + 1).padStart(2, '0')

export function Features() {
  const { t } = useLanguage()
  const [activeKey, setActiveKey] = useState<ChapterKey>(CHAPTERS[0].key)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const activeIndex = CHAPTERS.findIndex((item) => item.key === activeKey)
  const chapter = t.features.chapters[activeKey]
  const Mock = MOCKS[activeKey]

  // 图纸索引是一组标签页：方向键在章节之间移动，Home / End 跳到首尾
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = CHAPTERS.length - 1
    let next = activeIndex
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = activeIndex === last ? 0 : activeIndex + 1
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = activeIndex === 0 ? last : activeIndex - 1
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = last
    } else {
      return
    }
    event.preventDefault()
    setActiveKey(CHAPTERS[next].key)
    tabs.current[next]?.focus()
  }

  return (
    <Section id="features">
      <div data-block className="relative">
        <Heading>{t.features.title}</Heading>
        <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-[1.8] text-ink-dim">
          {t.features.desc}
        </p>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-7 lg:grid-cols-[13.5rem_minmax(0,1fr)]">
        <div
          role="tablist"
          aria-label={t.nav.features}
          data-block="soft"
          className="relative -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:gap-0 lg:self-start lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {CHAPTERS.map(({ key, Icon }, index) => {
            const selected = key === activeKey
            return (
              <button
                key={key}
                ref={(node) => {
                  tabs.current[index] = node
                }}
                type="button"
                role="tab"
                id={`feature-tab-${key}`}
                aria-selected={selected}
                aria-controls="feature-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveKey(key)}
                onKeyDown={onKeyDown}
                className={`flex h-11 shrink-0 items-center gap-3 border px-3.5 text-sm transition-colors lg:h-12 lg:border-x-0 lg:border-b-0 lg:border-t lg:border-rule lg:px-0 lg:last:border-b ${
                  selected
                    ? 'border-signal text-ink-strong'
                    : 'border-rule text-ink-dim hover:text-ink'
                }`}
              >
                <span
                  className={`font-mono text-[11px] ${selected ? 'text-signal' : 'text-ink-dim'}`}
                >
                  {plateNo(index)}
                </span>
                <Icon className="size-4" strokeWidth={1.5} />
                <span className="whitespace-nowrap">{t.features.chapters[key].tag}</span>
                <span
                  aria-hidden
                  className={`ml-auto hidden h-px w-6 bg-signal transition-opacity lg:block ${selected ? 'opacity-100' : 'opacity-0'}`}
                />
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id="feature-panel"
          aria-labelledby={`feature-tab-${activeKey}`}
          className="min-w-0"
        >
          {/* 换章节时整块重新挂载，作为新板块重新切一次（useBlockCuts 会收到新节点） */}
          <div key={activeKey} data-block className="relative">
            <p className="font-mono text-xs tracking-[0.08em] text-signal">
              PLATE {plateNo(activeIndex)}
            </p>
            <h3 className="mt-3 text-balance text-2xl font-medium leading-snug text-ink-strong sm:text-[1.75rem]">
              {chapter.title}
            </h3>
            <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-[1.8] text-ink-dim">
              {chapter.desc}
            </p>

            <div className="relative mt-7 flex items-center justify-center border border-rule p-3 sm:min-h-[28rem] sm:p-8">
              <Brackets />
              <div className="w-full max-w-[42rem]">
                <Mock />
              </div>
            </div>

            <ul className="mt-7 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
              {chapter.points.map((point, index) => (
                <li
                  key={point}
                  className="flex gap-3 border-t border-rule py-3.5 text-sm leading-relaxed text-ink"
                >
                  <span aria-hidden className="font-mono text-[11px] leading-[1.45rem] text-signal">
                    {LETTERS[index]}
                  </span>
                  <span className="text-pretty">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
