export const SITE_CONFIG = {
  name: 'RSS愛好会',
  description: '日経・読売・産経などの新聞や各種ニュース系RSSフィードを配信しています。',
  keywords: ['RSS', '新聞', 'ニュース', '日経', 'NIKKEI', '読売', 'Yomiuri', '産経', 'Sankei'],
  url: 'https://rss.wor.jp/'
} as const

export const SITE_OG_IMAGE = {
  url: '/images/ogp.png',
  width: 1200,
  height: 630,
  alt: SITE_CONFIG.name
} as const
