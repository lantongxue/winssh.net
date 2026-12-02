// 复刻界面用到的应用文案，逐项取自 winssh-pro locales/app.yml（zh-CN / en）。
// 界面语言跟随官网语言切换，与真实应用的双语一致。
import type { Language } from '../../../i18n/LanguageContext'

type Entry = { zh: string; en: string }

const STRINGS = {
  'workspace.local_shell': { zh: '本地 Shell', en: 'Local Shell' },
  'command_center.search': { zh: '搜索主机、视图与动作', en: 'Search hosts, views and actions' },
  'sidebar.hosts': { zh: '主机', en: 'Hosts' },
  'sidebar.snippets': { zh: '命令片段', en: 'Snippets' },
  'sidebar.clash': { zh: 'Clash', en: 'Clash' },
  'sidebar.keys': { zh: '保险箱', en: 'Vault' },
  'host_explorer.search_placeholder': { zh: '搜索主机、地址或 #标签', en: 'Search hosts, address or #tag' },
  'host_explorer.filter_all': { zh: '全部', en: 'All' },
  'host_explorer.new_host': { zh: '新建主机', en: 'New host' },
  'host_explorer.status_connected': { zh: '%{count} 已连接', en: '%{count} connected' },
  'host_explorer.status_total': { zh: '共 %{count} 台', en: '%{count} hosts' },
  'host_explorer.status_add': { zh: '新建', en: 'New' },
  'session_info.tunnels': { zh: '端口转发', en: 'Tunnels' },
  'session_info.sftp': { zh: 'SFTP 面板', en: 'SFTP Panel' },
  'session_info.monitor': { zh: '资源监控', en: 'Top Monitor' },
  'session_info.history': { zh: '命令历史', en: 'History' },
  'session_info.duplicate': { zh: '复制会话', en: 'Duplicate Session' },
  'session_info.reconnect': { zh: '重连', en: 'Reconnect' },
  'sftp.follow_cwd_off': { zh: '同步目录：关', en: 'Follow cwd: off' },
  'sftp.follow_cwd_on': { zh: '同步目录：开', en: 'Follow cwd: on' },
  'sftp.col_modified': { zh: '修改时间', en: 'Modified' },
  'sftp.transfers_active': { zh: '传输（%{active}/%{total}）', en: 'Transfers (%{active}/%{total})' },
  'sftp.go': { zh: '前往', en: 'Go' },
  'sftp.filter_placeholder': { zh: '过滤文件名…', en: 'Filter file names…' },
  'sftp.local_workstation': { zh: '本地工作站', en: 'Local workstation' },
  'sftp.quick_jump': { zh: '常用 ▾', en: 'Common ▾' },
  'sftp.col_name': { zh: '名称', en: 'Name' },
  'sftp.col_size': { zh: '大小', en: 'Size' },
  'sftp.col_perm': { zh: '权限', en: 'Perms' },
  'sftp.col_owner': { zh: '所有者', en: 'Owner' },
  'sftp.count_items': { zh: '%{count} 项', en: '%{count} items' },
  'sftp.hint': {
    zh: '双击文件进行编辑；Ctrl/Shift 多选；跨栏拖拽即上传/下载；右键查看更多操作。',
    en: 'Double-click a file to edit it; Ctrl/Shift-click to select several; drag between the panes to upload or download; right-click a row for more.'
  },
  'sftp.transfers': { zh: '传输（%{total}）', en: 'Transfers (%{total})' },
  'monitor.tab_metrics': { zh: '指标', en: 'Metrics' },
  'monitor.tab_processes_count': { zh: '进程（%{count}）', en: 'Procs (%{count})' },
  'docker.tab.containers': { zh: '容器', en: 'Containers' },
  'docker.tab.images': { zh: '镜像', en: 'Images' },
  'docker.tab.services': { zh: '服务', en: 'Services' },
  'docker.tab.nodes': { zh: '节点', en: 'Nodes' },
  'docker.filter.all': { zh: '全部', en: 'All' },
  'docker.filter.running': { zh: '运行中', en: 'Running' },
  'docker.filter.stopped': { zh: '已停止', en: 'Stopped' },
  'docker.search.placeholder': { zh: '搜索名称 / 镜像 / 端口…', en: 'Search name / image / port…' },
  'docker.engine.running_count': { zh: '%{running}/%{total} 运行', en: '%{running}/%{total} running' },
  'docker.swarm.badge': { zh: '%{nodes} 节点 · %{managers} manager', en: '%{nodes} nodes · %{managers} mgr' },
  'docker.state.running': { zh: '运行中', en: 'Running' },
  'docker.action.stop': { zh: '停止', en: 'Stop' },
  'docker.action.restart': { zh: '重启', en: 'Restart' },
  'docker.action.terminal': { zh: '终端', en: 'Terminal' },
  'docker.action.remove': { zh: '删除', en: 'Remove' },
  'docker.detail.overview': { zh: '概览', en: 'Overview' },
  'docker.detail.files': { zh: '文件', en: 'Files' },
  'docker.detail.logs': { zh: '日志', en: 'Logs' },
  'docker.detail.terminal': { zh: '终端', en: 'Terminal' },
  'docker.stats.cpu': { zh: 'CPU', en: 'CPU' },
  'docker.stats.mem': { zh: '内存', en: 'Memory' },
  'docker.stats.net': { zh: '网络', en: 'Network' },
  'docker.stats.pids': { zh: '进程', en: 'Processes' },
  'docker.logs.follow': { zh: '跟随', en: 'Follow' },
  'docker.logs.timestamps': { zh: '时间戳', en: 'Timestamps' },
  'docker.logs.following': { zh: '跟随中 · 向上滚动暂停', en: 'Following · scroll up to pause' },
  'docker.detail.created': { zh: '创建于', en: 'Created' },
  'vault_window.window_title': { zh: 'WinSSH Pro — 保险箱', en: 'WinSSH Pro — Vault' },
  'vault_window.title': { zh: '账号密码与私钥保险箱', en: 'Account, key and token vault' },
  'vault_window.subtitle': {
    zh: '集中存储与管理服务器账号密码、SSH 密钥对与 API 令牌',
    en: 'Server accounts, SSH key pairs and API tokens, stored and managed in one place'
  },
  'vault_window.badge': { zh: '本机存储 · 未加密', en: 'local file · not encrypted' },
  'vault_window.section_kinds': { zh: '凭据分类', en: 'Credentials' },
  'vault_window.section_groups': { zh: '所属分组', en: 'Groups' },
  'vault_window.all': { zh: '全部凭据', en: 'All credentials' },
  'vault_window.all_categories': { zh: '全部目录', en: 'All groups' },
  'vault_window.count': { zh: '共 %{count} 条凭据', en: '%{count} shown' },
  'vault.filter_favorite': { zh: '特别关注', en: 'Starred' },
  'vault.search_placeholder': { zh: '搜索名称、账号、分组或标签', en: 'Search names, accounts, groups or tags' },
  'vault.new_credential': { zh: '新建凭据', en: 'New credential' },
  'vault.generate_password': { zh: '密码生成器', en: 'Password generator' },
  'vault.generate_keypair': { zh: '生成 SSH 密钥对', en: 'Generate an SSH key pair' },
  'vault.field_account': { zh: '账号:', en: 'Account:' },
  'vault.field_password': { zh: '密码:', en: 'Password:' },
  'vault.field_token': { zh: '令牌:', en: 'Token:' },
  'vault.field_fingerprint': { zh: '指纹:', en: 'Fingerprint:' },
  'vault.copy_public_key': { zh: '公钥', en: 'Public key' },
  'vault.save_pem': { zh: '另存为 .pem', en: 'Save as .pem' },
  'vault.updated_at': { zh: '更新于 %{at}', en: 'updated %{at}' },
  'vault.storage_note': {
    zh: '存储在本机数据库中 —— 暂未加密，不会上传至任何地方。',
    en: 'Stored in the local database file — not encrypted yet, and never sent anywhere.'
  },
  'vault.export_backup': { zh: '导出保险箱备份', en: 'Export a backup' },
  'vault.masked': { zh: '••••••••••••', en: '••••••••••••' },
  'credential.kind_password': { zh: '账号密码', en: 'Password' },
  'credential.kind_private_key': { zh: 'SSH 私钥', en: 'SSH key' },
  'credential.kind_token': { zh: 'API 令牌', en: 'API token' },
  'credential.strength_strong': { zh: '强', en: 'strong' },
  'activity.settings': { zh: '设置', en: 'Settings' }
} satisfies Record<string, Entry>

export type CopyKey = keyof typeof STRINGS

/** 取一条文案，%{name} 占位符用 params 填充 */
export function tr(lang: Language, key: CopyKey, params?: Record<string, string | number>): string {
  let text: string = STRINGS[key][lang]
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replace(`%{${name}}`, String(value))
    }
  }
  return text
}
