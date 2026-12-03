/**
 * Homepage demo experience data (verified from salesforce.com Phase 4B).
 * Poster/icon URLs are public Salesforce CDN assets used on the live marketing site.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

export const demoSection = {
  heading: 'Digital teammates work together across your customer’s journey',
  watchAllHref: 'https://www.salesforce.com/products/demos/',
  watchAllLabel: 'Watch all demos',
};

const demoCdn = 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4';
const sparkCdn =
  'https://a.sfdcstatic.com/digital/@sfdc-www/open-blade-libs/pr/596/agentic-php/v0.0.18';

export const demoVisuals = [
  {
    id: 'visual-1',
    src: `${demoCdn}/2026/04/Visual1.webm`,
    className: 'left-[2%] top-[-4%] w-28 lg:w-40',
  },
  {
    id: 'visual-4',
    src: `${demoCdn}/2026/04/Visual4.webm`,
    className: 'bottom-[-4%] right-[8%] w-28 lg:w-40',
  },
];

export const demoSparks = [
  {
    id: 'spark-straight',
    src: `${sparkCdn}/agentic-php__Icon-Spark_Redux_V3_STRAIGHT_yellow.webp`,
    className: 'left-[-1.5rem] top-6 w-16 lg:left-[-4rem] lg:w-32',
    delay: '0s',
  },
  {
    id: 'spark-right',
    src: `${sparkCdn}/agentic-php__Icon-Spark_Redux_V3_RIGHT_yellow.webp`,
    className: 'left-2 top-28 w-12 lg:left-[-1rem] lg:w-20',
    delay: '1.5s',
  },
  {
    id: 'spark-left',
    src: `${sparkCdn}/agentic-php__Icon-Spark_Redux_V3_LEFT_yellow.webp`,
    className: 'bottom-6 right-[-1rem] w-14 lg:right-[-2rem] lg:w-28',
    delay: '2.5s',
  },
];

export const demoTabs = [
  {
    id: 'piper',
    label: 'Piper',
    caption: 'Piper engages every website visitor and books a meeting.',
    icon: 'https://images.ctfassets.net/ct4bxoykjwgb/11wgIqJ6dqHyshS4POOrL7/90d3f6887557ec08f050da464aea4fac/l2-campaign__stacked-agentforce.webp',
    poster:
      'https://images.ctfassets.net/ct4bxoykjwgb/3R6sfhiZ29Z27cl17gQYtd/7e80553dec2d046027527aa4784cdc17/01-php-piper_poster.png',
    webm: `${demoCdn}/2026/11/01-php-piper_chrome-android.webm`,
    mp4: `${demoCdn}/2026/11/01-php-piper_iphone-safari.mp4`,
  },
  {
    id: 'slack',
    label: 'Slack',
    caption: 'Slackbot uses those learnings to prep your sales rep.',
    icon: 'https://wp.salesforce.com/en-us/wp-content/uploads/sites/4/2024/06/icon-slack.svg',
    poster:
      'https://images.ctfassets.net/ct4bxoykjwgb/55uBVEFoO3YyBHfwExPCqy/a9a5381c74792365009c716a7c4008ed/02-php-slackbot_poster.png',
    webm: `${demoCdn}/2026/11/02-php-slackbot_chrome-android.webm`,
    mp4: `${demoCdn}/2026/11/02-php-slackbot_iphone-safari.mp4`,
  },
  {
    id: 'momentum',
    label: 'Momentum',
    caption: 'Momentum listens and keeps info up to date.',
    icon: 'https://images.ctfassets.net/ct4bxoykjwgb/5l6gL0VorIiUQFj694hoQ9/08b0cb366f657d9a43e313f5970aa7af/AIforce-icon.webp',
    poster:
      'https://images.ctfassets.net/ct4bxoykjwgb/58F94CSNqR0dkU39Bhi65m/b73bef2a4bfa5253d115f30a71da3193/03-php-momentum_poster.png',
    webm: `${demoCdn}/2026/11/03-php-momentum_chrome-android.webm`,
    mp4: `${demoCdn}/2026/11/03-php-momentum_iphone-safari.mp4`,
  },
  {
    id: 'fin',
    label: 'Fin',
    caption: 'New customers aren’t new to Fin, who helps them 24/7.',
    icon: 'https://images.ctfassets.net/ct4bxoykjwgb/20TPTbQXbuGA1fax3kaxrU/119a8ba4b29935b1c76b65f02d902109/hp-glassframe__fin-logo.png',
    poster:
      'https://images.ctfassets.net/ct4bxoykjwgb/38AghAFT32hebddQVhMz8L/0c2fdd15638339dfcf81da37644d0cb2/04-php-fin_poster.png',
    webm: `${demoCdn}/2026/11/04-php-fin_chrome-android.webm`,
    mp4: `${demoCdn}/2026/11/04-php-fin_iphone-safari.mp4`,
  },
  {
    id: 'hunter',
    label: 'Hunter',
    caption: 'Hunter learns from your wins and finds ideal prospects.',
    icon: 'https://images.ctfassets.net/ct4bxoykjwgb/7ItYxiSxx2vipgBrK7hmF0/ac441ad09f03309bad6fd8ff4ff2ed20/agenticphp__informatica-icon.webp',
    poster:
      'https://images.ctfassets.net/ct4bxoykjwgb/2w3X9SwUmPvzKnnGGMaVLw/c6cb54cd616ecc021905994a6875f268/05-php-hunter_poster.png',
    webm: `${demoCdn}/2026/11/05-php-hunter_chrome-android.webm`,
    mp4: `${demoCdn}/2026/11/05-php-hunter_iphone-safari.mp4`,
  },
];
