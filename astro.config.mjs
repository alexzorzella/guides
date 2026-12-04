// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import cloudflare from "@astrojs/cloudflare";

import starlightSidebarTopics from 'starlight-sidebar-topics'

// https://astro.build/config
export default defineConfig({
  // base: '/guides/src/content/',
  integrations: [
    starlight({
      title: "High Quality Docs",
      customCss: [ 
          './src/styles/custom.css', 
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight",
        },
      ],
      plugins: [
        starlightSidebarTopics([
          {
            label: 'High Quality Backup',
            link: 'https://highqualitybackup.com',
            icon: 'right-arrow',
          },
          {
            label: 'Home',
            link: '/',
            icon: 'bars',
            items: [ ],
          },
          {
            label: 'Guides',
            link: '/guides/bashrc',
            icon: 'notes',
            items: [ { autogenerate: { directory: "guides" } } ],
          },
          {
            label: 'Bash',
            link: '/bash/about',
            icon: 'translate',
            items: [ { autogenerate: { directory: "bash" } } ],
          },
          {
            label: 'Scripts',
            link: '/scripts/git_config',
            icon: 'window',
            items: [ { autogenerate: { directory: "scripts" } } ],
          },
          {
            label: 'MParakeet3',
            link: '/mparakeet3/installation',
            icon: 'sun',
            items: [ { autogenerate: { directory: "mparakeet3" } } ],
          },
          {
            label: 'Socrates Plugin',
            link: '/socrates_plugin/about',
            icon: 'download',
            items: [ { autogenerate: { directory: "socrates_plugin" } } ],
          },
          {
            label: 'Editorial',
            link: '/editorial/audio_pooling',
            icon: 'open-book',
            items: [ { autogenerate: { directory: "editorial" } } ],
          },
        ]),
      ],
      // sidebar: [
      //   {
      //     label: 'High Quality Backup',
      //     link: 'https://highqualitybackup.com'
      //   },
      //   {
      //     label: 'Home',
      //     link: '/'
      //   },
      //   {
      //     label: "Guides",
      //     items: [ { autogenerate: { directory: "guides" } } ],
      //   },
      //   {
      //     label: "Bash",
      //     items: [ { autogenerate: { directory: "bash" } } ],
      //   },
      //   {
      //     label: "Scripts",
      //     items: [ { autogenerate: { directory: "scripts" } } ],
      //   },
      //   {
      //     label: "MParakeet3",
      //     items: [ { autogenerate: { directory: "mparakeet3" } } ],
      //   },
      //   {
      //     label: "Socrates Plugin",
      //     items: [ { autogenerate: { directory: "socrates_plugin" } } ],
      //   },
      //   {
      //     label: "Editorial",
      //     items: [ { autogenerate: { directory: "editorial" } } ],
      //   },
      // ],
    }),
  ],

  adapter: cloudflare({imageService:"compile", prerenderEnvironment:"node"}),
});