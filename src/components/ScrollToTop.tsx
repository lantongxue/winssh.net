import { ArrowUp } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { gsap, ScrollTrigger, SMOOTH, useGSAP, useReducedMotion } from '../lib/motion'

/** 滚过 900px 后在右下角出现。按钮常驻 DOM，显隐交给 GSAP 的 autoAlpha，隐藏时不可聚焦 */
export function ScrollToTop() {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()
  const button = useRef<HTMLButtonElement>(null)

  useGSAP(
    (_, contextSafe) => {
      const el = button.current
      if (!el || !contextSafe) return
      gsap.set(el, { autoAlpha: 0, y: reduceMotion ? 0 : 12 })
      const show = contextSafe((visible: boolean) => {
        gsap.to(el, {
          autoAlpha: visible ? 1 : 0,
          y: visible || reduceMotion ? 0 : 12,
          duration: reduceMotion ? 0 : 0.2,
          ease: visible ? SMOOTH : 'power2.in',
          overwrite: true
        })
      })
      ScrollTrigger.create({ start: 900, end: 'max', onToggle: (self) => show(self.isActive) })
    },
    { dependencies: [reduceMotion], revertOnUpdate: true }
  )

  return (
    <button
      ref={button}
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
      className="invisible fixed bottom-6 right-6 z-40 flex size-11 items-center justify-center border border-rule-strong bg-sheet/90 text-ink-dim opacity-0 backdrop-blur-md transition-colors hover:border-signal hover:text-signal"
      aria-label={t.footer.backToTop}
    >
      <ArrowUp className="size-4" strokeWidth={1.5} />
    </button>
  )
}
