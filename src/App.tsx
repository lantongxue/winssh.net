/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Changelog } from './components/Changelog'
import { Connections } from './components/Connections'
import { Download } from './components/Download'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { MoreFeatures } from './components/MoreFeatures'
import { Navbar } from './components/Navbar'
import { Overview } from './components/Overview'
import { Performance } from './components/Performance'
import { ScrollToTop } from './components/ScrollToTop'
import { WhatsNew } from './components/WhatsNew'
import { LanguageProvider } from './i18n/LanguageContext'
import { useRef } from 'react'
import { useBlockCuts, useScrollTriggerAutoRefresh } from './lib/motion'

export default function App() {
  const sheet = useRef<HTMLDivElement>(null)
  useScrollTriggerAutoRefresh()
  useBlockCuts(sheet)

  return (
    <LanguageProvider>
      <div className="relative min-h-dvh overflow-x-clip sheet:pb-12">
        {/* 图纸：整页内容都画在这张居中的纸上，两侧竖线只在视口比纸宽时出现 */}
        <div
          ref={sheet}
          className="mx-auto flex min-h-dvh max-w-[1296px] flex-col border-rule bg-sheet/70 sheet:border-x sheet:border-b"
        >
          <Navbar />
          <main>
            <Hero />
            <Overview />
            <WhatsNew />
            <Connections />
            <Performance />
            <Features />
            <MoreFeatures />
            <Download />
            <Changelog />
          </main>
          <Footer />
        </div>
        <ScrollToTop />
      </div>
    </LanguageProvider>
  )
}
