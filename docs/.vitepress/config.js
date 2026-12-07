import { resolve } from 'node:path'
import { defineConfig } from 'vitepress'
import { withSidebar } from 'vitepress-sidebar'
import { withI18n } from 'vitepress-i18n'

export const appName = 'Escrcpy'
export const appDescription = 'Control your Android device with graphical scrcpy.'

export const defaultLocale = 'en'
export const locales = [defaultLocale, 'zhHans']

export function useImgTag(src = '') {
  return `<img src="${src}" style="width: 20px; height: 20px;" class="hover:opacity-100 opacity-70 duration-500" />`
}

const viteConfig = {
  server: {
    port: 1127,
  },
  resolve: {
    alias: {
      $root: resolve(),
      $docs: resolve('docs'),
    },
  },
}

const vueConfig = {
  template: {
    compilerOptions: {
      isCustomElement: (tag = '') => ['amp-ad', 'ins'].includes(tag),
    },
  },
}

const vitePressConfig = {
  title: appName,
  description: appDescription,
  head: [
    ['link', { rel: 'icon', href: '/images/logo.ico' }],
    // AdSense
    [
      'script',
      {
        src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5328953201873088',
        async: '',
        crossorigin: 'anonymous',
      },
    ],
    // Baidu analytics
    [
      'script',
      {
        src: 'https://cdn.busuanzi.cc/busuanzi/3.6.9/busuanzi.min.js',
        async: '',
        defer: true,
      },
    ],
  ],

  outDir: '../dist-docs',

  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    logo: { src: '/images/logo.ico', alt: appName },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/viarotel/',
      },
      {
        icon: {
          svg: useImgTag('https://gitee.com/favicon.ico'),
        },
        link: 'https://gitee.com/viarotel',
      },
      {
        icon: {
          svg: useImgTag('/images/logo-gitcode.png'),
        },
        link: 'https://gitcode.com/viarotel-org',
      },
      {
        icon: {
          svg: useImgTag(
            'https://static.hdslb.com/images/favicon.ico',
          ),
        },
        link: 'https://space.bilibili.com/274990176',
      },
      {
        icon: {
          svg: useImgTag(
            'https://lf3-cdn-tos.bytescm.com/obj/static/xitu_juejin_web//static/favicons/favicon-32x32.png',
          ),
        },
        link: 'https://juejin.cn/user/1275089219751944',
      },
      {
        icon: {
          svg: useImgTag(
            'https://picasso-static.xiaohongshu.com/fe-platform/f43dc4a8baf03678996c62d8db6ebc01a82256ff.png',
          ),
        },
        link: 'https://www.xiaohongshu.com/user/profile/62994ea20000000019021d53',
      },
    ],
    footer: {
      message: `
        <span>Views <span id="busuanzi_site_pv">0</span>, </span>
        <span>Visitors <span id="busuanzi_site_uv">0</span></span>
        <br />
        <span>TodayViews <span id="busuanzi_today_pv">0</span>, </span>
        <span>TodayVisitors <span id="busuanzi_today_uv">0</span></span>
        <br />
      `,
      copyright: `Copyright © 2023-${new Date().getFullYear()} Powered by viarotel`,
    },
  },

  rewrites: {
    'en/:rest*': ':rest*',
  },

  sitemap: {
    hostname: 'https://viarotel.eu.org',
  },

  vite: viteConfig,

  vue: vueConfig,
}

const vitePressI18nConfig = {
  locales,
  rootLocale: defaultLocale,
  searchProvider: 'algolia',
  searchOptions: {
    appId: 'XY26T0U1UR',
    apiKey: 'd92446a9ce99be7089c291a2dae47778',
    indexName: 'viarotelio',
  },
  description: {
    en: 'Control your Android device with graphical scrcpy.',
    zhHans: '使用图形化的 scrcpy 显示和控制你的安卓设备',
  },
  themeConfig: {
    en: {
      nav: [
        { text: 'Guide', link: '/guide' },
        { text: 'Reference', link: '/reference' },
        { text: 'Help', link: '/help' },
        { text: 'Changelog', link: '/changelog' },
        { text: 'Donate', link: '/donate' },
        { text: 'Contact', link: '/contact' },
        { text: 'Blog', link: 'https://blog.viarotel.eu.org/en' },
      ],
    },
    zhHans: {
      nav: [
        { text: '指南', link: '/zhHans/guide' },
        { text: '参考', link: '/zhHans/reference' },
        { text: '帮助', link: '/zhHans/help' },
        { text: '更新日志', link: '/zhHans/changelog' },
        { text: '捐赠', link: '/zhHans/donate' },
        { text: '联系', link: '/zhHans/contact' },
        { text: '博客', link: 'https://blog.viarotel.eu.org/' },
      ],
    },
  },
}

const vitePressSidebarConfig = [
  ...locales.map(lang => ({
    ...(defaultLocale === lang
      ? { basePath: '/', resolvePath: '/' }
      : { basePath: `/${lang}/`, resolvePath: `/${lang}/` }),
    documentRootPath: `/docs/${lang}`,
    collapsed: false,
    useTitleFromFrontmatter: true,
    capitalizeFirst: true,
    useFolderLinkFromIndexFile: true,
    includeFolderIndexFile: false,
    useFolderTitleFromIndexFile: true,
    manualSortFileNameByPriority: ['index.md', 'guide', 'reference', 'help', 'changelog.md', 'donate.md', 'contact.md', 'started.md', 'milestones.md'],
  })),
]

// https://vitepress.dev/reference/site-config
export default defineConfig(
  // @ts-ignore
  withSidebar(withI18n(vitePressConfig, vitePressI18nConfig), vitePressSidebarConfig),
)
