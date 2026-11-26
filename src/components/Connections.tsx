import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import type { Dict } from '../i18n/translations'
import { Heading, Section } from './ui'

type GroupKey = 'shell' | 'files' | 'desktop' | 'network'
type TileKey = keyof Dict['connections']['names']

// 「连接周期表」：左上角是协议的默认端口，没有端口的写 null（显示为「本机」）。
// 端口取各协议的通用默认值，应用里新建主机时的默认端口若有不同，以应用为准改这里。
const TILES: { key: TileKey; symbol: string; port: string | null; group: GroupKey }[] = [
  { key: 'ssh', symbol: 'SSH', port: '22', group: 'shell' },
  { key: 'telnet', symbol: 'TEL', port: '23', group: 'shell' },
  { key: 'serial', symbol: 'COM', port: 'tty', group: 'shell' },
  { key: 'local', symbol: 'PTY', port: null, group: 'shell' },
  { key: 'wsl', symbol: 'WSL', port: null, group: 'shell' },
  { key: 'sftp', symbol: 'SFTP', port: '22', group: 'files' },
  { key: 'ftp', symbol: 'FTP', port: '21', group: 'files' },
  { key: 'webdav', symbol: 'DAV', port: '443', group: 'files' },
  { key: 's3', symbol: 'S3', port: '443', group: 'files' },
  { key: 'rdp', symbol: 'RDP', port: '3389', group: 'desktop' },
  { key: 'vnc', symbol: 'VNC', port: '5900', group: 'desktop' },
  { key: 'easytier', symbol: 'ET', port: '11010', group: 'network' }
]

export function Connections() {
  const { t } = useLanguage()
  const [active, setActive] = useState<GroupKey | null>(null)
  const groupTitle = (key: GroupKey) =>
    t.connections.groups.find((group) => group.key === key)?.title ?? ''

  return (
    <Section id="connections">
      <div
        data-block
        className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <Heading>{t.connections.title}</Heading>
        <span className="font-mono text-xs text-ink-dim">{t.connections.portNote}</span>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-6">
        {TILES.map((tile) => {
          const on = active === tile.group
          const dimmed = active !== null && !on
          return (
            <div
              key={tile.key}
              data-block="soft"
              onMouseEnter={() => setActive(tile.group)}
              onMouseLeave={() => setActive(null)}
              className="relative bg-sheet transition-colors duration-200 hover:bg-sheet-raised"
            >
              <div
                className={`flex min-h-[9.25rem] flex-col justify-between px-4 py-3.5 transition-opacity duration-200 ${
                  dimmed ? 'opacity-35' : ''
                }`}
              >
                <div className="flex justify-between gap-2 font-mono text-xs text-ink-dim">
                  <span>{tile.port ?? t.connections.local}</span>
                  <span>{groupTitle(tile.group)}</span>
                </div>
                <div
                  className={`text-[2.5rem] font-bold leading-none tracking-[-0.02em] transition-colors duration-200 ${
                    on ? 'text-signal' : 'text-ink-strong'
                  }`}
                >
                  {tile.symbol}
                </div>
                <div className="text-[13px] text-ink-dim">{t.connections.names[tile.key]}</div>
              </div>
            </div>
          )
        })}
      </div>

      <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.connections.groups.map((group) => {
          const key = group.key as GroupKey
          const on = active === key
          return (
            <li
              key={group.key}
              onMouseEnter={() => setActive(key)}
              onMouseLeave={() => setActive(null)}
              data-block="soft"
              className="relative border-t border-rule pt-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  className={`text-[15px] font-medium transition-colors duration-200 ${
                    on ? 'text-signal' : 'text-ink-strong'
                  }`}
                >
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-ink-dim">
                  ×{TILES.filter((tile) => tile.group === key).length}
                </span>
              </div>
              <p className="mt-1.5 text-pretty text-[13px] leading-[1.65] text-ink-dim">
                {group.desc}
              </p>
            </li>
          )
        })}
      </ul>

      <p className="mt-8 text-pretty text-sm leading-relaxed text-ink-dim">{t.connections.extra}</p>
    </Section>
  )
}
