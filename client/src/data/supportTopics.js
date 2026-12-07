const wash =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/industries_category_marquee_background_desktop.webp';
const helpImage =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/11/01-marquee-hero-image.png';
const communitiesImage =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/02/communities-og-routing-page-communities.jpg';
const trailheadMark =
  'https://trailhead.salesforce.com/assets/trailhead-og-flogo-9ac90ab0d1b86ea359e1f7b60f6081fa56f0e7d8b61abfffbf572fac2f5ace5a.png';

export const supportLinks = [
  { label: 'Help', href: '/support' },
  { label: 'Communities', href: '/support/communities' },
  { label: 'Success Plans', href: '/customer-success/success-plans' },
  { label: 'Professional Services', href: '/customer-success/professional-services' },
  { label: 'Your Account', href: '/support/your-account' },
  { label: 'Digital Wallet', href: '/support/digital-wallet' },
];

function page(fields) {
  return { background: wash, video: '', blocks: [], ...fields };
}

export const supportTopics = {
  'known-issues': page({
    eyebrow: 'Salesforce Help',
    title: 'Known Issues',
    body: 'Find up-to-date information and status about our technology bugs and workarounds.',
    image: helpImage,
    primary: { label: 'See known issues', href: 'https://issues.salesforce.com/' },
  }),
  'developer-docs': page({
    eyebrow: 'Developer Documentation',
    title: 'Developer Documentation',
    body: 'Find tutorials, sample code, developer guides, and API references.',
    image: trailheadMark,
    primary: { label: 'Open the docs', href: 'https://developer.salesforce.com/docs' },
  }),
  architecture: page({
    eyebrow: 'Architecture Center',
    title: 'Architecture Center',
    body: 'Explore diagrams, decision guides, and resources to build trusted, easy, and adaptable solutions.',
    image: helpImage,
    primary: { label: 'Visit the Architecture Center', href: 'https://architect.salesforce.com/' },
  }),
  communities: page({
    eyebrow: 'Communities',
    title: 'Find communities to help grow your business and career.',
    body: 'Join the Trailblazer Community and connect with Trailblazers from anywhere. Discover apps and experts in our Partner Community to help you drive success now. And share feedback on IdeaExchange to help guide our product roadmap.',
    image: communitiesImage,
    primary: { label: 'Explore communities', href: 'https://www.salesforce.com/communities/' },
    blocks: [
      { title: 'Trailblazer Community', body: 'Connect with peers to learn skills and grow.', image: trailheadMark },
      { title: 'IdeaExchange', body: 'Help us build the Salesforce roadmap by sharing your feedback.', image: communitiesImage },
    ],
  }),
  'trailblazer-community': page({
    eyebrow: 'Trailblazer Community',
    title: 'Trailblazer Community',
    body: 'Connect with peers to learn skills and grow.',
    image: trailheadMark,
    primary: { label: 'Join the community', href: 'https://trailhead.salesforce.com/trailblazer-community/feed' },
  }),
  'slack-community': page({
    eyebrow: 'Slack Community',
    title: 'Slack Community',
    body: 'Connect with Slack end users, admins, and developers.',
    image: 'https://d34u8crftukxnk.cloudfront.net/slackpress/prod/sites/6/unfurl-slack-main.jpg',
    primary: { label: 'Join the Slack community', href: 'https://trailhead.salesforce.com/trailblazer-community/neighborhoods/slack' },
  }),
  'mulesoft-community': page({
    eyebrow: 'MuleSoft Community',
    title: 'MuleSoft Community',
    body: 'Connect with MuleSoft developers, architects and business users.',
    image: 'https://wp.sfdcdigital.com/mulesoft/en-us/wp-content/uploads/sites/40/2025/07/image_MuleSoft_OG-1.webp',
    primary: { label: 'Join the MuleSoft community', href: 'https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft' },
  }),
  'tableau-community': page({
    eyebrow: 'Tableau Community',
    title: 'Tableau Community',
    body: 'Connect with Tableau analysts, admins, developers and business users.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/12/Agenda1.webp',
    primary: { label: 'Join the Tableau community', href: 'https://trailhead.salesforce.com/trailblazer-community/neighborhoods/tableau' },
  }),
  'partner-community': page({
    eyebrow: 'Partner Community',
    title: 'Partner Community',
    body: 'Collaborate, learn, and manage your partner business.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agentexchange_ecosystem_announcement_image-1.webp',
    primary: { label: 'Open the Partner Community', href: 'https://partners.salesforce.com/' },
  }),
  ideaexchange: page({
    eyebrow: 'IdeaExchange',
    title: 'IdeaExchange',
    body: 'Help us build the Salesforce roadmap by sharing your feedback.',
    image: communitiesImage,
    primary: { label: 'Share an idea', href: 'https://ideas.salesforce.com/s/' },
  }),
  'your-account': page({
    eyebrow: 'Your Account',
    title: 'Easily manage your subscriptions directly in Salesforce.',
    body: 'Discover new products and add-ons, manage your Salesforce subscriptions, and contact support for account-related questions.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/your-account.png',
    video: 'crKDxxQpogWNQGyAxBXoPE',
    primary: { label: 'Explore Your Account', href: 'https://www.salesforce.com/your-account/' },
    blocks: [
      { title: 'Your Account App', body: 'Make payments, buy products, and manage renewals (Salesforce login required).', image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/your-account.png' },
      { title: 'Billing Portal', body: 'Access invoices and make payments (Trailblazer ID login required).', image: helpImage },
    ],
  }),
  billing: page({
    eyebrow: 'Billing Portal',
    title: 'Billing Portal',
    body: 'Access invoices and make payments (Trailblazer ID login required).',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/your-account.png',
    primary: { label: 'Open the Billing Portal', href: 'https://billing.salesforce.com/login?source=salesforce_nav' },
  }),
  'digital-wallet': page({
    eyebrow: 'Digital Wallet',
    title: 'Optimize Your Consumption with Digital Wallet',
    body: 'Digital Wallet provides near real-time data and tools to monitor and manage how you use your consumption-based Salesforce products.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/DigitalWallet-OG-Image.png',
    video: 'K5Qh85fKxuFiaHgej5xs2z',
    primary: { label: 'Explore Digital Wallet', href: 'https://www.salesforce.com/agentforce/digital-wallet/' },
  }),
};
