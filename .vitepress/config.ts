import { defineConfig } from 'vitepress'

export default defineConfig({
  srcDir: 'docs',
  base: '/chip-from-zero/',
  lang: 'zh-CN',
  title: '芯片通识',
  description: '从一只晶体管到现代 AI 计算系统：零基础芯片原理、设计制造与前沿技术教程',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/chip-from-zero/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }]
  ],
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://lancecryp.github.io/chip-from-zero/'
  },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: '芯片通识',
    nav: [
      { text: '首页', link: '/' },
      { text: '开始学习', link: '/guide/' },
      { text: '学习路线', link: '/guide/roadmap' },
      { text: '实验与练习', link: '/labs/' },
      { text: '术语表', link: '/glossary' },
      { text: '参考资料', link: '/references' }
    ],
    sidebar: [
      {
        text: '开始使用',
        collapsed: false,
        items: [
          { text: '教程导论', link: '/guide/' },
          { text: '三条学习路线', link: '/guide/roadmap' },
          { text: '怎样阅读技术资料', link: '/guide/how-to-read' }
        ]
      },
      {
        text: '第一部分：芯片为什么能计算',
        collapsed: false,
        items: [
          { text: '第1章　电流、电压与二进制', link: '/foundations/binary' },
          { text: '第2章　半导体与MOS晶体管', link: '/foundations/transistor' },
          { text: '第3章　从晶体管到逻辑门', link: '/foundations/logic-gates' },
          { text: '第4章　从逻辑门到加法器', link: '/foundations/adder' },
          { text: '第5章　寄存器、时钟与状态', link: '/foundations/sequential' },
          { text: '第6章　搭建一台最小CPU', link: '/foundations/minimal-cpu' }
        ]
      },
      {
        text: '第二部分：处理器与计算系统',
        collapsed: true,
        items: [
          { text: '第7章　程序怎样控制硬件', link: '/architecture/program' },
          { text: '第8章　CPU为什么越来越快', link: '/architecture/cpu' },
          { text: '第9章　为什么需要存储层次', link: '/architecture/memory' },
          { text: '第10章　CPU、GPU与NPU', link: '/architecture/parallel' },
          { text: '第11章　SoC、MCU、ASIC与FPGA', link: '/architecture/chip-types' },
          { text: '第12章　芯片怎样连接外部世界', link: '/architecture/io' }
        ]
      },
      {
        text: '第三部分：从设计到实体芯片',
        collapsed: true,
        items: [
          { text: '第13章　芯片是怎样设计的', link: '/engineering/design' },
          { text: '第14章　从RTL到芯片版图', link: '/engineering/implementation' },
          { text: '第15章　晶圆厂怎样制造芯片', link: '/engineering/manufacturing' },
          { text: '第16章　封装、测试与良率', link: '/engineering/packaging-test' }
        ]
      },
      {
        text: '第四部分：评价一颗芯片',
        collapsed: true,
        items: [
          { text: '性能、功耗、成本与生态', link: '/evaluation/metrics' }
        ]
      },
      {
        text: '第五部分：现代与前沿技术',
        collapsed: true,
        items: [
          { text: '第17章　晶体管与制程演进', link: '/frontier/process' },
          { text: '第18章　背面供电与先进光刻', link: '/frontier/power-lithography' },
          { text: '第19章　Chiplet、3D封装与HBM', link: '/frontier/chiplet-3d-hbm' },
          { text: '第20章　面向未来的计算', link: '/frontier/future' }
        ]
      },
      {
        text: '第六部分：产业与实践',
        collapsed: true,
        items: [
          { text: '芯片产业链与协作分工', link: '/industry/ecosystem' },
          { text: '怎样读懂芯片新闻与参数', link: '/industry/news' },
          { text: '综合实验与练习', link: '/labs/' },
          { text: '术语表', link: '/glossary' },
          { text: '参考资料与核验说明', link: '/references' }
        ]
      }
    ],
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索教程', buttonAriaLabel: '搜索教程' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除搜索',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    editLink: {
      pattern: 'https://github.com/lanceCryp/chip-from-zero/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' }
    },
    docFooter: { prev: '上一章', next: '下一章' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '教程目录',
    darkModeSwitchLabel: '外观',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lanceCryp/chip-from-zero' }
    ],
    footer: {
      message: '以严谨、可验证的方式理解芯片。',
      copyright: '芯片通识 · 基于 VitePress 构建'
    }
  }
})
