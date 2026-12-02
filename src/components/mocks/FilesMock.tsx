// 文件章节：按应用源码复刻的 SFTP 双栏面板，底部操作条带一条循环的上传进度。
import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from '../../lib/motion'
import { useLanguage } from '../../i18n/LanguageContext'
import { TitleBar } from './winssh/chrome'
import { Scaled } from './winssh/Scale'
import { SftpPanel, type SftpTransfer } from './winssh/Sftp'

export function FilesMock() {
  const { t, lang } = useLanguage()
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const [progress, setProgress] = useState(18)

  useEffect(() => {
    if (!inView || reduceMotion) return
    const id = window.setInterval(() => setProgress((value) => (value >= 92 ? 18 : value + 1)), 120)
    return () => window.clearInterval(id)
  }, [inView, reduceMotion])

  const transfer: SftpTransfer = {
    name: 'demo-assets.zip',
    progress,
    speed: '2.4 MB/s',
    size: '5.0 MB',
    direction: 'up'
  }

  return (
    <div ref={ref}>
      <Scaled width={900} height={320} maxScale={1} label={t.features.chapters.files.title} className="border border-rule-strong">
        <div className="flex h-full flex-col">
          <TitleBar lang={lang} />
          <div className="min-h-0 flex-1">
            <SftpPanel lang={lang} transfer={transfer} />
          </div>
        </div>
      </Scaled>
    </div>
  )
}
