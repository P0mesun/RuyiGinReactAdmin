import type { AdminConfig } from '../types'

/* ============================================
   应用配置 — 新项目只改这个文件
   ============================================ */

export const adminConfig: AdminConfig = {
  appName: '如意后台',
  logo: '☁️',

  navSections: [
    {
      section: '主导航',
      items: [
        { label: '工作台', icon: '🏠', active: true },
        { label: '数据分析', icon: '📊', badge: 'NEW' },
        { label: '订单管理', icon: '📋', badge: '12' },
      ],
    },
    {
      section: '内容管理',
      items: [
        { label: '用户管理', icon: '👥' },
        { label: '商品管理', icon: '🛍️' },
        { label: '文章管理', icon: '📝' },
      ],
    },
    {
      section: '系统设置',
      items: [
        { label: '权限管理', icon: '🔐' },
        { label: '系统配置', icon: '⚙️' },
        { label: '操作日志', icon: '📜' },
      ],
    },
  ],
}
