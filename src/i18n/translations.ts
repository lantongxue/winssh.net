// 官网只描述 winssh-pro 源码里已经落地的能力；尚未实现或不对外介绍的功能不要写进来。

const zh = {
  meta: {
    title: 'WinSSH Pro — 集大成者 · 原生跨平台 SSH 与远程连接工作台',
    description:
      'WinSSH Pro 是使用 Rust 开发的跨平台远程连接工具，支持 SSH、SFTP、FTP、S3、WebDAV、RDP、VNC、Telnet、串口与 EasyTier 组网，并提供资源监控、Docker 管理与 AI 助手。界面由 GPU 渲染，目标帧率 120 FPS。免费开源，支持 Windows、macOS 与 Linux。'
  },
  nav: {
    whatsNew: '新特性',
    connections: '连接',
    performance: '性能',
    features: '功能',
    download: '下载',
    changelog: '更新日志',
    github: 'GitHub',
    downloadCta: '免费下载',
    menu: '菜单',
    language: 'Switch to English'
  },
  hero: {
    // 中文首屏标题是品牌字标「集大成者」，用专门的衬线字形；副标是它的英文说法，英文版反过来。
    // 其余标题里用 *星号* 标出加粗的词
    title: ['集大成者'],
    kicker: 'All in One. All Native.',
    desc: '支持 SSH、SFTP、RDP、VNC、串口与 EasyTier 组网，并集成 Docker 管理与 AI 助手。使用 Rust 编写，界面由 GPU 渲染，免费开源。',
    comingSoon: '首个正式版即将发布',
    ctaDownload: '下载 {os} 版',
    ctaDownloadGeneric: '免费下载',
    ctaGithub: 'GitHub 源码'
  },
  specs: [
    { label: '内核', value: 'Rust + GPUI' },
    { label: '渲染', value: '120 FPS / 8.3 ms' },
    { label: '平台', value: 'Windows · macOS · Linux' },
    { label: '许可', value: 'Apache-2.0 开源' }
  ],
  overview: {
    fig: '工作台总览',
    alt: 'WinSSH Pro 界面：主机列表、SSH 终端、资源监控与 SFTP 文件面板',
    // 顺序与 Overview.tsx 里的图钉坐标一一对应
    pins: [
      { title: '主机列表', desc: '按分组、标签与协议整理主机，悬停后可直接连接。' },
      { title: 'GPU 终端', desc: '基于 alacritty 终端内核，由 GPU 渲染，最多支持四个分屏。' },
      { title: '资源监控', desc: '连接后自动采集指标，服务器端无需安装代理程序。' },
      {
        title: '会话侧栏',
        desc: '监控、Docker、端口转发、命令历史与 AI 助手集中在右侧栏。',
        badge: 'v0.1.0'
      },
      { title: 'SFTP 双栏', desc: '目录随终端同步切换，支持拖拽传输。' }
    ]
  },
  whatsNew: {
    fig: 'v0.1 新特性',
    title: ['*Docker* 与 Swarm，', '现已集成到会话侧栏。'],
    desc: '通过已建立的 SSH 会话访问 Docker Engine API，服务器无需额外开放端口。',
    rows: [
      { label: '接入', value: '复用 SSH 会话访问 Engine API' },
      { label: '容器', value: '概览 · 文件 · 日志 · 终端' },
      { label: 'Swarm', value: '服务 · 节点 · 任务 · 扩缩容' }
    ],
    dockerAlt: 'Docker 容器详情与流式日志',
    vault: {
      title: '凭据保险箱',
      desc: '分类保存账号密码、SSH 私钥与 API 令牌，新建主机时可直接引用。数据仅保存在本机。',
      alt: '凭据保险箱：分类与凭据卡片'
    },
    themes: {
      title: '21 套内置主题',
      desc: '可在设置中切换界面主题。终端另有 {count} 套配色方案，见下方预览。'
    },
    wsl: {
      title: 'WSL 与远程桌面',
      desc: 'WSL 会话现已支持与 SSH 相同的文件管理栏和资源监控；RDP 会话可在本地播放远端音频。',
      rows: [
        { label: 'v0.1.0', value: '右侧会话侧栏 · Swarm 支持' },
        { label: 'v0.1.1', value: 'WSL 文件管理栏 · RDP 远端声音' },
        { label: 'v0.1.2', value: 'WSL 资源监控 · CPU 每核环形图' }
      ]
    }
  },
  connections: {
    title: '*12 种*连接类型，统一管理。',
    portNote: '左上角：默认端口',
    local: '本机',
    groups: [
      { key: 'shell', title: '终端', desc: '远程与本地 Shell 共用同一终端内核。' },
      { key: 'files', title: '文件', desc: '服务器文件、网络存储与对象存储，使用同一文件面板浏览。' },
      { key: 'desktop', title: '桌面', desc: '在标签页中访问 Windows 与 Linux 图形桌面。' },
      { key: 'network', title: '网络', desc: '通过组网、转发与代理，访问位于 NAT 后或内网中的主机。' }
    ],
    names: {
      ssh: 'Secure Shell',
      telnet: 'Telnet',
      serial: '串口',
      local: '本地终端',
      wsl: 'WSL 发行版',
      sftp: 'SFTP 文件传输',
      ftp: 'FTP / FTPS',
      webdav: 'WebDAV',
      s3: 'S3 对象存储',
      rdp: 'RDP 远程桌面',
      vnc: 'VNC 远程桌面',
      easytier: 'EasyTier 组网'
    },
    extra: '此外支持端口转发（-L / -R / -D）、SOCKS5 代理与 ProxyJump 跳板，可全局配置或按主机单独设置。'
  },
  performance: {
    fig: '帧预算',
    title: '目标 *120* FPS，单帧预算 *8.3* 毫秒。',
    desc: 'WinSSH Pro 使用 Rust 编写，界面基于 Zed 团队开源的 GPUI 框架，由 GPU 直接渲染，不依赖浏览器内核或 WebView。',
    frameLabel: '1 帧 = 8.3 ms',
    stats: [
      { value: '120 FPS', label: '目标渲染帧率' },
      { value: '8.3 ms', label: '单帧时间预算' },
      { value: '0', label: '浏览器内核或 WebView 依赖' }
    ],
    gpuTitle: '各平台原生图形接口',
    stackTitle: '构建于',
    fpsTip: '可在「设置 → 通用」中开启帧率监视器，查看实际帧率。'
  },
  features: {
    title: '*核心功能*一览。',
    desc: '按使用场景分为八个章节，可点击标签或使用方向键切换。',
    chapters: {
      terminal: {
        tag: '终端',
        title: '基于 GPU 渲染的终端。',
        desc: '基于 alacritty 终端内核，由 GPU 逐帧渲染。大量日志持续输出时，输入仍能及时响应。',
        points: [
          '支持左右或上下分屏，新窗格复用同一条 SSH 连接',
          '10 套终端配色，包括 Dracula、Nord、Tokyo Night、Catppuccin 等',
          '识别 Shell 提示符，按主机保存命令历史，可直接重新执行',
          '终端内搜索，支持正则表达式与区分大小写',
          '内置 ZMODEM，可在终端内使用 rz / sz 传输文件',
          '本地终端、WSL 发行版与远程会话可同时打开'
        ]
      },
      group: {
        tag: '会话组与广播',
        title: '一次敲键，同步到整组主机。',
        desc: '把多台主机的会话编成一个会话组，在同一标签页里分屏排布。开启命令广播后，在任意窗格输入的命令会实时同步到组内所有在线主机，批量巡检与发布不再逐台重复。',
        points: [
          '会话组与普通单机标签并存，吸纳或拆出会话都不断开 SSH 连接',
          '命令广播一键开关（⌘⇧B），琥珀色高亮正在接收广播的窗格',
          '可单独静音某个窗格，或精细勾选参与广播的主机',
          '自动网格、左右并排、上下叠放多种分屏，单窗格可临时最大化',
          '高危广播命令执行前轻确认，避免误触同步到全部主机',
          '右侧监控、Docker 与 SFTP 自动跟随当前焦点窗格'
        ]
      },
      files: {
        tag: '文件',
        title: '与终端联动的文件管理。',
        desc: 'SFTP 面板停靠在终端下方，左右分别显示本地与远程目录。终端切换目录时，文件列表同步跳转。',
        points: [
          '支持在双栏之间拖拽传输，也可从系统文件管理器直接拖入',
          '文件列表跟随终端当前目录，无需手动定位路径',
          '传输队列支持整个目录，可暂停、继续或取消',
          '双击即可编辑远程文件，支持约 35 种语言的语法高亮',
          '图形化修改文件权限，支持八进制输入与常用预设',
          'FTP / FTPS、WebDAV 与 S3 可作为独立文件主机打开；S3 内置 AWS、阿里云 OSS、腾讯云 COS、七牛云 Kodo 与 MinIO 预设'
        ]
      },
      desktop: {
        tag: '远程桌面',
        title: '内置 RDP 与 VNC 客户端。',
        desc: '远程桌面会话与终端会话在同一组标签页中打开，无需另装客户端。',
        points: [
          'RDP 支持 NLA 与 TLS，可按网络状况选择画质档位',
          '剪贴板双向同步，RDP 会话支持文件复制粘贴',
          '远程分辨率随窗口自动调整，支持全屏、适应窗口与 1:1 显示',
          'VNC 支持 Tight / ZRLE 编码，帧率最高 60 FPS',
          '剪贴板可指定 GBK、Big5、Shift_JIS 等字符集',
          '可发送 Ctrl+Alt+Del，标签页实时显示延迟与吞吐量'
        ]
      },
      monitor: {
        tag: '监控',
        title: '无需代理的服务器监控。',
        desc: '建立连接后即开始采集，服务器端无需安装代理程序。CPU、内存、磁盘与网络指标实时刷新，适用于 Linux 主机。',
        points: [
          'CPU、内存与 Swap、根分区、网络收发、系统负载与运行时长',
          '完整进程列表，支持筛选与结束进程',
          '诊断面板可将 top、df、netstat、journalctl 等常用命令发送到终端',
          '可按主机单独设置采样间隔',
          '面板收起后，状态栏仍显示关键指标'
        ]
      },
      docker: {
        tag: 'Docker',
        title: '容器与 Swarm 管理。',
        desc: '通过现有 SSH 会话访问 Docker Engine API，在右侧栏中管理容器与 Swarm，查看日志、资源统计与容器内文件，并可打开容器终端。',
        points: [
          '容器、镜像、服务与节点分栏列出，显示状态与运行时长',
          '容器详情实时刷新 CPU、内存、网络与进程统计',
          '日志流式输出，可显示时间戳；向上滚动时暂停跟随',
          '浏览容器内文件、打开容器终端，支持停止、重启与删除',
          '管理 Swarm 服务、节点与任务，支持扩缩容',
          '复用 SSH 连接访问 Engine API，服务器无需额外开放端口'
        ]
      },
      vault: {
        tag: '凭据',
        title: '集中管理密码与密钥。',
        desc: '分类保存账号密码、SSH 私钥与 API 令牌，可按分组、标签与星标整理。新建主机时可直接引用已保存的凭据。',
        points: [
          '账号密码、SSH 私钥、API 令牌分类管理',
          '支持分组、标签与星标，可按名称、账号或标签搜索',
          '星标凭据集中显示在「特别关注」中',
          'SSH 私钥显示指纹，可复制公钥或导出为 .pem 文件',
          '新建主机时直接引用凭据，无需重复输入',
          '数据仅保存在本机数据库，不会上传'
        ]
      },
      assistant: {
        tag: 'AI 助手',
        title: '可执行命令的 AI 助手。',
        desc: '描述需要完成的任务后，助手会拆解步骤，在当前会话中执行命令并读取输出，逐步定位问题。默认情况下，每条命令执行前都需要你确认。',
        points: [
          '兼容 OpenAI 与 Anthropic 接口，内置 OpenAI、Claude、DeepSeek、智谱 GLM、通义千问预设',
          '支持自定义接口地址，可接入自建模型服务',
          '在当前 SSH 会话中执行命令并读取结果',
          '默认逐条确认，也可切换为自动执行模式',
          '支持粘贴截图，由具备视觉能力的模型分析报错信息',
          '对话记录仅保存在本机'
        ]
      },
      network: {
        tag: '组网与转发',
        title: '无公网 IP 的主机同样可达。',
        desc: '内置 EasyTier 组网，可将家中 NAS、办公室工作站与云服务器组成虚拟局域网。NAT 穿透成功时直连，失败时经中继转发。',
        points: [
          'P2P 组网：虚拟 IP、NAT 穿透与子网代理',
          '提供无需管理员权限的 SOCKS5 模式，也可使用虚拟网卡',
          '显示各节点的连接方式（直连或中继）、延迟、丢包率与流量',
          '主机可设置为经组网连接，打开时自动加入网络',
          '端口转发：本地 -L、远程 -R、动态 SOCKS5 -D，连接建立后自动启用',
          '每条规则实时显示流量与连接数，可复制等效的 ssh 命令'
        ]
      }
    },
    schemeLabel: '终端配色',
    schemeHint: '点击切换预览，均为应用内置配色'
  },
  more: {
    title: '*其他*功能。',
    items: [
      {
        icon: 'key',
        title: '密钥与密码生成',
        desc: '可生成 Ed25519、RSA-4096 与 ECDSA P-384 密钥，以及附带强度评估的随机密码。'
      },
      {
        icon: 'backup',
        title: '加密备份',
        desc: '定时备份至 WebDAV 或 S3，可选 AES-256-GCM 加密，保留多个快照并支持恢复。'
      },
      {
        icon: 'fingerprint',
        title: '主机指纹校验',
        desc: '首次连接时显示 SHA-256 指纹，确认后保存；受信任主机可集中查看与管理。'
      },
      {
        icon: 'command',
        title: '命令面板',
        desc: '按 ⌘K / Ctrl+K 搜索主机、切换视图或执行操作，全程可用键盘完成。'
      },
      {
        icon: 'snippet',
        title: '代码片段',
        desc: '使用 {{参数}} 编写常用命令，发送前填写参数值；内置 Docker、Nginx、MySQL 等模板。'
      },
      {
        icon: 'hosts',
        title: '主机管理',
        desc: '支持分组、标签、按协议筛选与拖拽排序，卡片上实时显示在线状态与延迟。'
      },
      {
        icon: 'tray',
        title: '托盘常驻',
        desc: '关闭窗口后最小化到系统托盘，会话保持连接；再次启动时激活已有窗口。'
      },
      {
        icon: 'language',
        title: '双语与主题',
        desc: '界面支持中文与英文，深浅色主题可跟随系统或手动切换。'
      }
    ]
  },
  download: {
    title: '下载 *WinSSH Pro*。',
    desc: '提供 Windows、macOS 与 Linux 版本，各平台均有 x64 与 ARM64 原生构建。基于 Apache-2.0 协议开源，免费使用。',
    recommended: '适用于当前系统',
    other: '全部平台',
    kinds: {
      installer: '安装程序',
      portable: '免安装版',
      dmg: '磁盘映像',
      deb: 'Debian / Ubuntu',
      rpm: 'Fedora / RHEL',
      archive: '压缩包'
    },
    arch: {
      x64: 'x64',
      arm64: 'ARM64',
      macArm64: 'Apple 芯片',
      macX64: 'Intel 芯片'
    },
    requirements: {
      windows: 'Windows 10 / 11',
      macos: 'macOS 10.15 及以上',
      linux: 'deb / rpm 发行版'
    },
    macTip: '首次打开时如被系统阻止，请前往「系统设置 → 隐私与安全性」，点按「仍要打开」。',
    loading: '正在获取最新版本…',
    error: '暂时无法获取版本信息，请前往 GitHub 下载。',
    empty: {
      title: '首个正式版即将发布',
      desc: '安装包发布到 GitHub Releases 后将显示在此处。如需接收发布通知，可在 GitHub 仓库页选择 Watch → Releases。',
      cta: '前往 GitHub'
    },
    releaseNotes: '发行说明',
    publishedOn: '{date} 发布',
    noAsset: '该平台暂无安装包'
  },
  changelog: {
    title: '*修订*记录。',
    desc: '各版本的变更内容，数据来自 GitHub Releases。',
    empty: '暂无发布记录。',
    error: '暂时无法获取更新日志。',
    viewAll: '在 GitHub 查看全部版本',
    expand: '展开全部',
    collapse: '收起',
    latest: '最新',
    prerelease: '预览版'
  },
  footer: {
    tagline: '集大成者',
    desc: '原生跨平台的 SSH 与远程连接工作台。',
    repo: '源代码',
    issues: '问题反馈',
    releases: '发行版本',
    copyright: '© {year} WinSSH Pro 贡献者',
    backToTop: '回到顶部'
  }
}

export type Dict = typeof zh

const en: Dict = {
  meta: {
    title:
      'WinSSH Pro — All in One. All Native. · The native cross-platform SSH & remote workspace',
    description:
      'WinSSH Pro is a cross-platform remote connection tool written in Rust. It supports SSH, SFTP, FTP, S3, WebDAV, RDP, VNC, Telnet, serial and EasyTier mesh networking, with resource monitoring, Docker management and an AI assistant. GPU-rendered UI targeting 120 FPS. Free and open source for Windows, macOS and Linux.'
  },
  nav: {
    whatsNew: 'What’s new',
    connections: 'Connections',
    performance: 'Performance',
    features: 'Features',
    download: 'Download',
    changelog: 'Changelog',
    github: 'GitHub',
    downloadCta: 'Download',
    menu: 'Menu',
    language: '切换到中文'
  },
  hero: {
    title: ['All in *One*.', 'All *Native*.'],
    kicker: '集大成者',
    desc: 'SSH, SFTP, RDP, VNC, serial and EasyTier mesh networking, with built-in Docker management and an AI assistant. Written in Rust, GPU-rendered, free and open source.',
    comingSoon: 'First release coming soon',
    ctaDownload: 'Download for {os}',
    ctaDownloadGeneric: 'Download free',
    ctaGithub: 'View on GitHub'
  },
  specs: [
    { label: 'Core', value: 'Rust + GPUI' },
    { label: 'Rendering', value: '120 FPS / 8.3 ms' },
    { label: 'Platforms', value: 'Windows · macOS · Linux' },
    { label: 'License', value: 'Apache-2.0' }
  ],
  overview: {
    fig: 'Workspace overview',
    alt: 'WinSSH Pro: host list, SSH terminal, resource monitor and SFTP file panel',
    pins: [
      { title: 'Host list', desc: 'Hosts organized by group, tag and protocol. Hover a row to connect.' },
      {
        title: 'GPU terminal',
        desc: 'Built on the alacritty terminal core and rendered on the GPU, with up to four split panes.'
      },
      {
        title: 'Resource monitor',
        desc: 'Collects metrics once connected. No agent required on the server.'
      },
      {
        title: 'Session sidebar',
        desc: 'Monitoring, Docker, port forwarding, command history and the AI assistant in one sidebar.',
        badge: 'v0.1.0'
      },
      { title: 'SFTP panes', desc: 'Follows the terminal’s working directory. Drag and drop to transfer.' }
    ]
  },
  whatsNew: {
    fig: 'New in v0.1',
    title: ['*Docker* and Swarm,', 'now in the session sidebar.'],
    desc: 'Accesses the Docker Engine API through your existing SSH session. No additional ports need to be opened on the server.',
    rows: [
      { label: 'Access', value: 'Engine API over the existing SSH session' },
      { label: 'Containers', value: 'Overview · Files · Logs · Terminal' },
      { label: 'Swarm', value: 'Services · Nodes · Tasks · Scaling' }
    ],
    dockerAlt: 'Docker container details with streaming logs',
    vault: {
      title: 'Credential vault',
      desc: 'Stores account passwords, SSH private keys and API tokens by category, ready to reference when creating a host. Data stays on this machine.',
      alt: 'Credential vault: categories and credential cards'
    },
    themes: {
      title: '21 built-in themes',
      desc: 'Switch the interface theme in Settings. The terminal has {count} separate color schemes, previewed below.'
    },
    wsl: {
      title: 'WSL and remote desktop',
      desc: 'WSL sessions now have the same file panel and resource monitor as SSH, and RDP sessions can play remote audio locally.',
      rows: [
        { label: 'v0.1.0', value: 'Session sidebar · Swarm support' },
        { label: 'v0.1.1', value: 'WSL file panel · RDP remote audio' },
        { label: 'v0.1.2', value: 'WSL resource monitor · Per-core CPU rings' }
      ]
    }
  },
  connections: {
    title: '*12* connection types, managed in one place.',
    portNote: 'Top left: default port',
    local: 'local',
    groups: [
      { key: 'shell', title: 'Shells', desc: 'Remote and local shells share the same terminal core.' },
      {
        key: 'files',
        title: 'Files',
        desc: 'Server files, network storage and object storage in a single file panel.'
      },
      { key: 'desktop', title: 'Desktops', desc: 'Windows and Linux graphical desktops in a tab.' },
      {
        key: 'network',
        title: 'Networks',
        desc: 'Mesh networking, forwarding and proxies for hosts behind NAT or on private networks.'
      }
    ],
    names: {
      ssh: 'Secure Shell',
      telnet: 'Telnet',
      serial: 'Serial port',
      local: 'Local shell',
      wsl: 'WSL distros',
      sftp: 'SFTP file transfer',
      ftp: 'FTP / FTPS',
      webdav: 'WebDAV',
      s3: 'S3 object storage',
      rdp: 'RDP remote desktop',
      vnc: 'VNC remote desktop',
      easytier: 'EasyTier mesh'
    },
    extra: 'Also supports port forwarding (-L / -R / -D), SOCKS5 proxies and ProxyJump, configured globally or per host.'
  },
  performance: {
    fig: 'Frame budget',
    title: '*120* FPS target. *8.3* ms per frame.',
    desc: 'WinSSH Pro is written in Rust on GPUI, the open-source UI framework from the Zed team, and rendered directly on the GPU. It does not depend on a browser engine or WebView.',
    frameLabel: '1 frame = 8.3 ms',
    stats: [
      { value: '120 FPS', label: 'Target frame rate' },
      { value: '8.3 ms', label: 'Time budget per frame' },
      { value: '0', label: 'Browser engine or WebView dependencies' }
    ],
    gpuTitle: 'Native graphics on every platform',
    stackTitle: 'Built on',
    fpsTip: 'To check the actual frame rate, enable the frame-rate monitor in Settings → General.'
  },
  features: {
    title: 'Core *features*.',
    desc: 'Grouped into eight areas by use case. Click a tab or use the arrow keys to switch.',
    chapters: {
      terminal: {
        tag: 'Terminal',
        title: 'A GPU-rendered terminal.',
        desc: 'Built on the alacritty terminal core and rendered frame by frame on the GPU. Input stays responsive under heavy log output.',
        points: [
          'Horizontal or vertical splits; new panes reuse the same SSH connection',
          '10 terminal color schemes, including Dracula, Nord, Tokyo Night and Catppuccin',
          'Prompt-aware command history, saved per host and re-runnable',
          'In-terminal search with regex and case-sensitive matching',
          'Built-in ZMODEM for rz / sz file transfer inside the terminal',
          'Local shells, WSL distros and remote sessions can be open at the same time'
        ]
      },
      group: {
        tag: 'Session groups',
        title: 'Type once, run it across the whole group.',
        desc: 'Group several host sessions into one dock tab and lay them out side by side. With command broadcast on, anything you type in one pane is sent live to every online host in the group — batch checks and rollouts without repeating yourself per machine.',
        points: [
          'Groups live alongside single-host tabs; absorbing or detaching a session never drops the SSH connection',
          'Toggle command broadcast with ⌘⇧B; participating panes glow amber',
          'Mute a single pane, or pick exactly which hosts receive the broadcast',
          'Auto grid, side-by-side or stacked splits, with any pane temporarily maximizable',
          'A light confirmation before high-risk broadcast commands, to prevent accidental fleet-wide runs',
          'Monitor, Docker and SFTP on the right follow the focused pane'
        ]
      },
      files: {
        tag: 'Files',
        title: 'File management linked to the terminal.',
        desc: 'The SFTP panel docks below the terminal, showing local and remote directories side by side. When the terminal changes directory, the file list follows.',
        points: [
          'Drag between panes, or drop files in from the system file manager',
          'The file list tracks the terminal’s working directory',
          'Transfer queue with folder support, pause, resume and cancel',
          'Double-click to edit remote files, with syntax highlighting for about 35 languages',
          'Graphical permission editing with octal input and common presets',
          'FTP / FTPS, WebDAV and S3 can be opened as standalone file hosts; S3 includes presets for AWS, Alibaba Cloud OSS, Tencent COS, Qiniu Kodo and MinIO'
        ]
      },
      desktop: {
        tag: 'Remote desktop',
        title: 'Built-in RDP and VNC clients.',
        desc: 'Remote desktop sessions open in the same tab bar as terminal sessions, with no separate client required.',
        points: [
          'RDP with NLA and TLS, and quality presets for different network conditions',
          'Two-way clipboard sync, including file copy and paste over RDP',
          'Remote resolution adapts to the window, with fullscreen, fit-to-window and 1:1 modes',
          'VNC with Tight / ZRLE encodings at up to 60 FPS',
          'Configurable clipboard charsets, including GBK, Big5 and Shift_JIS',
          'Send Ctrl+Alt+Del; each tab shows live latency and throughput'
        ]
      },
      monitor: {
        tag: 'Monitoring',
        title: 'Agentless server monitoring.',
        desc: 'Data collection starts once the connection is established, with nothing installed on the server. CPU, memory, disk and network metrics update in real time on Linux hosts.',
        points: [
          'CPU, memory and swap, root disk, network I/O, load average and uptime',
          'Full process list with filtering and process termination',
          'A diagnostics panel that sends common commands such as top, df, netstat and journalctl to the terminal',
          'Configurable sampling interval per host',
          'When the panel is collapsed, key metrics remain in the status bar'
        ]
      },
      docker: {
        tag: 'Docker',
        title: 'Container and Swarm management.',
        desc: 'Accesses the Docker Engine API through your existing SSH session. Manage containers and Swarm from the right-hand sidebar, view logs, resource stats and container files, and open a shell inside a container.',
        points: [
          'Containers, images, services and nodes in separate tabs, with status and uptime',
          'Live CPU, memory, network and process stats for each container',
          'Streaming logs with optional timestamps; following pauses when you scroll up',
          'Browse container files, open a container terminal, and stop, restart or remove containers',
          'Manage Swarm services, nodes and tasks, including scaling',
          'Reuses the SSH connection for Engine API access; no additional ports opened on the server'
        ]
      },
      vault: {
        tag: 'Credentials',
        title: 'Centralized password and key management.',
        desc: 'Stores account passwords, SSH private keys and API tokens by category, organized with groups, tags and stars. Saved credentials can be referenced directly when creating a host.',
        points: [
          'Account passwords, SSH private keys and API tokens managed by category',
          'Groups, tags and stars; search by name, account or tag',
          'Starred credentials collected in a dedicated Favorites view',
          'SSH keys show their fingerprint; copy the public key or export as .pem',
          'Reference saved credentials when creating a host instead of re-entering them',
          'Stored only in the local database and never uploaded'
        ]
      },
      assistant: {
        tag: 'AI assistant',
        title: 'An AI assistant that can run commands.',
        desc: 'Describe the task, and the assistant breaks it into steps, runs commands in the current session and reads the output to narrow down the problem. By default, every command requires your confirmation before it runs.',
        points: [
          'Compatible with OpenAI and Anthropic APIs, with presets for OpenAI, Claude, DeepSeek, Zhipu GLM and Qwen',
          'Custom endpoints for self-hosted model services',
          'Runs commands in the active SSH session and reads the results',
          'Confirm each command by default, or switch to automatic execution',
          'Paste screenshots for a vision-capable model to analyze error messages',
          'Conversation history is stored only on your machine'
        ]
      },
      network: {
        tag: 'Networking',
        title: 'Reach hosts without a public IP.',
        desc: 'Built-in EasyTier mesh networking connects a home NAS, office workstation and cloud servers into one virtual LAN. Connections are direct when NAT traversal succeeds and relayed when it does not.',
        points: [
          'P2P mesh with virtual IPs, NAT traversal and subnet proxy',
          'SOCKS5 mode without administrator privileges, or a virtual network adapter',
          'Per-peer connection type (direct or relayed), latency, packet loss and traffic',
          'Hosts can be set to connect through the mesh, joining it automatically',
          'Port forwarding: local -L, remote -R and dynamic SOCKS5 -D, enabled once connected',
          'Live traffic and connection counts per rule, with the equivalent ssh command available to copy'
        ]
      }
    },
    schemeLabel: 'Color scheme',
    schemeHint: 'Click to preview. All schemes ship with the app.'
  },
  more: {
    title: 'Additional *features*.',
    items: [
      {
        icon: 'key',
        title: 'Key & password generator',
        desc: 'Generates Ed25519, RSA-4096 and ECDSA P-384 keys, as well as random passwords with a strength indicator.'
      },
      {
        icon: 'backup',
        title: 'Encrypted backups',
        desc: 'Scheduled backups to WebDAV or S3 with optional AES-256-GCM encryption, multiple retained snapshots and restore.'
      },
      {
        icon: 'fingerprint',
        title: 'Host key verification',
        desc: 'Shows the SHA-256 fingerprint on first connection and saves it after confirmation. Trusted hosts can be reviewed in one place.'
      },
      {
        icon: 'command',
        title: 'Command palette',
        desc: 'Press ⌘K / Ctrl+K to search hosts, switch views and run actions from the keyboard.'
      },
      {
        icon: 'snippet',
        title: 'Snippets',
        desc: 'Write frequently used commands with {{placeholders}} and fill in values before sending. Includes templates for Docker, Nginx and MySQL.'
      },
      {
        icon: 'hosts',
        title: 'Host management',
        desc: 'Groups, tags, protocol filters and drag-and-drop ordering, with live status and latency on each card.'
      },
      {
        icon: 'tray',
        title: 'System tray',
        desc: 'Closing the window minimizes the app to the system tray and keeps sessions connected. Launching it again brings up the existing window.'
      },
      {
        icon: 'language',
        title: 'Language and appearance',
        desc: 'Chinese and English interfaces; light and dark themes follow the system or can be set manually.'
      }
    ]
  },
  download: {
    title: 'Download *WinSSH Pro*.',
    desc: 'Available for Windows, macOS and Linux, with native x64 and ARM64 builds for each platform. Free and open source under Apache-2.0.',
    recommended: 'For your system',
    other: 'All platforms',
    kinds: {
      installer: 'Installer',
      portable: 'Portable',
      dmg: 'Disk image',
      deb: 'Debian / Ubuntu',
      rpm: 'Fedora / RHEL',
      archive: 'Archive'
    },
    arch: {
      x64: 'x64',
      arm64: 'ARM64',
      macArm64: 'Apple silicon',
      macX64: 'Intel'
    },
    requirements: {
      windows: 'Windows 10 / 11',
      macos: 'macOS 10.15 or later',
      linux: 'deb / rpm distributions'
    },
    macTip:
      'If macOS blocks the first launch, open System Settings → Privacy & Security and click “Open Anyway”.',
    loading: 'Fetching the latest release…',
    error: 'Unable to load release information. Please download from GitHub.',
    empty: {
      title: 'First release coming soon',
      desc: 'Installers will appear here once published to GitHub Releases. To be notified, choose Watch → Releases on the GitHub repository.',
      cta: 'Go to GitHub'
    },
    releaseNotes: 'Release notes',
    publishedOn: 'Released {date}',
    noAsset: 'No build for this platform yet'
  },
  changelog: {
    title: 'Revision *history*.',
    desc: 'Changes in each release, sourced from GitHub Releases.',
    empty: 'No releases yet.',
    error: 'Unable to load the changelog.',
    viewAll: 'See all releases on GitHub',
    expand: 'Show all',
    collapse: 'Show less',
    latest: 'Latest',
    prerelease: 'Pre-release'
  },
  footer: {
    tagline: 'All in One. All Native.',
    desc: 'The native, cross-platform SSH and remote workspace.',
    repo: 'Source code',
    issues: 'Issues',
    releases: 'Releases',
    copyright: '© {year} WinSSH Pro contributors',
    backToTop: 'Back to top'
  }
}

export const translations = { zh, en }

export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match))
}
