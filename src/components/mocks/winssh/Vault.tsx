// 保险箱独立窗口（windows/credential_vault.rs + cards/credential_card.rs）：
// 标题栏 34px、头部（盾牌徽章 + 标题 + 存储徽章 + 生成器/新建）、左栏 224px（分类/分组/导出）、
// 右主区（搜索行 + 卡片）。卡片：徽章 26px、凹槽正文、强度条 3px、标签注脚。
import {
  Copy,
  Download,
  Eye,
  FileCode,
  FolderClosed,
  Key,
  KeyRound,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { Language } from '../../../i18n/LanguageContext'
import { tr } from './copy'
import { C, MONO_FONT, P, UI_FONT, alpha } from './tokens'

type Kind = 'password' | 'key' | 'token'

const KIND_TONE: Record<Kind, string> = { password: P.blue, key: P.amber, token: P.green }
const KIND_ICON: Record<Kind, ReactNode> = {
  password: <KeyRound size={14} />,
  key: <FileCode size={14} />,
  token: <Key size={14} />
}

function IconBtn({ children, color = C.idle }: { children: ReactNode; color?: string }) {
  return <span className="flex shrink-0 items-center justify-center rounded" style={{ width: 22, height: 22, color }}>{children}</span>
}

/** 一行「标签 + 值 + 按钮」 */
function FieldRow({ label, value, mono = true, actions }: { label: string; value: string; mono?: boolean; actions?: ReactNode }) {
  return (
    <div className="flex w-full items-center" style={{ gap: 6 }}>
      <span className="shrink-0" style={{ fontSize: 12, color: C.idle }}>{label}</span>
      <span className="min-w-0 flex-1 truncate" style={{ fontSize: 12, color: C.fg, fontFamily: mono ? MONO_FONT : undefined }}>{value}</span>
      {actions && <span className="flex shrink-0 items-center" style={{ gap: 2 }}>{actions}</span>}
    </div>
  )
}

interface CardData {
  kind: Kind
  name: string
  subtitle: { zh: string; en: string }
  account?: string
  fingerprint?: string
  strength?: boolean
  favorite?: boolean
  tags: string[]
  updated: string
}

const CARDS: CardData[] = [
  {
    kind: 'token',
    name: 'OpenAI API Key',
    subtitle: { zh: 'AI 服务 · API 令牌', en: 'AI services · API token' },
    tags: ['demo'],
    updated: '2026-11-22T15:16:30Z'
  },
  {
    kind: 'password',
    name: 'demo 服务器账号',
    subtitle: { zh: '服务器 · 账号密码', en: 'Servers · Password' },
    account: 'demo',
    strength: true,
    favorite: true,
    tags: ['demo'],
    updated: '2026-11-22T15:16:30Z'
  },
  {
    kind: 'key',
    name: 'demo-ed25519',
    subtitle: { zh: 'SSH 密钥 · Ed25519', en: 'SSH keys · Ed25519' },
    fingerprint: 'SHA256:vPjvAk/JeDAg7g0hzheq9wC8RCCsvWHbzjAgR6q0rcE',
    tags: ['demo'],
    updated: '2026-11-22T15:16:30Z'
  }
]

function CredentialCard({ lang, data }: { lang: Language; data: CardData }) {
  const tone = KIND_TONE[data.kind]
  const masked = tr(lang, 'vault.masked')
  return (
    <div className="flex w-full flex-col" style={{ padding: 10, gap: 8, borderRadius: 6, background: C.surface, border: `1px solid ${C.border}` }}>
      {/* 头 */}
      <div className="flex w-full items-start" style={{ gap: 8 }}>
        <span className="flex shrink-0 items-center justify-center rounded-md" style={{ width: 26, height: 26, background: alpha(tone, 0.12), border: `1px solid ${alpha(tone, 0.35)}`, color: tone }}>
          {KIND_ICON[data.kind]}
        </span>
        <span className="flex min-w-0 flex-1 flex-col" style={{ gap: 2 }}>
          <span className="truncate text-[14px] font-semibold" style={{ color: C.fg }}>{data.name}</span>
          <span className="truncate" style={{ fontSize: 12, color: C.idle }}>{data.subtitle[lang]}</span>
        </span>
        <span className="flex shrink-0 items-center" style={{ gap: 2 }}>
          <IconBtn color={data.favorite ? P.amber : C.idle}><Star size={13} fill={data.favorite ? P.amber : 'none'} /></IconBtn>
          <IconBtn color={P.sky}><Pencil size={13} /></IconBtn>
          <IconBtn color={C.danger}><Trash2 size={13} /></IconBtn>
        </span>
      </div>
      {/* 凹槽正文 */}
      <div className="flex w-full flex-col rounded-md" style={{ gap: 6, padding: 8, background: C.bg, border: `1px solid ${C.border}` }}>
        {data.account && <FieldRow label={tr(lang, 'vault.field_account')} value={data.account} actions={<IconBtn><Copy size={12} /></IconBtn>} />}
        {data.kind === 'password' && (
          <>
            <FieldRow label={tr(lang, 'vault.field_password')} value={masked} actions={<><IconBtn><Eye size={12} /></IconBtn><IconBtn><Copy size={12} /></IconBtn></>} />
            <div className="flex w-full items-center" style={{ gap: 8 }}>
              <span className="relative min-w-0 flex-1 overflow-hidden rounded-full" style={{ height: 3, background: C.bg }}>
                <span className="absolute left-0 top-0 h-full rounded-full" style={{ width: '92%', background: P.green }} />
              </span>
              <span className="shrink-0" style={{ fontSize: 12, color: P.green }}>{tr(lang, 'credential.strength_strong')}</span>
            </div>
          </>
        )}
        {data.kind === 'token' && (
          <FieldRow label={tr(lang, 'vault.field_token')} value={masked} actions={<><IconBtn><Eye size={12} /></IconBtn><IconBtn><Copy size={12} /></IconBtn></>} />
        )}
        {data.kind === 'key' && (
          <>
            <FieldRow label={tr(lang, 'vault.field_fingerprint')} value={data.fingerprint ?? ''} />
            <div className="flex w-full justify-end" style={{ gap: 6 }}>
              <span className="flex shrink-0 items-center rounded-[4px]" style={{ height: 20, gap: 4, paddingLeft: 6, paddingRight: 6, color: C.idle, fontSize: 11 }}><Copy size={12} />{tr(lang, 'vault.copy_public_key')}</span>
              <span className="flex shrink-0 items-center rounded-[4px]" style={{ height: 20, gap: 4, paddingLeft: 6, paddingRight: 6, color: C.idle, fontSize: 11 }}><Download size={12} style={{ color: P.teal }} />{tr(lang, 'vault.save_pem')}</span>
            </div>
          </>
        )}
      </div>
      {/* 注脚 */}
      <div className="flex w-full items-center justify-between" style={{ gap: 8 }}>
        <span className="flex min-w-0 flex-1 flex-wrap items-center" style={{ gap: 4 }}>
          {data.tags.map((tag) => (
            <span key={tag} className="shrink-0 rounded-[3px]" style={{ paddingLeft: 6, paddingRight: 6, border: `1px solid ${C.border}`, color: C.idle, fontFamily: MONO_FONT, fontSize: 12 }}>#{tag}</span>
          ))}
        </span>
        <span className="shrink-0" style={{ fontSize: 12, color: C.idle }}>{tr(lang, 'vault.updated_at', { at: data.updated })}</span>
      </div>
    </div>
  )
}

function CountBadge({ count }: { count: number }) {
  return <span className="shrink-0 rounded-[3px]" style={{ paddingLeft: 4, paddingRight: 4, background: C.surfaceStrong, color: C.idle, fontFamily: MONO_FONT, fontSize: 12 }}>{count}</span>
}

function FilterRow({ icon, label, count, selected }: { icon: ReactNode; label: string; count: number; selected?: boolean }) {
  return (
    <span
      className="flex w-full items-center justify-between rounded-md"
      style={{ gap: 8, height: 30, paddingLeft: 8, paddingRight: 8, background: selected ? alpha(P.blue, 0.15) : 'transparent', border: `1px solid ${selected ? alpha(P.blue, 0.4) : 'transparent'}`, color: selected ? P.teal : C.fgSidebar }}
    >
      <span className="flex min-w-0 flex-1 items-center" style={{ gap: 8 }}>
        <span className="flex shrink-0">{icon}</span>
        <span className="min-w-0 flex-1 truncate" style={{ fontSize: 12 }}>{label}</span>
      </span>
      <CountBadge count={count} />
    </span>
  )
}

function CategoryRow({ label, selected }: { label: string; selected?: boolean }) {
  return (
    <span className="flex w-full items-center rounded-md" style={{ height: 26, paddingLeft: 8, paddingRight: 8, background: selected ? C.surface : 'transparent', color: selected ? P.teal : C.idle, fontSize: 12 }}>
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </span>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <div style={{ paddingLeft: 6, paddingRight: 6, paddingTop: 2, paddingBottom: 2, fontSize: 12, fontWeight: 600, color: C.idle }}>{children}</div>
}

function HeaderBtn({ icon, label, primary }: { icon: ReactNode; label: string; primary?: boolean }) {
  return (
    <span className="flex shrink-0 items-center rounded-md" style={{ height: 28, gap: 6, paddingLeft: 10, paddingRight: 10, background: primary ? P.blue : C.surface, border: primary ? 'none' : `1px solid ${C.border}`, color: primary ? '#fff' : C.fg, fontSize: 12 }}>
      {icon}
      {label}
    </span>
  )
}

/** 完整保险箱窗口 */
export function VaultWindow({ lang }: { lang: Language }) {
  const groups = lang === 'zh' ? ['AI 服务', 'SSH 密钥', '服务器'] : ['AI services', 'SSH keys', 'Servers']
  return (
    <div className="flex h-full w-full flex-col" style={{ background: C.bg, color: C.fg, fontFamily: UI_FONT }}>
      {/* 标题栏 */}
      <div className="flex shrink-0 items-center" style={{ height: 34, gap: 8, paddingLeft: 12, paddingRight: 12, background: C.chrome, borderBottom: `1px solid ${C.border}` }}>
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-[11px] rounded-full" style={{ background: '#ff5f57' }} />
          <span className="size-[11px] rounded-full" style={{ background: '#febc2e' }} />
          <span className="size-[11px] rounded-full" style={{ background: '#28c840' }} />
        </div>
        <ShieldCheck size={14} style={{ color: P.teal }} />
        <span className="min-w-0 flex-1 truncate text-[14px]" style={{ color: C.fg }}>{tr(lang, 'vault_window.window_title')}</span>
      </div>
      {/* 头部 */}
      <div className="flex shrink-0 items-center" style={{ gap: 12, paddingLeft: 12, paddingRight: 12, paddingTop: 10, paddingBottom: 10, background: C.bg, borderBottom: `1px solid ${C.border}` }}>
        <span className="flex shrink-0 items-center justify-center rounded-md" style={{ width: 34, height: 34, background: alpha(P.teal, 0.1), border: `1px solid ${alpha(P.teal, 0.3)}`, color: P.teal }}>
          <ShieldCheck size={18} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col" style={{ gap: 2 }}>
          <span className="flex items-center" style={{ gap: 8 }}>
            <span className="shrink-0 text-[14px] font-semibold">{tr(lang, 'vault_window.title')}</span>
            <span className="shrink-0 rounded-full" style={{ paddingLeft: 6, paddingRight: 6, background: alpha(P.amber, 0.12), border: `1px solid ${alpha(P.amber, 0.35)}`, color: P.amber, fontFamily: MONO_FONT, fontSize: 12 }}>
              {tr(lang, 'vault_window.badge')}
            </span>
          </span>
          <span className="truncate" style={{ fontSize: 12, color: C.idle }}>{tr(lang, 'vault_window.subtitle')}</span>
        </span>
        <span className="flex shrink-0 items-center" style={{ gap: 8 }}>
          <HeaderBtn icon={<Sparkles size={14} style={{ color: P.amber }} />} label={tr(lang, 'vault.generate_password')} />
          <HeaderBtn icon={<FileCode size={14} style={{ color: P.teal }} />} label={tr(lang, 'vault.generate_keypair')} />
          <HeaderBtn icon={<Plus size={14} />} label={tr(lang, 'vault.new_credential')} primary />
        </span>
      </div>
      {/* 主体 */}
      <div className="flex min-h-0 flex-1">
        {/* 左栏 */}
        <div className="flex shrink-0 flex-col justify-between" style={{ width: 224, background: C.bg, borderRight: `1px solid ${C.border}`, color: C.fgSidebar }}>
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden" style={{ padding: 8, gap: 16 }}>
            <div className="flex flex-col" style={{ gap: 2 }}>
              <SectionLabel>{tr(lang, 'vault_window.section_kinds')}</SectionLabel>
              <FilterRow icon={<FolderClosed size={15} style={{ color: P.teal }} />} label={tr(lang, 'vault_window.all')} count={3} selected />
              <FilterRow icon={<KeyRound size={15} style={{ color: P.blue }} />} label={tr(lang, 'credential.kind_password')} count={1} />
              <FilterRow icon={<FileCode size={15} style={{ color: P.amber }} />} label={tr(lang, 'credential.kind_private_key')} count={1} />
              <FilterRow icon={<Key size={15} style={{ color: P.green }} />} label={tr(lang, 'credential.kind_token')} count={1} />
              <FilterRow icon={<Star size={15} style={{ color: P.amber }} fill={P.amber} />} label={tr(lang, 'vault.filter_favorite')} count={1} />
            </div>
            <div className="flex flex-col" style={{ gap: 2, paddingTop: 8, borderTop: `1px solid ${C.border}` }}>
              <SectionLabel>{tr(lang, 'vault_window.section_groups')}</SectionLabel>
              <CategoryRow label={tr(lang, 'vault_window.all_categories')} selected />
              {groups.map((g) => <CategoryRow key={g} label={g} />)}
            </div>
          </div>
          <div className="flex shrink-0 flex-col" style={{ padding: 8, gap: 8, borderTop: `1px solid ${C.border}` }}>
            <span className="flex w-full items-center justify-center rounded-md" style={{ height: 26, gap: 6, background: C.surface, border: `1px solid ${C.border}`, color: C.fgSidebar, fontSize: 12 }}>
              <Download size={13} style={{ color: P.teal }} />
              {tr(lang, 'vault.export_backup')}
            </span>
            <span className="text-center" style={{ fontSize: 12, color: C.idle }}>{tr(lang, 'vault.storage_note')}</span>
          </div>
        </div>
        {/* 右主区 */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between" style={{ gap: 12, paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, background: C.bg, borderBottom: `1px solid ${C.border}` }}>
            <span className="flex min-w-0 items-center rounded-md px-2" style={{ flex: 1, maxWidth: 440, height: 28, gap: 6, background: C.surface, border: `1px solid ${C.inputBorder}`, color: C.idle, fontSize: 12 }}>
              <Search size={15} />
              <span className="truncate">{tr(lang, 'vault.search_placeholder')}</span>
            </span>
            <span className="shrink-0" style={{ fontSize: 12, color: C.idle }}>{tr(lang, 'vault_window.count', { count: 3 })}</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden" style={{ padding: 12, gap: 12, background: C.bg }}>
            {CARDS.map((card) => <CredentialCard key={card.name} lang={lang} data={card} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
