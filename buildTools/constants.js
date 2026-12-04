const dayjs = require('dayjs');
const protocol = process.env.HTTPS?.trim() === 'true' ? 'https' : 'http';

module.exports = {
  port: 3000,
  protocol,
  devServer: `${protocol}://localhost`,
  rootDirectory: 'src',
  publicDirectory: 'public',
  outputDirectory: 'dist',
  jsSubDirectory: 'js/',
  cssSubDirectory: 'css/',
  isCssModules: false,
  metaInfo: {
    //displayed in search engines at the top of URL
    siteName: 'Adam Morsi',
    title: 'Adam Morsi Portfolio',
    description: `Adam Morsi is a Lead Frontend Engineer with ${dayjs().diff(
      dayjs('2017-06-01'),
      'year'
    )}+ years building React and Next.js products, shipping LLM features at Signit, and studying for an MSc in Artificial Intelligence at the University of Bath.`,
    url: 'https://adam-morsi.com',
    keywords:
      'Adam Morsi, portfolio, lead frontend engineer, AI engineer, React, Next.js, software developer',
    twitterCardType: 'summary_large_image', //summary - summary_large_image - app
  },
};
