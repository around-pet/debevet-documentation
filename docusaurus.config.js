
// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const {themes: prismThemes} = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: 'debevet Handbuch',
    url: 'https://handbuch.debevet.de/',
    baseUrl: '/',
    onBrokenLinks: 'throw',
    markdown: {
        hooks: {
            onBrokenMarkdownLinks: 'warn',
        },
    },
    favicon: 'img/debevet.svg',
    trailingSlash: false,

    plugins: [
        [
            require.resolve('@cmfcmf/docusaurus-search-local'),
            {
                indexBlog: true,
                indexPages: false,
                language: 'de',
            },
        ],
    ],

    // GitHub Pages deployment configuration
    organizationName: 'around-pet',
    projectName: 'debevet-documentation',
    deploymentBranch: 'debevet-documentation',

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
                    sidebarPath: require.resolve('./sidebars.js'),
                    editUrl:
                        'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
                },
                blog: {
                    showReadingTime: true,
                    editUrl:
                        'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
                },
                theme: {
                    customCss: require.resolve('./src/css/custom.css'),
                },
            }),
        ],
    ],

    themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            navbar: {
                title: 'debevet Handbuch',
                logo: {
                    alt: 'Debevet Logo',
                    src: 'img/debevet_super.svg',
                },
                items: [
                    {
                        type: 'doc',
                        docId: 'intro',
                        position: 'left',
                        label: 'Handbuch',
                    },
                    {
                        href: 'https://app.debevet.de/',
                        label: 'zu meinem Account',
                        position: 'right',
                    },
                ],
            },

            footer: {
                style: 'dark',
                links: [
                    {
                        title: 'Links',
                        items: [
                            {
                                label: 'Debevet Hauptseite',
                                to: 'https://www.debevet.de',
                            },
                        ],
                    },
                    {
                        title: 'Impressum',
                        items: [
                            {
                                label: 'Impressum',
                                href: 'https://www.debevet.de/impressum/',
                            },
                        ],
                    },
                ],
                copyright: `Copyright © ${new Date().getFullYear()} around.pet Built with Docusaurus.`,
            },

            prism: {
                theme: prismThemes.github,
                darkTheme: prismThemes.dracula,
            },
        }),
};

module.exports = config;
