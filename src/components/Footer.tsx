import { useRef } from 'react'
import icon from '../assets/brand/icon-256.webp'
import { fmt } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'
import { ISSUES_URL, RELEASES_URL, REPO_URL } from '../lib/github'
import { gsap, useGSAP, useReducedMotion } from '../lib/motion'
import { Crosshairs } from './ui'

// 字标字体只有这四个字的字形，所以中英文页面都直接写死，不走文案表
const WORDMARK = '集大成者'

/** 页脚：一行渐隐的巨幅字标收尾，下面只留 PROJECT 与 COPYRIGHT 两组，单块排布不再切格 */
export function Footer() {
  const { t } = useLanguage()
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

      <div className="relative border-t border-rule">
        <Crosshairs />
        <div className="flex flex-col gap-8 px-5 py-9 sm:flex-row sm:items-start sm:justify-between sm:px-8">
          <div data-block="soft" className="relative">
            <div className="font-mono text-[10px] tracking-[0.1em] text-ink-dim">PROJECT</div>
            <a href="#top" className="mt-2.5 flex items-center gap-2.5 font-bold text-ink-strong">
              <img src={icon} alt="" width={20} height={20} className="size-5 rounded-[5px]" />
              WinSSH Pro
            </a>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-ink-dim">{t.footer.desc}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-soft transition-colors hover:text-signal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-block="soft" className="relative sm:text-right">
            <div className="font-mono text-[10px] tracking-[0.1em] text-ink-dim">COPYRIGHT</div>
            <p className="mt-2.5 text-sm text-ink-soft">
              {fmt(t.footer.copyright, { year: new Date().getFullYear() })}
            </p>
            <p className="mt-1.5 font-mono text-xs text-ink-dim">Apache-2.0</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
