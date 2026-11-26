import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { RELEASES_URL, latestRelease, useReleases, type Release } from '../lib/github'
import { Heading, Section } from './ui'

const VISIBLE = 5

// Markdown 渲染只有更新日志用得到，单独拆包，不拖慢首屏
const Markdown = lazy(() => import('react-markdown'))

// GitHub 自动生成的发行说明里是裸链接和 @用户名；不引入 GFM 插件，直接改写成 Markdown 链接
function linkify(body: string) {
  return body
    .replace(/https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(?:pull|issues)\/(\d+)/g, '[#$1]($&)')
    .replace(/https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/compare\/(\S+)/g, '[$1]($&)')
    .replace(/(^|\s)@([\w-]+)/g, '$1[@$2](https://github.com/$2)')
}

// 发行说明开头通常是一行「## v0.1.2」，左栏已经写了版本号，这里不再重复
function stripTagHeading(body: string, tag: string) {
  const [first, ...rest] = body.split('\n')
  return first.replace(/^#+\s*/, '').trim() === tag ? rest.join('\n').trim() : body
}

function ReleaseEntry({ release, isLatest }: { release: Release; isLatest: boolean }) {
  const { t, lang } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const body = stripTagHeading(release.body?.trim() ?? '', release.tag_name)
  const long = body.split('\n').length > 18 || body.length > 900
  const date = release.published_at
    ? new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(new Date(release.published_at))
    : ''
  const name = release.name && release.name !== release.tag_name ? release.name : null

  return (
    <article
      data-block="soft"
      className="relative grid gap-x-10 gap-y-3 border-t border-rule py-7 sm:grid-cols-[11rem_minmax(0,1fr)]"
    >
      <div>
        <p className="font-mono text-base text-ink-strong">{release.tag_name}</p>
        <p className="mt-1 font-mono text-xs text-ink-dim">{date}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
          {isLatest && (
            <span className="border border-signal px-1.5 py-px text-signal">
              {t.changelog.latest}
            </span>
          )}
          {release.prerelease && (
            <span className="border border-rule-strong px-1.5 py-px text-ink-dim">
              {t.changelog.prerelease}
            </span>
          )}
        </div>
      </div>
      <div className="min-w-0">
        {name && <h3 className="mb-3 text-lg font-medium text-ink-strong">{name}</h3>}
        {body && (
          <div className="relative">
            <div
              className={`prose-release overflow-hidden text-sm leading-relaxed text-ink-dim ${long && !expanded ? 'max-h-64' : ''}`}
            >
              <Suspense fallback={<p className="whitespace-pre-line">{body}</p>}>
                <Markdown
                  components={{
                    a: ({ children, href }) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-signal hover:underline"
                      >
                        {children}
                      </a>
                    )
                  }}
                >
                  {linkify(body)}
                </Markdown>
              </Suspense>
            </div>
            {long && !expanded && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-sheet to-transparent"
              />
            )}
          </div>
        )}
        {long && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-1 inline-flex h-11 items-center gap-1 text-xs text-ink-soft hover:text-signal"
          >
            {expanded ? t.changelog.collapse : t.changelog.expand}
            <ChevronDown
              className={`size-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
              strokeWidth={1.5}
            />
          </button>
        )}
      </div>
    </article>
  )
}

export function Changelog() {
  const { t } = useLanguage()
  const releases = useReleases()
  const list = releases.status === 'ready' ? releases.data.slice(0, VISIBLE) : []
  const latest = releases.status === 'ready' ? latestRelease(releases.data) : null

  return (
    <Section id="changelog">
      <div data-block className="relative flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <Heading>{t.changelog.title}</Heading>
          <p className="mt-4 text-[15px] leading-[1.8] text-ink-dim">{t.changelog.desc}</p>
        </div>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-1.5 text-sm text-ink-soft hover:text-signal"
        >
          {t.changelog.viewAll}
          <ArrowUpRight className="size-4" strokeWidth={1.5} />
        </a>
      </div>

      <div className="mt-10 border-b border-rule">
        {releases.status === 'ready' && list.length > 0
          ? list.map((release) => (
              <ReleaseEntry
                key={release.tag_name}
                release={release}
                isLatest={release === latest}
              />
            ))
          : releases.status !== 'loading' && (
              <p className="border-t border-rule py-7 text-sm text-ink-dim">
                {releases.status === 'error' ? t.changelog.error : t.changelog.empty}
              </p>
            )}
      </div>
    </Section>
  )
}
