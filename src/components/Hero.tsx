import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { fmt } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'
import {
  PLATFORM_NAMES,
  REPO_URL,
  buildsOf,
  latestRelease,
  recommendedBuild,
  useDetectedSystem,
  useReleases
} from '../lib/github'
import { Crosshairs, EASE_OUT, OsIcon, rich } from './ui'

export function Hero() {
  const { t, lang } = useLanguage()
  const reduceMotion = useReducedMotion()
  const releases = useReleases()
  const system = useDetectedSystem()

  const latest = releases.status === 'ready' ? latestRelease(releases.data) : null
  const build =
    latest && system ? recommendedBuild(buildsOf(latest), system.platform, system.arch) : null

  // 图纸的修订号：取最新发行版的版本与发布日期
  const date = latest?.published_at?.slice(0, 10)
  const rev =
    releases.status === 'ready'
      ? latest
        ? `REV ${latest.tag_name}${date ? ` / ${date}` : ''}`
        : t.hero.comingSoon
      : null

  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE_OUT }
        }

  return (
    <>
      <section
        id="top"
        className="relative border-b border-rule px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-[4.75rem]"
      >
        <div className="flex flex-wrap items-end gap-x-16 gap-y-9">
          <div className="min-w-0 flex-[7_1_35rem]">
            <motion.a
              {...enter(0)}
              href={latest ? '#changelog' : '#download'}
              className={`inline-flex h-11 items-center font-mono text-xs tracking-[0.08em] text-signal hover:underline ${rev ? '' : 'invisible'}`}
            >
              {rev ?? t.hero.comingSoon}
            </motion.a>
            {lang === 'zh' ? (
              // 品牌字标：四个字正好排满左栏，自上而下由实转淡，和页脚上方的巨幅字标呼应
              <motion.h1
                {...enter(0.06)}
                className="mt-1 font-wordmark text-[clamp(4.5rem,12vw,10rem)] font-black leading-[1.1] tracking-[0.06em] text-wordmark"
              >
                {t.hero.title[0]}
              </motion.h1>
            ) : (
              <motion.h1
                {...enter(0.06)}
                className="mt-3 text-[clamp(3rem,7vw,6rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink-strong"
              >
                {t.hero.title.map((line) => (
                  <span key={line} className="block">
                    {rich(line)}
                  </span>
                ))}
              </motion.h1>
            )}
            <motion.p
              {...enter(0.1)}
              className={
                lang === 'zh'
                  ? 'mt-4 font-mono text-xs uppercase tracking-[0.42em] text-ink-dim sm:text-[13px]'
                  : 'mt-5 font-wordmark text-lg font-black tracking-[0.5em] text-ink-dim'
              }
            >
              {t.hero.kicker}
            </motion.p>
          </div>

          <div className="min-w-0 flex-[5_1_22.5rem]">
            <motion.p
              {...enter(0.14)}
              className="text-pretty text-[1.0625rem] leading-[1.8] text-ink-dim"
            >
              {t.hero.desc}
            </motion.p>
            <motion.div {...enter(0.22)} className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={build ? build.url : '#download'}
                className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-xs bg-signal px-[1.375rem] text-[15px] font-bold text-signal-ink transition-[filter,transform] hover:brightness-110 active:translate-y-px"
              >
                {build ? (
                  <OsIcon platform={build.platform} className="size-4" />
                ) : (
                  <ArrowDownToLine className="size-4" />
                )}
                {build
                  ? fmt(t.hero.ctaDownload, { os: PLATFORM_NAMES[build.platform] })
                  : t.hero.ctaDownloadGeneric}
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xs border border-[#3a4250] px-[1.375rem] text-[15px] text-ink transition-colors hover:border-signal hover:text-signal active:translate-y-px"
              >
                {t.hero.ctaGithub}
                <ArrowUpRight className="size-4" strokeWidth={1.5} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="relative grid grid-cols-2 gap-px border-b border-rule bg-rule lg:grid-cols-4">
        <Crosshairs />
        {t.specs.map((spec) => (
          <div key={spec.label} className="bg-sheet px-5 py-5 sm:px-8 sm:py-[1.375rem]">
            <div className="font-mono text-[11px] text-ink-dim">{spec.label}</div>
            <div className="mt-1.5 text-lg font-medium text-ink-strong sm:text-[1.375rem]">
              {spec.value}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
