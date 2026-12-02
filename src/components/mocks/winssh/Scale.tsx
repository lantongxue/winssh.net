import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/**
 * 把固定设计尺寸的界面等比缩放到容器宽度。
 * 复刻按应用真实像素搭版，再用 transform 整体缩放——比例与真实窗口一致，
 * 文字仍是矢量、缩放后不糊。maxScale 限制放大：章节小图保持 1:1 居中。
 */
export function Scaled({
  width,
  height,
  maxScale = Infinity,
  label,
  className = '',
  children
}: {
  width: number
  height: number
  maxScale?: number
  label: string
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => setScale(Math.min(node.clientWidth / width, maxScale))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(node)
    return () => ro.disconnect()
  }, [width, maxScale])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={`relative mx-auto overflow-hidden ${className}`}
      style={{
        aspectRatio: `${width} / ${height}`,
        width: `min(100%, ${Math.round(width * maxScale)}px)`
      }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width,
          height,
          transform: scale === null ? undefined : `scale(${scale})`,
          visibility: scale === null ? 'hidden' : 'visible'
        }}
      >
        {children}
      </div>
    </div>
  )
}
