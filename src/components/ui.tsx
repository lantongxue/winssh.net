import { motion, useReducedMotion } from 'motion/react'
import { Fragment, type ReactNode } from 'react'
import type { Crop, Shot } from '../content/screenshots'
import type { Platform } from '../lib/github'

export const EASE_OUT = [0.16, 1, 0.3, 1] as const

export function Reveal({
  children,
  delay = 0,
  className
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** 文案里用 *星号* 标出要加粗的词：标题整体是细体，只有重点词用同一字体的粗体 */
export function rich(text: string): ReactNode {
  return text.split('*').map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-bold">
        {part}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  )
}

export function Heading({
  children,
  className = ''
}: {
  children: string | string[]
  className?: string
}) {
  const lines = Array.isArray(children) ? children : [children]
  return (
    <h2
      className={`text-balance text-[clamp(1.875rem,3.6vw,2.75rem)] font-light leading-[1.25] tracking-[-0.01em] text-ink-strong ${className}`}
    >
      {lines.map((line) => (
        <span key={line} className={lines.length > 1 ? 'block' : undefined}>
          {rich(line)}
        </span>
      ))}
    </h2>
  )
}

/** 图号：FIG. 01 · 说明 */
export function FigLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="flex items-baseline gap-3.5">
      <span className="font-mono text-xs tracking-[0.08em] text-signal">FIG. {n}</span>
      <span className="text-[15px] text-ink">{children}</span>
    </p>
  )
}

/** 区块上沿的两个十字标记，落在图纸横线与竖线的交点上 */
export function Crosshairs() {
  return (
    <>
      <span aria-hidden className="crosshair -left-[9px] hidden sheet:block" />
      <span aria-hidden className="crosshair -right-[9px] hidden sheet:block" />
    </>
  )
}

const BRACKET: Record<string, string> = {
  tl: '-left-[7px] -top-[7px] border-l-2 border-t-2',
  tr: '-right-[7px] -top-[7px] border-r-2 border-t-2',
  bl: '-bottom-[7px] -left-[7px] border-b-2 border-l-2',
  br: '-bottom-[7px] -right-[7px] border-b-2 border-r-2'
}

/** 图框四角的取景括号；父元素需要 relative */
export function Brackets({ corners = ['tl', 'tr', 'bl', 'br'] }: { corners?: string[] }) {
  return (
    <>
      {corners.map((corner) => (
        <span
          key={corner}
          aria-hidden
          className={`pointer-events-none absolute size-5 border-signal ${BRACKET[corner]}`}
        />
      ))}
    </>
  )
}

/** 图纸上的一个区块：上沿带十字标记，下沿一条发丝线。flush 用于以通栏表格收尾的区块 */
export function Section({
  id,
  flush = false,
  className = '',
  children
}: {
  id?: string
  flush?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={`relative px-5 pt-16 sm:px-8 sm:pt-[4.5rem] ${flush ? '' : 'border-b border-rule pb-16 sm:pb-[4.5rem]'} ${className}`}
    >
      <Crosshairs />
      {children}
    </section>
  )
}

const OS_ICON: Record<Platform, string> = {
  windows: '/icons/os/windows.svg',
  macos: '/icons/os/macos.svg',
  linux: '/icons/os/linux.svg'
}

/** 用 mask 渲染单色系统图标，颜色跟随 currentColor */
export function OsIcon({
  platform,
  className = 'size-5'
}: {
  platform: Platform
  className?: string
}) {
  const url = `url(${OS_ICON[platform]})`
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center'
      }}
    />
  )
}

/** 按取景框裁切的实机截图。maxHeight 限制高度（rem），按比例反推宽度，竖长的取景框不会撑得过高 */
export function CroppedShot({
  shot,
  alt,
  maxHeight = 30
}: {
  shot: Shot & { crop?: Crop }
  alt: string
  maxHeight?: number
}) {
  const crop = shot.crop ?? { x: 0, y: 0, w: 1, h: 1 }
  const ratio = (crop.w * shot.width) / (crop.h * shot.height)
  return (
    <div
      className="relative mx-auto overflow-hidden border border-rule-strong"
      style={{ aspectRatio: ratio, width: `min(100%, ${maxHeight * ratio}rem)` }}
    >
      <img
        src={shot.src}
        alt={alt}
        loading="lazy"
        width={shot.width}
        height={shot.height}
        className="absolute max-w-none"
        style={{
          width: `${100 / crop.w}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`
        }}
      />
    </div>
  )
}

/** 应用窗口外框：给代码绘制的界面示意图套上一致的窗口质感。页面其余部分是直角，只有它保留系统窗口的小圆角 */
export function AppWindow({
  title,
  children,
  className = '',
  toolbar
}: {
  title?: ReactNode
  children: ReactNode
  className?: string
  toolbar?: ReactNode
}) {
  return (
    <div
      className={`overflow-hidden rounded-md border border-rule-strong bg-[#111214] text-left ${className}`}
    >
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] bg-[#17181b] px-3.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        {title && <div className="min-w-0 flex-1 truncate text-[11px] text-slate-400">{title}</div>}
        {toolbar}
      </div>
      {children}
    </div>
  )
}
