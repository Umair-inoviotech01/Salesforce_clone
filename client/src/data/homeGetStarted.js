/**
 * Homepage Get Started CTA (Phase 4I).
 * Verified from salesforce.com after Deep Dive resources,
 * before Frequently Asked Questions.
 * Decorative images: public Salesforce static CDN (a.sfdcstatic.com).
 * Educational clone — not affiliated with Salesforce, Inc.
 *
 * Temporary / preview links:
 * - Start a free trial → /preview/free-trial
 *   (live destination is Starter Suite free-trial, opens in a new tab)
 */

const ASSET_BASE =
  'https://a.sfdcstatic.com/digital/@sfdc-www/open-blade-libs/pr/588/agentic-php/v0.0.18';

export const getStartedCta = {
  headingBefore: 'Get started with the',
  headingAccent: '#1 AI CRM',
  subcopy: 'No credit card needed · No software to install.',
  cta: {
    label: 'Start a free trial',
    href: '/preview/free-trial',
    ariaLabel: 'Start a free trial: Starter Suite',
  },
  /** Live site shares the Deep Dive blue→purple gradient shell (applied in Home.jsx). */
  decorations: [
    {
      id: 'astro',
      src: `${ASSET_BASE}/agentic-php__Icon-AgentAstro-Straight%201.webp`,
      className:
        'pointer-events-none absolute right-[-102px] top-10 z-0 hidden h-auto w-[280px] select-none md:block',
    },
    {
      id: 'spark-yellow-left',
      src: `${ASSET_BASE}/agentic-php__Icon-Spark_Redux_V3_STRAIGHT_yellow.webp`,
      className:
        'pointer-events-none absolute left-[-30px] top-0 z-0 hidden w-14 select-none md:left-[40px] md:top-[150px] md:block',
    },
    {
      id: 'spark-pink-right',
      src: `${ASSET_BASE}/agentic-php__Icon-Spark_Redux_V3_STRAIGHT_pink.webp`,
      className:
        'pointer-events-none absolute right-[50px] top-[280px] z-0 w-10 select-none md:right-[80px] md:top-[320px]',
    },
    {
      id: 'spark-yellow-bottom',
      src: `${ASSET_BASE}/agentic-php__Icon-Spark_Redux_V3_STRAIGHT_yellow.webp`,
      className:
        'pointer-events-none absolute bottom-[-100px] right-[160px] z-0 w-12 select-none md:bottom-[20px] md:right-[200px]',
    },
    {
      id: 'spark-pink-bottom',
      src: `${ASSET_BASE}/agentic-php__Icon-Spark_Redux_V3_STRAIGHT_pink.webp`,
      className:
        'pointer-events-none absolute bottom-[-30px] left-[60px] z-0 w-11 select-none md:bottom-[70px] md:left-[160px]',
    },
  ],
};
