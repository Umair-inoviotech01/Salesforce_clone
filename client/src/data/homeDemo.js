/**
 * Homepage glassframe demo showcase data.
 * Extracted verbatim from live salesforce.com (agentic-php v0.0.8a).
 * Educational clone — not affiliated with Salesforce, Inc.
 */

export const demoSection = {
  heading: 'See what’s possible when every part of your business works together',
  watchAllHref: 'https://www.salesforce.com/in/products/demos/',
  watchAllLabel: 'Watch all demos',
};

const wpCdn = 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4';
const sparkCdn =
  'https://a.sfdcstatic.com/digital/@sfdc-www/open-blade-libs/pr/547/agentic-php/v0.0.8a';

export const demoSparks = [
  {
    id: 'spark-straight',
    src: `${sparkCdn}/agentic-php__Icon-Spark_Redux_V3_STRAIGHT_yellow.webp`,
    className: '-left-20 top-6 w-24 lg:-left-36 lg:w-32',
    delay: '0s',
  },
  {
    id: 'spark-right',
    src: `${sparkCdn}/agentic-php__Icon-Spark_Redux_V3_RIGHT_yellow.webp`,
    className: '-left-10 top-28 w-14 lg:-left-16 lg:top-32 lg:w-20',
    delay: '1.5s',
  },
  {
    id: 'spark-left',
    src: `${sparkCdn}/agentic-php__Icon-Spark_Redux_V3_LEFT_yellow.webp`,
    className: '-right-12 bottom-6 w-20 lg:-right-20 lg:w-28',
    delay: '2.5s',
  },
];

export const demoTabs = [
  {
    id: 'slack',
    label: 'Slack',
    accentRgb: '186, 2, 255',
    stageBg: 'rgb(82, 1, 112)',
    overlayGradient:
      'linear-gradient(155deg, rgba(115, 1, 158, 0.85) 0%, rgba(82, 1, 112, 0.85) 100%)',
    headline: 'People and agents, working as one.',
    fullDemoHref: 'https://www.salesforce.com/in/slack/demos/overview/?d=pb&pr=',
    icon: `${wpCdn}/2024/06/icon-slack.svg?w=1024`,
    poster: `${wpCdn}/2026/07/agenticphp__slackcrm-poster.jpg?w=1024`,
    webm: `${wpCdn}/2026/08/agenticphp-slack-tour-v2.webm`,
    mp4: `${wpCdn}/2026/08/agenticphp-slack-tour-v2.mp4`,
  },
  {
    id: 'sales',
    label: 'Sales',
    accentRgb: '6, 165, 154',
    stageBg: 'rgb(2, 52, 52)',
    overlayGradient:
      'linear-gradient(155deg, rgba(5, 103, 97, 0.88) 0%, rgba(2, 52, 52, 0.88) 100%)',
    headline: 'Pipeline that runs itself.',
    fullDemoHref: 'https://www.salesforce.com/in/sales/demos/overview/?d=pb&pr=',
    icon: `${wpCdn}/2024/06/icon-sales.svg?w=1024`,
    poster: `${wpCdn}/2026/08/agenticphp__sales-demo-poster.webp?w=1024`,
    webm: `${wpCdn}/2026/08/agenticphp-sales-demo.webm`,
    mp4: `${wpCdn}/2026/08/agenticphp-sales-demo.mp4`,
  },
  {
    id: 'service',
    label: 'Service',
    accentRgb: '255, 83, 138',
    stageBg: 'rgb(90, 15, 44)',
    overlayGradient:
      'linear-gradient(155deg, rgba(145, 22, 68, 0.88) 0%, rgba(82, 12, 39, 0.88) 100%)',
    headline: 'Great service, always-on.',
    fullDemoHref: 'https://www.salesforce.com/in/service/demos/crm-overview/?d=pb&pr=',
    icon: `${wpCdn}/2024/06/icon-service.svg?w=1024`,
    poster: `${wpCdn}/2026/08/agenticphp__service-demo-poster.webp?w=1024`,
    webm: `${wpCdn}/2026/08/agenticphp-service-demo.webm`,
    mp4: `${wpCdn}/2026/08/agenticphp-service-demo.mp4`,
  },
  {
    id: 'marketing',
    label: 'Marketing',
    accentRgb: '243, 131, 5',
    stageBg: 'rgb(84, 41, 0)',
    overlayGradient:
      'linear-gradient(155deg, rgba(152, 76, 3, 0.88) 0%, rgba(82, 40, 0, 0.88) 100%)',
    headline: 'Marketing that knows your customer.',
    fullDemoHref: 'https://www.salesforce.com/in/marketing/demos/personalization-mc-next/?d=pb&pr=',
    icon: `${wpCdn}/2024/06/icon-marketing.svg?w=1024`,
    poster: `${wpCdn}/2026/08/agenticphp__marketing-demo-poster.webp?w=1024`,
    webm: `${wpCdn}/2026/08/agenticphp-marketing-demo.webm`,
    mp4: `${wpCdn}/2026/08/agenticphp-marketing-demo.mp4`,
  },
  {
    id: 'commerce',
    label: 'Commerce',
    accentRgb: '70, 198, 90',
    stageBg: 'rgb(14, 59, 24)',
    overlayGradient:
      'linear-gradient(155deg, rgba(28, 108, 44, 0.88) 0%, rgba(14, 59, 24, 0.88) 100%)',
    headline: 'Every storefront, built to sell.',
    fullDemoHref:
      'https://www.salesforce.com/in/commerce/demos/commerce-cloud-overview-demo/?d=pb&pr=',
    icon: `${wpCdn}/2024/06/icon-commerce.svg?w=1024`,
    poster: `${wpCdn}/2026/08/agenticphp__commercenew-platform.webp?w=1024`,
    webm: `${wpCdn}/2026/08/agenticphp-commerce-demo.webm`,
    mp4: `${wpCdn}/2026/08/agenticphp-commerce-demo.mp4`,
  },
  {
    id: 'small-business',
    label: 'Small business',
    accentRgb: '0, 179, 255',
    stageBg: 'rgb(0, 51, 84)',
    overlayGradient:
      'linear-gradient(155deg, rgba(0, 98, 152, 0.88) 0%, rgba(0, 51, 84, 0.88) 100%)',
    headline: 'Small business, big ambition.',
    fullDemoHref:
      'https://www.salesforce.com/in/small-business/demos/smb-overview/?exp=variation&pr=',
    icon: `${wpCdn}/2024/06/icon-small-business.svg?w=1024`,
    poster: `${wpCdn}/2026/08/agenticphp__smb-demo-poster.webp?w=1024`,
    webm: `${wpCdn}/2026/08/agenticphp-smb-demo.webm`,
    mp4: `${wpCdn}/2026/08/agenticphp-smb-demo.mp4`,
  },
  {
    id: 'agentforce',
    label: 'Agentforce',
    accentRgb: '6, 106, 254',
    stageBg: 'rgb(0, 30, 91)',
    overlayGradient:
      'linear-gradient(155deg, rgba(4, 62, 168, 0.88) 0%, rgba(0, 30, 91, 0.88) 100%)',
    headline: 'Agents that resolve work end-to-end.',
    fullDemoHref: 'https://www.salesforce.com/in/agentforce/demos/overview/?d=pb&pr=',
    icon: `${wpCdn}/2024/09/icon-agentforce.svg?w=1024`,
    poster: `${wpCdn}/2026/07/agenticphp__agentforce-poster.jpg?w=1024`,
    webm: `${wpCdn}/2026/07/agentic-php-agentforce-smb-tour.webm`,
    mp4: `${wpCdn}/2026/07/agentic-php-agentforce-smb-tour.mp4`,
  },
  {
    id: 'customer-360',
    label: 'Customer 360',
    accentRgb: '13, 157, 218',
    stageBg: 'rgb(3, 50, 74)',
    overlayGradient:
      'linear-gradient(155deg, rgba(8, 95, 138, 0.88) 0%, rgba(3, 50, 74, 0.88) 100%)',
    headline: 'One record, every customer, see it live.',
    fullDemoHref: 'https://www.salesforce.com/in/small-business/demos/smb-overview/?pr=',
    icon: `${wpCdn}/2024/06/icon-customer360.svg?w=1024`,
    poster: `${wpCdn}/2026/07/agenticphp__customer360-poster.jpg?w=1024`,
    webm: `${wpCdn}/2026/07/agentic-php-customer360-smb-tour.webm`,
    mp4: `${wpCdn}/2026/07/agentic-php-customer360-smb-tour.mp4`,
  },
  {
    id: 'data-360',
    label: 'Data 360',
    accentRgb: '2, 42, 192',
    stageBg: 'rgb(1, 23, 92)',
    overlayGradient:
      'linear-gradient(155deg, rgba(2, 42, 192, 0.88) 0%, rgba(1, 23, 92, 0.88) 100%)',
    headline: 'Every source, unified in real time.',
    fullDemoHref: 'https://www.salesforce.com/in/data/demos/data-cloud/?d=pb&pr=',
    icon: `${wpCdn}/2024/06/icon-data-cloud.svg?w=1024`,
    poster: `${wpCdn}/2026/07/agenticphp__data360-poster.jpg?w=1024`,
    webm: `${wpCdn}/2026/07/agentic-php-data360-smb-tour.webm`,
    mp4: `${wpCdn}/2026/07/agentic-php-data360-smb-tour.mp4`,
  },
  {
    id: 'tableau',
    label: 'Tableau',
    accentRgb: '255, 93, 44',
    stageBg: 'rgb(84, 27, 9)',
    overlayGradient:
      'linear-gradient(155deg, rgba(156, 47, 16, 0.88) 0%, rgba(84, 27, 9, 0.88) 100%)',
    headline: 'Answers, not just dashboards.',
    fullDemoHref: 'https://www.salesforce.com/in/analytics/demos/tableau-next-overview/?d=pb&pr=',
    icon: `${wpCdn}/2024/06/icon-tableau.svg?w=1024`,
    poster: `${wpCdn}/2026/07/agenticphp__tableaunext-poster.jpg?w=1024`,
    webm: `${wpCdn}/2026/07/agentic-php-tableaunext-smb-tour.webm`,
    mp4: `${wpCdn}/2026/07/agentic-php-tableaunext-smb-tour.mp4`,
  },
  {
    id: 'salesforce-platform',
    label: 'Salesforce Platform',
    accentRgb: '88, 103, 232',
    stageBg: 'rgb(29, 34, 102)',
    overlayGradient:
      'linear-gradient(155deg, rgba(56, 67, 166, 0.88) 0%, rgba(29, 34, 102, 0.88) 100%)',
    headline: 'One platform. No compromises.',
    fullDemoHref: 'https://www.salesforce.com/in/platform/demos/headless-360-demo/?pr=',
    icon: `${wpCdn}/2024/06/icon-platform.svg?w=1024`,
    poster: `${wpCdn}/2026/08/agenticphp__headless-platform.webp?w=1024`,
    webm: `${wpCdn}/2026/08/agenticphp-headless-demo.webm`,
    mp4: `${wpCdn}/2026/08/agenticphp-headless-demo.mp4`,
  },
];
