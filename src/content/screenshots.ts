// 实机截图清单。新截图放进 public/screenshots/ 后在这里登记即可：
// 功能章节登记了截图就显示截图，没登记的继续显示代码绘制的界面示意图。
// 建议规格：深色主题、2x 分辨率、导出为 webp（cwebp -q 88）、敏感信息先打码。

import type { Language } from '../i18n/LanguageContext'
import type { ChapterKey } from './chapters'

export interface Shot {
  src: string
  width: number
  height: number
}

/** 截图上的取景框，四个值都是相对整张图的比例（0–1） */
export interface Crop {
  x: number
  y: number
  w: number
  h: number
}

// 2026-11 隔离演示数据截图，无敏感信息
const workspaceZh: Shot = { src: '/screenshots/workspace-zh.webp', width: 3360, height: 1998 }
const dockerZh: Shot = { src: '/screenshots/docker-zh.webp', width: 3360, height: 1998 }
const vaultZh: Shot = { src: '/screenshots/vault-zh.webp', width: 2560, height: 1722 }

// 英文界面截图到位后，把对应章节的 en 换成英文截图即可
const zhEn = (shot: Shot, crop?: Crop): Record<Language, Shot & { crop?: Crop }> => ({
  zh: { ...shot, crop },
  en: { ...shot, crop }
})

export const screenshots: {
  overview: Record<Language, Shot>
  whatsNew: { docker: Record<Language, Shot>; vault: Record<Language, Shot> }
  chapters: Partial<Record<ChapterKey, Record<Language, Shot & { crop?: Crop }>>>
} = {
  overview: { zh: workspaceZh, en: workspaceZh },
  // 「新特性」区块：Docker 用整张图，保险箱只露出左上角
  whatsNew: {
    docker: { zh: dockerZh, en: dockerZh },
    vault: { zh: vaultZh, en: vaultZh }
  },
  chapters: {
    // 中央终端区：标签栏 + 工具栏 + 终端 + 会话状态栏
    terminal: zhEn(workspaceZh, { x: 0.189, y: 0.034, w: 0.556, h: 0.665 }),
    // 终端下方的双栏 SFTP 面板
    files: zhEn(workspaceZh, { x: 0.189, y: 0.697, w: 0.556, h: 0.303 }),
    // 右侧资源监控面板：主机头 + 全部指标卡片
    monitor: zhEn(workspaceZh, { x: 0.745, y: 0.034, w: 0.224, h: 0.639 }),
    // Docker 容器详情 + 右栏容器/服务列表（去掉左侧主机栏与最右活动栏）
    docker: zhEn(dockerZh, { x: 0.189, y: 0.034, w: 0.781, h: 0.966 }),
    // 保险箱独立窗口，裁掉下方空白
    vault: zhEn(vaultZh, { x: 0, y: 0, w: 1, h: 0.66 })
  }
}
