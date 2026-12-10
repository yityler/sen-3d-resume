// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const TYLER_SECTIONS: WorkSection[] = [
  {
    id: 'robotics',
    no: '01',
    title: 'Robotics',
    tagline: 'VEX Team 6546',
    items: [
      { name: 'Competition robots — 9 builds, 3 seasons', meta: 'Fusion 360 · CNC · autonomous C++', slug: 'robots' },
      { name: '2025 VEX World Championship', meta: 'Dallas · 600+ teams', slug: 'worlds' },
      { name: 'Singapore National Championship Finalist', meta: '2026', slug: 'nationals' },
    ],
    awards: ['Design Award', 'Excellence Award', 'Tournament Champion', 'Think Award'],
  },
  {
    id: 'research',
    no: '02',
    title: 'Research',
    tagline: 'AI & mechanical engineering',
    items: [
      {
        name: 'PeerConf — Efficient Parallel LLM Reasoning',
        meta: 'Co-author · NeurIPS 2026 workshops',
        link: 'https://openreview.net/forum?id=p78rKPekic',
        slug: 'peerconf',
      },
      {
        name: 'Axial- vs Radial-Flux PM Motor Vibration (FEA)',
        meta: 'Sole author · UC Berkeley mentorship',
        slug: 'motor-fea',
      },
    ],
    awards: ['3× NeurIPS 2026 Workshops'],
  },
  {
    id: 'projects',
    no: '03',
    title: 'Projects',
    tagline: 'Building & teaching',
    items: [
      { name: 'Open-source STEM robotics kits — Pokhara, Nepal', meta: 'Founder & lead designer', slug: 'nepal-kits' },
      { name: 'SmartStickies — AI automation for phygital products', meta: 'AI engineering intern', slug: 'smartstickies' },
      { name: 'Techno Arts — VEX IQ / V5 classes', meta: 'Co-founder · coach', slug: 'techno-arts' },
    ],
  },
  {
    id: 'photography',
    no: '04',
    title: 'Photography',
    tagline: 'Culture, atmosphere, motion',
    items: [
      { name: 'Documentary & travel photography', meta: 'A visual diary', link: 'https://yityler.github.io/#gallery', slug: 'photography' },
    ],
  },
]

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Project description',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: TYLER_SECTIONS,
  },
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Project description',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: TYLER_SECTIONS,
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
// 板块封面图（可选）。放到 web/public/works/covers/ 下，缺图时自动用大编号占位。
export const SECTION_COVERS: Record<string, string> = {
  robotics: `${import.meta.env.BASE_URL}works/covers/robotics.jpg`,
  research: `${import.meta.env.BASE_URL}works/covers/research.jpg`,
  projects: `${import.meta.env.BASE_URL}works/covers/projects.jpg`,
  photography: `${import.meta.env.BASE_URL}works/covers/photography.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
