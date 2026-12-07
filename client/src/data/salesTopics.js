/**
 * Products → Sales child pages. Copy and media are taken from the public
 * Salesforce.com sales pages (reviewed December 2026).
 */

const BG =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/01/backgrounds-marquee-background-agentforce-sales.jpg';
const DEMO = 'https://www.salesforce.com/sales/demos/overview/';
const TRIAL = 'https://www.salesforce.com/form/signup/sales-ee/';

const demo = { label: 'Watch demo', href: DEMO, external: true };
const trial = { label: 'Try for free', href: TRIAL, external: true };

export const salesTopics = {
  cloud: {
    eyebrow: 'Sales Force Automation',
    title: 'Sales Cloud',
    body: "This isn't your same old sales force automation software. Sales Cloud deploys AI agents across every stage of the deal cycle, driving 30% more revenue and freeing seller time to focus on closing deals.",
    image:
      'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/12/sales-sfa-marquee.png',
    background: BG,
    video: 'szyQP5T78RxTBSayXJygYD',
    primary: demo,
    secondary: trial,
    blocks: [
      {
        title: 'Empower your entire sales team with Sales Cloud.',
        body: 'Free your sellers to focus on building customer trust and closing deals. AI agents act as productivity multipliers at every step of the sales cycle.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/12/products-sales-features-activity-capture.jpg',
      },
      {
        title: 'Build strong customer relationships and grow revenue with a single source of truth.',
        body: 'Connect with customers and track deals across every channel. Use AI to prioritize the best leads based on the customer profiles that drive the most revenue. Increase rep efficiency with actionable, prioritized to-do lists right in Salesforce.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/01/product-features-pdp-lead-management.jpg',
      },
      {
        title: 'Get visibility to stay on track and exceed targets.',
        body: 'Build accurate forecasts in real time to drive predictable growth. Tailor metrics to align with business goals. Drive accountability and keep everyone on track with a shared understanding of top deals and forecast trends.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/products-features-sales-cloud-account-and-opportunity-management.jpg',
      },
    ],
  },
  ai: {
    eyebrow: 'Sales AI',
    title: 'Sales AI built in from prospecting to close',
    body: 'Built into Sales Cloud and grounded in your customer data, AI gives sellers insights they can trust, help in the flow of work, and agents that take on the busywork, so your team can focus on selling.',
    image:
      'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/01/marquee-ai-for-sales-2.png',
    background: BG,
    video: 'szyQP5T78RxTBSayXJygYD',
    primary: demo,
    secondary: trial,
    blocks: [
      {
        title: 'Scale your sales team with agents.',
        body: 'Prospecting automatically surfaces high-intent accounts with continuously updated, prioritized lists in Salesforce or Slack. Enriched signals from Salesforce, the web, and third-party sources let your team skip manual research and focus on selling.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/12/feature-continuous-prospect-intelligence-2.jpg',
      },
      {
        title: 'Close deals with conversation intelligence.',
        body: 'Engage and qualify prospects autonomously across web, email, voice, and more — with personalized outreach, instant product Q&A, and seamless meeting scheduling. Capture and nurture leads with trusted, CRM-grounded responses, then hand off qualified prospects to your sellers fast.',
        image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/hunter-promo.png',
      },
      {
        title: 'Accelerate decisions with AI in the flow of work.',
        body: 'Manage your pipeline with Agentforce for automatic, consistent updates across fields like stage and next steps. Get a clear view of every deal without manual work. Review and approve updates in suggestive mode, or update automatically.',
        image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/pipeline-management-2.jpg',
      },
    ],
  },
  agents: {
    eyebrow: 'Sales Agents',
    title: 'AI agents that sell alongside you',
    body: 'Prospect. Engage. Manage pipeline. Grow accounts. Agentforce agents, including Hunter, take action on your trusted data so your team can close deals faster.',
    image:
      'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/12/ai-sales-agents-marquee.webp',
    background: BG,
    video: 'htybekGa9WfGNYwfbjF17j',
    primary: { label: 'Watch demos', href: DEMO, external: true },
    secondary: { label: 'Get started', href: TRIAL, external: true },
    blocks: [
      {
        title: 'Prioritized prospect lists',
        body: 'Get fresh, qualified leads around the clock. Agentforce automatically ranks prospects using intent signals from enrichment data, giving reps a fast, focused starting point each day to prioritize their highest-value buyers.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/12/feature-prioritized-prospect-lists.jpg',
      },
      {
        title: 'Continuous prospect intelligence',
        body: 'Get deep insights on every prospect. Agentforce researches and enriches prospects across Salesforce, call recordings, the web, and any third-party data sources — surfacing the insights sellers need to act.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/12/feature-continuous-prospect-intelligence-2.jpg',
      },
      {
        title: 'Tailored outreach at scale',
        body: 'Strike the moment interest peaks. Agentforce generates brand-aligned, personalized outreach for every prospect, helping reps win attention faster and more consistently.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/12/feature-tailored-outreach-at-scale.jpg',
      },
    ],
  },
  'performance-management': {
    eyebrow: 'Sales Performance Management',
    title: 'Sales Performance Management',
    body: 'Optimize sales operations and grow revenue with complete sales performance management software, native to your agentic CRM. From planning to paycheck, connect customer data, strategy, and execution all in the flow of work. Build AI-powered sales plans, activate sellers, and motivate reps to close more deals faster.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/08/spm-marquee-1.png',
    background:
      'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/test-marquee-background-sales.webp',
    video: 'szyQP5T78RxTBSayXJygYD',
    primary: demo,
    secondary: trial,
    blocks: [
      {
        title: 'Seamlessly build capacity, territory and quota plans.',
        body: 'Set teams up to attain quota faster, boost operational efficiency, and reward with clarity — all natively on CRM.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/08/spm-automate-plansand-workflows-1.jpg',
      },
      {
        title: 'Boost seller productivity in the flow of work.',
        body: 'Get answers and insights, wherever your team is working. Keep compensation data flowing in real time, natively in Salesforce CRM and inside your AI tools of choice.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/07/spm-real-time-reporting-and-dashboards.jpg',
      },
      {
        title: 'Motivate sellers to hit revenue targets faster.',
        body: 'Activate sellers faster than ever before with guided sales plays and enablement programs that drive sellers to take action. Surface step-by-step plays, resources, and nudges at exactly the right moment.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/01/product-feature-icm-cross-functional-alignment.jpg',
      },
    ],
  },
  'partner-cloud': {
    eyebrow: 'Partner Cloud',
    title: 'Partner Cloud',
    body: 'Power your partner ecosystem with Partner Cloud. Scale easily with CRM data and Agentforce embedded in a customizable partner experience. Market, sell, service, quote, and more through partners all in one place.',
    image:
      'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/06/partner-cloud-solutions-image.png',
    background: BG,
    video: 'dMqLA94GMLf6qy8qc4YUer',
    primary: demo,
    secondary: trial,
    blocks: [
      {
        title: 'Manage your entire partner experience in one place.',
        body: "94% of sales teams use partner selling. It's time to invest in a partner solution grounded in your CRM.",
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/06/features-simplified-partner-selling.jpg',
      },
      {
        title: 'Partner-led service and marketing.',
        body: 'Market with partners easily with a library of marketing content and campaigns. Simplify partnerships by automating Marketing Development Fund requests and approvals. Extend the power of your customer support by giving partners access to cases, knowledge, and more.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/06/features-partner-led-service-and-marketing.jpg',
      },
      {
        title: 'Complete incentive management.',
        body: 'Incentivize strategically with a full suite of rebate management tools. Automate the processes for ship and debit, price protection, and volume or growth rebates. Control when rebates start and end.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/06/features-complete-incentive-management.jpg',
      },
    ],
  },
  'revenue-lifecycle-management': {
    eyebrow: 'Revenue Cloud',
    title: 'Growth creates complexity. Your revenue engine shouldn’t.',
    body: 'Agents embedded in revenue workflows enforce the rules behind every deal — so what you sell is exactly what you invoice. Agents handle the busy work. Humans make the decisions.',
    image:
      'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/automatic-quoting-with-agentforce.jpg',
    background: BG,
    video: 'E4apjN8Kzcf9PtjEXvAhxp',
    primary: demo,
    secondary: { label: 'Watch AI demos', href: 'https://www.salesforce.com/sales/demos/overview/', external: true },
    blocks: [
      {
        title: 'One revenue engine. Your revenue context. Any experience.',
        body: 'A trusted, agentic platform that unifies pricing, quoting, contracting, and billing on a single data model — so intelligence, execution, and governance work on any surface, not just the Salesforce UI.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/unified-product-catalog-and-pricing.jpg',
      },
      {
        title: 'Configure, price, and quote from anywhere.',
        body: 'Empower sales reps with a clear view of each customer and everything they own. See product details, quantities, and pricing at a glance. Easily amend live deals by adjusting quantities, discounts, bundles, or price uplifts.',
        image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/product-configurator.jpg',
      },
      {
        title: 'Fuel growth with real-time account insights.',
        body: 'Get real-time visibility into monthly recurring revenue, quantities, and asset-level changes for every account. Forecast with confidence, spot churn risks before they happen, and identify upsell potential for every account.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/asset-lifecycle-management.jpg',
      },
    ],
  },
  cpq: {
    eyebrow: 'CPQ',
    title: 'Configure, price, and quote with an agentic CPQ',
    body: 'Close deals faster. Scale revenue operations. Put AI to work with your revenue context and your rules, in any experience.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/product-configurator.jpg',
    background: BG,
    video: 'E4apjN8Kzcf9PtjEXvAhxp',
    primary: demo,
    secondary: trial,
    blocks: [
      {
        title: 'Close deals faster. Wherever you work.',
        body: 'Bring quoting and deal execution to wherever your team works — Slack, Claude, or any other surface. Revenue Cloud is built headless so pricing, configuration, and quoting logic lives in the APIs, not the UI.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/automatic-quoting-with-agentforce.jpg',
      },
      {
        title: 'Less overhead. Faster revenue. AI at the core.',
        body: 'Revenue Cloud is built on a single platform, with one data model, one set of workflows, and one system of control. Agents can configure products, automate implementation, and extend revenue processes faster.',
        image:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/unified-product-catalog-and-pricing.jpg',
      },
    ],
  },
};
