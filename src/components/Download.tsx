import { ArrowDownToLine, ArrowUpRight, Github, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { fmt } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'
import {
  PLATFORM_NAMES,
  RELEASES_URL,
  REPO_URL,
  buildsOf,
  formatBytes,
  latestRelease,
  recommendedBuild,
  useDetectedSystem,
  useReleases,
  type Build,
  type Platform,
  type Release
} from '../lib/github'
import { Heading, OsIcon, Section } from './ui'

const PLATFORMS: Platform[] = ['windows', 'macos', 'linux']

const KIND_ORDER = ['installer', 'dmg', 'deb', 'rpm', 'portable', 'archive']

function useLabels() {
  const { t } = useLanguage()
  const archLabel = (build: Build) =>
    build.platform === 'macos'
      ? build.arch === 'arm64'
        ? t.download.arch.macArm64
        : t.download.arch.macX64
      : t.download.arch[build.arch]
  const kindLabel = (build: Build) => t.download.kinds[build.kind]
  return { archLabel, kindLabel }
}

function formatDate(iso: string | null, lang: string) {
  if (!iso) return ''
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(iso))
}

function Recommended({ build }: { build: Build }) {
  const { t } = useLanguage()
  const { archLabel, kindLabel } = useLabels()
  return (
    <div className="border border-signal/70 px-5 py-5 sm:px-7 sm:py-6">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <OsIcon platform={build.platform} className="size-8 text-ink-strong" />
        <div className="min-w-0 flex-1 basis-64">
          <p className="font-mono text-xs text-signal">{t.download.recommended}</p>
          <p className="mt-1 text-2xl font-medium tracking-tight text-ink-strong">
            {PLATFORM_NAMES[build.platform]} · {archLabel(build)}
          </p>
          <p className="mt-1 truncate font-mono text-xs text-ink-dim" title={build.asset.name}>
            {kindLabel(build)} · {formatBytes(build.asset.size)} · {build.asset.name}
          </p>
        </div>
        <a
          href={build.url}
          className="inline-flex h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xs bg-signal px-6 text-[15px] font-bold text-signal-ink transition-[filter,transform] hover:brightness-110 active:translate-y-px"
        >
          <ArrowDownToLine className="size-4" />
          {t.nav.downloadCta}
        </a>
      </div>
      {build.platform === 'macos' && (
        <p className="mt-5 flex items-start gap-2 border-t border-rule pt-4 text-xs leading-relaxed text-ink-dim">
          <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.5} />
          {t.download.macTip}
        </p>
      )}
    </div>
  )
}

function PlatformColumn({ platform, builds }: { platform: Platform; builds: Build[] }) {
  const { t } = useLanguage()
  const { archLabel, kindLabel } = useLabels()
  // Mac 先列 Apple 芯片，其余平台先列 x64；同架构内按安装方式排序
  const primaryArch = platform === 'macos' ? 'arm64' : 'x64'
  const archRank = (build: Build) => (build.arch === primaryArch ? 0 : 1)
  const sorted = [...builds].sort(
    (a, b) => archRank(a) - archRank(b) || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind)
  )
  return (
    <div
      data-block="soft"
      className="relative flex h-full flex-col bg-sheet px-5 pb-7 pt-7 sm:px-8"
    >
      <div className="flex items-center gap-3">
        <OsIcon platform={platform} className="size-5 text-ink-soft" />
        <h3 className="text-[1.75rem] font-medium leading-tight text-ink-strong">
          {PLATFORM_NAMES[platform]}
        </h3>
      </div>
      <p className="mt-1.5 text-[13px] text-ink-dim">{t.download.requirements[platform]}</p>
      <ul className="mt-5">
        {sorted.length === 0 && (
          <li className="border-y border-rule py-3 text-sm text-ink-dim">{t.download.noAsset}</li>
        )}
        {sorted.map((build) => (
          <li key={build.asset.name} className="border-t border-rule last:border-b">
            <a
              href={build.url}
              title={build.asset.name}
              className="group flex min-h-11 items-center gap-3 py-2 text-sm text-ink transition-colors hover:text-signal"
            >
              <span className="min-w-0 flex-1">
                {kindLabel(build)}
                <span className="ml-2 font-mono text-xs text-ink-dim">{archLabel(build)}</span>
              </span>
              <span className="font-mono text-xs text-ink-dim">
                {formatBytes(build.asset.size)}
              </span>
              <ArrowDownToLine
                className="size-4 text-ink-dim transition-colors group-hover:text-signal"
                strokeWidth={1.5}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ReleaseMeta({ release }: { release: Release }) {
  const { t, lang } = useLanguage()
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-dim">
      <span className="text-ink-strong">{release.tag_name}</span>
      <span>{fmt(t.download.publishedOn, { date: formatDate(release.published_at, lang) })}</span>
      <a
        href={release.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-1 text-signal hover:underline"
      >
        {t.download.releaseNotes}
        <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
      </a>
    </div>
  )
}

/** 通栏的表格行：下载列表和各种占位状态都用它收尾，保证区块下沿始终有一条线 */
function Band({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`-mx-5 mt-10 border-y border-rule sm:-mx-8 ${className}`}>{children}</div>
  )
}

function Skeleton() {
  return (
    <Band className="grid gap-px bg-rule md:grid-cols-3">
      {PLATFORMS.map((platform) => (
        <div key={platform} className="bg-sheet px-5 py-7 sm:px-8" aria-hidden>
          <div className="h-8 w-32 animate-pulse bg-white/[0.06]" />
          <div className="mt-3 h-3 w-40 animate-pulse bg-white/[0.04]" />
          <div className="mt-6 space-y-3">
            <div className="h-9 animate-pulse bg-white/[0.04]" />
            <div className="h-9 animate-pulse bg-white/[0.04]" />
          </div>
        </div>
      ))}
    </Band>
  )
}

function Notice({ title, desc, children }: { title?: string; desc: string; children: ReactNode }) {
  return (
    <Band className="px-5 py-12 sm:px-8">
      {title && <h3 className="text-xl font-medium text-ink-strong">{title}</h3>}
      <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-ink-dim">{desc}</p>
      <div className="mt-6">{children}</div>
    </Band>
  )
}

const GHOST_BUTTON =
  'inline-flex h-11 items-center gap-2 rounded-xs border border-[#3a4250] px-5 text-sm text-ink transition-colors hover:border-signal hover:text-signal'

export function Download() {
  const { t } = useLanguage()
  const releases = useReleases()
  const system = useDetectedSystem()
  const latest = releases.status === 'ready' ? latestRelease(releases.data) : null
  const builds = buildsOf(latest)
  const recommended =
    latest && system ? recommendedBuild(builds, system.platform, system.arch) : null

  return (
    <Section id="download" flush>
      <div data-block className="relative flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <Heading>{t.download.title}</Heading>
          <p className="mt-4 max-w-xl text-pretty text-[15px] leading-[1.8] text-ink-dim">
            {t.download.desc}
          </p>
        </div>
        {latest && <ReleaseMeta release={latest} />}
      </div>

      {releases.status === 'loading' && (
        <>
          <p className="sr-only" role="status">
            {t.download.loading}
          </p>
          <Skeleton />
        </>
      )}

      {releases.status === 'error' && (
        <Notice desc={t.download.error}>
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className={GHOST_BUTTON}>
            <Github className="size-4" strokeWidth={1.5} />
            GitHub Releases
          </a>
        </Notice>
      )}

      {releases.status === 'ready' && !latest && (
        <Notice title={t.download.empty.title} desc={t.download.empty.desc}>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={GHOST_BUTTON}>
            <Github className="size-4" strokeWidth={1.5} />
            {t.download.empty.cta}
          </a>
        </Notice>
      )}

      {latest && (
        <>
          {recommended && (
            <div data-block className="relative mt-9">
              <Recommended build={recommended} />
            </div>
          )}
          <Band className="grid gap-px bg-rule md:grid-cols-3">
            {PLATFORMS.map((platform) => (
              <PlatformColumn
                key={platform}
                platform={platform}
                builds={builds.filter((build) => build.platform === platform)}
              />
            ))}
          </Band>
        </>
      )}
    </Section>
  )
}
