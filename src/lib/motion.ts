// 全站动画统一走 GSAP：插件只在这里注册一次，组件一律从这里取 gsap / ScrollTrigger / useGSAP。

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export { gsap, ScrollTrigger, useGSAP }

/** 小部件（菜单、回到顶部按钮）的平滑 ease-out */
export const SMOOTH = 'power3.out'

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** 系统是否开启了「减少动态效果」。开启时所有组件直接渲染最终状态，不建任何补间 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  )
}

/** 元素是否在视口内（上下各留 10%），用来让示意图里的定时器只在可见时运行 */
export function useInView(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false)
  useGSAP(
    () => {
      if (!ref.current) return
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 90%',
        end: 'bottom 10%',
        onToggle: (self) => setInView(self.isActive)
      })
    },
    { scope: ref }
  )
  return inView
}

/**
 * 发行版、Star 数等内容是异步加载的，加载后页面变高，下方 ScrollTrigger 的起止位置就过期了。
 * 监听页面高度变化，合并到 200ms 后统一 refresh 一次。
 */
export function useScrollTriggerAutoRefresh() {
  useEffect(() => {
    let pending: gsap.core.Tween | null = null
    let lastHeight = document.body.scrollHeight
    const observer = new ResizeObserver(() => {
      const height = document.body.scrollHeight
      if (height === lastHeight) return
      lastHeight = height
      pending?.kill()
      pending = gsap.delayedCall(0.2, () => ScrollTrigger.refresh())
    })
    observer.observe(document.body)
    return () => {
      observer.disconnect()
      pending?.kill()
    }
  }, [])
}

/*
 * 切块入场：页面按内容板块切成一块块，进入视口时每块被一整块实心色块从一侧扫过——
 * 色块盖满 → 内容在底下出现 → 色块从另一侧收走。同一批进入视口的板块按阅读顺序依次切。
 *
 * 用法：给板块元素加 data-block（主板块，信号橙色块）或 data-block="soft"（网格小格，中性灰色块）；
 * 竖长的图版加 data-block-dir="y" 改为自上而下切。板块之间不要嵌套，元素本身需要是定位元素
 * （relative / sticky），色块画在它的 ::after 上，样式见 index.css。
 *
 * 内容是异步渲染的（发行版、更新日志、切换章节后重新挂载的面板），所以用 MutationObserver
 * 持续收新出现的板块；每块只切一次。
 */
const CUT_IN = 0.5
const CUT_OUT = 0.55
/** 相邻两块的间隔；一批板块很多时（周期表 12 格）整批的错落总时长封顶，免得最后几块等太久 */
const CUT_STAGGER = 0.08
const CUT_STAGGER_TOTAL = 0.9
const CUT_EASE = 'power4.inOut'

function cut(blocks: HTMLElement[]) {
  const each = Math.min(CUT_STAGGER, CUT_STAGGER_TOTAL / blocks.length)
  blocks.forEach((el, index) => {
    const vertical = el.dataset.blockDir === 'y'
    gsap
      .timeline({ delay: index * each })
      .set(el, { '--cut-origin': vertical ? 'center top' : 'left center' })
      .fromTo(el, { '--cut': 0 }, { '--cut': 1, duration: CUT_IN, ease: CUT_EASE })
      .set(el, {
        '--cut-origin': vertical ? 'center bottom' : 'right center',
        attr: { 'data-cut': 'open' }
      })
      .to(el, { '--cut': 0, duration: CUT_OUT, ease: CUT_EASE })
      .set(el, { attr: { 'data-cut': 'done' } })
  })
}

export function useBlockCuts(root: RefObject<HTMLElement | null>) {
  const reduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    const container = root.current
    if (reduceMotion || !container) return
    const ctx = gsap.context(() => {}, container)
    let frame = 0

    const scan = () => {
      frame = 0
      const fresh = Array.from(
        container.querySelectorAll<HTMLElement>('[data-block]:not([data-cut])')
      )
      if (!fresh.length) return
      // 先藏起来（只剩 ::after 色块可见），再按是否已在视口内分两路
      fresh.forEach((el) => (el.dataset.cut = 'wait'))
      const fold = window.innerHeight - 60
      const visible = fresh.filter((el) => el.getBoundingClientRect().top < fold)
      const below = fresh.filter((el) => !visible.includes(el))
      ctx.add(() => {
        if (visible.length) cut(visible)
        if (below.length) {
          ScrollTrigger.batch(below, {
            start: 'top bottom-=60',
            once: true,
            onEnter: (batch) => cut(batch as HTMLElement[])
          })
        }
      })
    }

    // 首屏在绘制前同步收一次，避免内容先闪现再被藏起
    scan()
    const observer = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(scan)
    })
    observer.observe(container, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      ctx.revert()
      container.querySelectorAll<HTMLElement>('[data-cut]').forEach((el) => {
        delete el.dataset.cut
        el.style.removeProperty('--cut')
        el.style.removeProperty('--cut-origin')
      })
    }
  }, [root, reduceMotion])
}
