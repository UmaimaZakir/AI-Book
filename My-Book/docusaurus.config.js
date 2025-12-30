// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physical AI And Humanoid Robotics',
  tagline: 'The future of work will be a partnership between people, intelligent agents (AI software), and robots',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Umaima Zakir', // Usually your GitHub org/user name.
  projectName: 'AI-Book', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/UmaimaZakir/AI-Book',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/UmaimaZakir/AI-Book',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'AI-Book',
        logo: {
          alt: 'AI/Spec-Driven Book Logo',
          src: 'img/R6.svg',
        },
        items: [
          {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Modules',
        },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Modules',
            items: [
              {
                label: 'Module 1: ROS 2 — The Robotic Nervous System',
                to: '/docs/module-1-ros2-nervous-system/chapter-1-ros2-nervous-system',
              },
              {
                label: 'Module 2: Digital Twins — Gazebo & Unity',
                to: '/docs/module-2-digital-twins/chapter-1-why-digital-twins-matter',
              },
              {
                label: 'Module 3: The AI–Robot Brain — NVIDIA Isaac',
                to: '/docs/module-3-isaac-ai-brain/chapter-1-isaac-sim-synthetic-data',
              },
              {
                label: 'Module 4: Vision–Language–Action (VLA)',
                to: '/docs/module-4-vla-physical-ai/chapter-1-from-language-to-action',
              },
            ],
          },
          {
          title: 'Resources',
          items: [
            {
              label: 'Vercel App',
              href: 'https://your-vercel-app.example.com/',
            },
          ],
        },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/UmaimaZakir/AI-Book',
              },
            ],
          },
        ],
        copyright: `${new Date().getFullYear()} AI-Book: ROS 2 Educational Module. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
