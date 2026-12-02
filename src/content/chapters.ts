import {
  Activity,
  Bot,
  Container,
  FolderSync,
  Layers,
  Monitor,
  SquareTerminal,
  Vault,
  Waypoints,
  type LucideIcon
} from 'lucide-react'

export type ChapterKey =
  | 'terminal'
  | 'group'
  | 'files'
  | 'desktop'
  | 'monitor'
  | 'docker'
  | 'vault'
  | 'assistant'
  | 'network'

export const CHAPTERS: { key: ChapterKey; Icon: LucideIcon }[] = [
  { key: 'terminal', Icon: SquareTerminal },
  { key: 'group', Icon: Layers },
  { key: 'files', Icon: FolderSync },
  { key: 'desktop', Icon: Monitor },
  { key: 'monitor', Icon: Activity },
  { key: 'docker', Icon: Container },
  { key: 'vault', Icon: Vault },
  { key: 'assistant', Icon: Bot },
  { key: 'network', Icon: Waypoints }
]
