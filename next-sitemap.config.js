/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://crescenttracking.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
};
