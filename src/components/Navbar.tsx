import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Github, Menu, Star, X } from 'lucide-react'
import { useState } from 'react'
import icon from '../assets/brand/icon-256.webp'
import { useLanguage } from '../i18n/LanguageContext'
import { REPO_URL, useStars } from '../lib/github'
import { LanguageToggle } from './LanguageToggle'

export function Navbar() {
  const { t } = useLanguage()
  const stars = useStars()
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#new', label: t.nav.whatsNew },
    { href: '#connections', label: t.nav.connections },
    { href: '#performance', label: t.nav.performance },
    { href: '#features', label: t.nav.features },
    { href: '#download', label: t.nav.download }
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-sheet/90 backdrop-blur-md">
      <nav className="flex h-16 items-center gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className="flex h-11 shrink-0 items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <img src={icon} alt="" width={24} height={24} className="size-6 rounded-md" />
          <span className="font-bold tracking-tight text-ink-strong">WinSSH Pro</span>
        </a>

        <div className="ml-2 hidden items-center gap-5 text-sm text-ink-dim lg:flex xl:ml-4 xl:gap-7">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="flex h-11 items-center gap-2 whitespace-nowrap transition-colors hover:text-signal"
            >
              <span className="font-mono text-[11px] text-signal">
                {String(index + 1).padStart(2, '0')}
              </span>
              {link.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-4">
          <LanguageToggle />
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            // 1024–1279 宽度下导航链接已经占满一行，GitHub 入口让位，到 xl 再出现
            className="hidden h-11 items-center gap-2 text-sm text-ink-dim transition-colors hover:text-signal md:flex lg:hidden xl:flex"
          >
            <Github className="size-4" strokeWidth={1.5} />
            <span>{t.nav.github}</span>
            {stars.status === 'ready' && (
              <span className="flex items-center gap-1 font-mono text-xs text-ink-soft">
                <Star className="size-3 fill-current" strokeWidth={1.5} />
                {stars.data.toLocaleString()}
              </span>
            )}
          </a>
          <a
            href="#download"
            className="hidden h-10 items-center rounded-xs bg-signal px-4 text-sm font-bold text-signal-ink transition-[filter] hover:brightness-110 sm:flex"
          >
            {t.nav.downloadCta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={t.nav.menu}
            className="flex size-11 items-center justify-center text-ink-soft hover:text-signal lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-rule lg:hidden"
          >
            <div className="flex flex-col px-5 py-2 sm:px-8">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center gap-3 border-b border-rule text-base text-ink-soft hover:text-signal"
                >
                  <span className="font-mono text-[11px] text-signal">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {link.label}
                </a>
              ))}
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-3 text-base text-ink-soft hover:text-signal"
              >
                <Github className="size-4" strokeWidth={1.5} />
                {t.nav.github}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
