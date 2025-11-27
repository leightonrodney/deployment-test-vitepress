import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "My Portfolio",
  description: "This is the one portfolio to rule them all.",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      {
        text: 'Portfolio',
        link: '/portfolio/'
      },
      {
        text: 'Web Design',
        link: '/portfolio/web-design/'
      }
    ],

    sidebar: [
      {
        text: 'Porfolio',
        items: [
          { text: 'Web Design', link: '/portfolio/web-design/' },
          { text: 'UI/UX', link: '/portfolio/ui-ux/' },
          { text: 'Photography', link: '/portfolio/photography/' },
          { text: 'Motion Graphics', link: '/portfolio/motion-graphics/' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' },
      { icon: 'x', link: 'https://github.com/vuejs/vitepress' },
      { icon: 'linkedin', link: 'https://github.com/vuejs/vitepress' },
      { icon: 'youtube', link: 'https://github.com/vuejs/vitepress' },
      { icon: 'facebook', link: 'https://github.com/vuejs/vitepress' },
      { icon: 'dribbble', link: 'https://github.com/vuejs/vitepress' },
    ]
  }
})
