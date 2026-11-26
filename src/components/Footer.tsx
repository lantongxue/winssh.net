import { useRef, type ReactNode } from 'react'
import icon from '../assets/brand/icon-256.webp'
import { fmt } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'
import { ISSUES_URL, RELEASES_URL, REPO_URL, latestRelease, useReleases } from '../lib/github'
import { gsap, useGSAP, useReducedMotion } from '../lib/motion'
import { Crosshairs } from './ui'

function Cell({
  label,
  className = '',
  children
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div data-block="soft" className={`relative bg-sheet px-5 py-4 ${className}`}>
      <div className="font-mono text-[10px] tracking-[0.1em] text-ink-dim">{label}</div>
      <div className="mt-1.5 text-sm text-ink-strong">{children}</div>
    </div>
  )
}

// 字标字体只有这四个字的字形，所以中英文页面都直接写死，不走文案表
const WORDMARK = '集大成者'

/** 页脚：先是一行渐隐的巨幅字标，下面是工程图右下角的标题栏（项目、图名、修订、许可、来源） */
export function Footer() {
  const { t, lang } = useLanguage()
  const releases = useReleases()
  const latest = releases.status === 'ready' ? latestRelease(releases.data) : null
  const reduceMotion = useReducedMotion()
  const wordmark = useRef<HTMLDivElement>(null)

  // 巨幅字标是页面最后一块：随滚动从左往右整块切开显现，滚到页底正好露全；滚回去会重新收起
  useGSAP(
    () => {
      if (reduceMotion || !wordmark.current) return
      gsap.fromTo(
        wordmark.current,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: wordmark.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6
          }
        }
      )
    },
    { dependencies: [reduceMotion], revertOnUpdate: true }
  )

  const links = [
    { label: t.footer.repo, href: REPO_URL },
    { label: t.footer.releases, href: RELEASES_URL },
    { label: t.footer.issues, href: ISSUES_URL }
  ]

  return (
    <footer className="mt-auto">
      <div
        ref={wordmark}
        aria-hidden
        className="select-none overflow-hidden whitespace-nowrap pl-[0.06em] pt-14 text-center font-wordmark text-[clamp(4.5rem,21vw,17rem)] font-black leading-none tracking-[0.06em] text-wordmark-ghost sm:pt-20"
      >
        {WORDMARK}
      </div>
      <div className="relative grid grid-cols-2 gap-px border-t border-rule bg-rule lg:grid-cols-6">
        <Crosshairs />
        <Cell label="PROJECT" className="col-span-2 sm:pl-8 lg:col-span-1">
          <a href="#top" className="flex items-center gap-2.5 font-bold">
            <img src={icon} alt="" width={20} height={20} className="size-5 rounded-[5px]" />
            WinSSH Pro
          </a>
          <p className="mt-2 text-xs leading-relaxed text-ink-dim">{t.footer.desc}</p>
        </Cell>
        <Cell label="TITLE">
          <span
            className={
              lang === 'zh' ? 'font-wordmark text-xl font-black tracking-[0.12em]' : 'font-medium'
            }
          >
            {t.footer.tagline}
          </span>
        </Cell>
        <Cell label="REV">
          <span className="font-mono">{latest ? latest.tag_name : '-'}</span>
        </Cell>
        <Cell label="LICENSE">
          <span className="font-mono">Apache-2.0</span>
        </Cell>
        <Cell label="SOURCE">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center text-ink-soft transition-colors hover:text-signal"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Cell>
        <Cell label="COPYRIGHT" className="col-span-2 lg:col-span-1 lg:pr-8">
          <span className="text-ink-soft">
            {fmt(t.footer.copyright, { year: new Date().getFullYear() })}
          </span>
        </Cell>
      </div>
    </footer>
  )
}
