const plus =
  'Salesforce+ is a free platform offering live and on-demand access to Salesforce’s biggest events—Dreamforce, TDX, Connections, Tableau Conference, and more.';
const dfPhoto =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/DF26-SF-260915-JR3_2103-e1789658111202.jpg';
const dfCard =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/dreamforce-2026-card.webp';
const tdxImg =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/tdx-featured-img.webp';
const wash =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/industries_category_marquee_background_desktop.webp';

export const eventLinks = [
  { label: 'All events', href: '/events' },
  { label: 'Dreamforce', href: '/events/dreamforce' },
  { label: 'TDX', href: '/events/tdx' },
  { label: 'Connections', href: '/events/connections' },
  { label: 'Tableau Conference', href: '/events/tableau-conference' },
  { label: 'Informatica World', href: '/events/informatica-world' },
  { label: 'World Tours', href: '/events/world-tours' },
  { label: 'Salesforce+', href: '/events/salesforce-plus' },
  { label: 'Webinars', href: '/events/webinars' },
];

function page(fields) {
  return {
    background: wash,
    video: '',
    blocks: [],
    ...fields,
  };
}

export const eventTopics = {
  dreamforce: page({
    eyebrow: 'Dreamforce',
    title: 'Hey, AI. Meet the #1 CRM. Dreamforce is now on demand.',
    body: 'Watch Dreamforce 2026 on demand on Salesforce+ and join the list to learn more about Dreamforce 2027 in San Francisco. Transform every part of your business.',
    image: dfPhoto,
    video: 'MxDHKbeB6L1fFX8mGaXtL9',
    primary: { label: 'Watch now', href: 'https://www.salesforce.com/plus/experience/dreamforce_2026' },
    blocks: [
      { title: 'Stream every groundbreaking announcement.', body: 'Main Keynote, Agentforce Keynote, and the moments that defined Dreamforce 2026.', image: dfCard },
      { title: 'Agentforce Keynote: From Fast Start to Real ROI', body: '', image: dfPhoto },
    ],
  }),
  'dreamforce-2027': page({
    eyebrow: 'Dreamforce 2027',
    title: 'Get early access to everything Dreamforce.',
    body: 'Save the date: Dreamforce 2027 returns to San Francisco. Sign up for early registration alerts, agenda updates, and official event details.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/save-the-date-df27-form-content.webp',
    primary: { label: 'Save the date', href: 'https://www.salesforce.com/dreamforce/df27-save-the-date/' },
  }),
  'dreamforce-keynote': page({
    eyebrow: 'Dreamforce 2026',
    title: 'Dreamforce 2026 Main Keynote',
    body: plus,
    image: dfCard,
    primary: { label: 'Watch the keynote', href: 'https://www.salesforce.com/plus/experience/dreamforce_2026/series/dreamforce_2026_must-see_moments/episode/episode-s1e1' },
  }),
  'dreamforce-moments': page({
    eyebrow: 'Dreamforce 2026',
    title: 'Dreamforce 2026 Must-See Moments',
    body: 'Stream every groundbreaking announcement from Dreamforce 2026, free on Salesforce+.',
    image: dfPhoto,
    primary: { label: 'Watch the series', href: 'https://www.salesforce.com/plus/experience/dreamforce_2026/series/dreamforce_2026_must-see_moments' },
  }),
  tdx: page({
    eyebrow: 'TDX 2027',
    title: 'Frontier AI meets the enterprise',
    body: 'Bring the AI tools you love. Connect them to trusted enterprise data, apps, and workflows. Learn how to turn your biggest AI ideas into real-world solutions. Only at TDX.',
    image: tdxImg,
    video: 'E4EyMxdDpHikXyfSp1BWtq',
    primary: { label: 'Register now', href: 'https://www.salesforce.com/tdx/' },
  }),
  'tdx-why': page({
    eyebrow: 'TDX 2027',
    title: 'Take frontier AI from prototype to production',
    body: 'Go deeper with frontier AI through hands-on learning, technical sessions, and direct access to the experts behind the technology.',
    image: tdxImg,
    primary: { label: 'Register now', href: 'https://www.salesforce.com/tdx/why-attend/' },
  }),
  'tdx-faq': page({
    eyebrow: 'TDX 2027',
    title: 'You’ve got questions. We’ve got answers.',
    body: 'We have answers to all your TDX 2027 questions including how to register, hackathons, bootcamps, and certifications.',
    image: tdxImg,
    primary: { label: 'Read the FAQ', href: 'https://www.salesforce.com/tdx/faq/' },
  }),
  'tdx-sessions': page({
    eyebrow: 'TDX 2027',
    title: 'TDX session catalog',
    body: 'Browse the TDX 2027 session catalog and build your agenda.',
    image: tdxImg,
    primary: { label: 'Browse sessions', href: 'https://reg.salesforce.com/flow/plus/tdx27/sessioncatalog/page/catalog' },
  }),
  connections: page({
    eyebrow: 'Connections',
    title: 'Lead the biggest shift in marketing. Ever.',
    body: 'CNX 2026 is the Salesforce Marketing Conference for marketers building the agentic enterprise.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/02/event-claim.webp',
    primary: { label: 'Watch highlights', href: 'https://www.salesforce.com/plus/experience/connections_2026/series/connections_2026_highlights' },
    blocks: [
      { title: 'Lead the market with experiences that adapt to every customer.', body: 'AI is reshaping marketing. Learn what’s driving revenue right now.', image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/02/cnx26-hp-carousel-increase-cltv2.webp' },
      { title: 'Stop reactive campaigns. Start being proactive.', body: 'End notifications. Start two-way conversations.', image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/02/cnx26-hp-carousel-grow-revenue2.webp' },
    ],
  }),
  'connections-2027': page({
    eyebrow: 'Connections 2027',
    title: 'Join the list for Connections 2027',
    body: 'Join the list for Connections 2027.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/join-the-list-connections-2027.png',
    primary: { label: 'Join the list', href: 'https://www.salesforce.com/connections/join-the-list/' },
  }),
  'connections-highlights': page({
    eyebrow: 'Connections 2026',
    title: 'Connections 2026 Highlights',
    body: plus,
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/02/event-claim.webp',
    primary: { label: 'Watch highlights', href: 'https://www.salesforce.com/plus/experience/connections_2026/series/connections_2026_highlights' },
  }),
  'connections-keynote': page({
    eyebrow: 'Connections 2026',
    title: 'Connections 2026 Keynote',
    body: plus,
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/02/cnx26-hp-carousel-improve-roi2.webp',
    primary: { label: 'Watch the keynote', href: 'https://www.salesforce.com/plus/experience/connections_2026/series/connections_2026_highlights/episode/episode-s1e2' },
  }),
  'tableau-conference': page({
    eyebrow: 'Tableau Conference',
    title: 'Data in action. Real AI advantage. Real impact.',
    body: 'Hands-on analytics, AI, and skills you’ll use by Monday. Only at Tableau Conference.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/12/Agenda1.webp',
    primary: { label: 'Watch now', href: 'https://www.salesforce.com/plus/experience/tableau_conference_2026/series/tableau_conference_2026_highlights' },
    blocks: [
      { title: 'Redefine how your decisions are made at the data and analytics event of the year.', body: 'Go from aha! to action.', image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/03/tabconscreen.jpg' },
    ],
  }),
  'tableau-conference-2027': page({
    eyebrow: 'Tableau Conference 2027',
    title: 'Be the first to know about Tableau Conference 2027',
    body: 'Sign up for updates on Tableau Conference 2027, including big pass savings, first access to hotels, important announcements, and so much more.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/12/Agenda1.webp',
    primary: { label: 'Join the list', href: 'https://www.salesforce.com/tableau-conference/form-tc27-be-the-first-to-know/' },
  }),
  'tableau-highlights': page({
    eyebrow: 'Tableau Conference 2026',
    title: 'Tableau Conference 2026 Highlights',
    body: plus,
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/01/TC_Shreya_Arya.webp',
    primary: { label: 'Watch highlights', href: 'https://www.salesforce.com/plus/experience/tableau_conference_2026/series/tableau_conference_2026_highlights' },
  }),
  'tableau-keynote': page({
    eyebrow: 'Tableau Conference 2026',
    title: 'Tableau Conference 2026 Keynote',
    body: plus,
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/01/TC_Ravi_Mistry.webp',
    primary: { label: 'Watch the keynote', href: 'https://www.salesforce.com/plus/experience/tableau_conference_2026/series/tableau_conference_2026_highlights/episode/episode-s1e5' },
  }),
  'informatica-world': page({
    eyebrow: 'Informatica World',
    title: 'Informatica World',
    body: 'Ignite your data strategy, unlock AI’s full potential, and lead your organization into the future.',
    image: 'https://www.informaticaworld.com/content/dam/informaticaworld/images/misc/iw26-streaming.png',
    primary: { label: 'Explore Informatica World', href: 'https://www.informaticaworld.com/' },
  }),
  'informatica-sessions': page({
    eyebrow: 'Informatica World 2026',
    title: 'Informatica World General Sessions',
    body: plus,
    image: 'https://www.informaticaworld.com/content/dam/informaticaworld/images/misc/iw25-social-share-1200x630.jpg',
    primary: { label: 'Watch general sessions', href: 'https://www.salesforce.com/plus/experience/informatica_world_2026/series/informatica_world_2026_general_sessions' },
  }),
  'informatica-on-demand': page({
    eyebrow: 'Informatica World 2026',
    title: 'Sessions on demand',
    body: 'Watch Informatica World 2026 sessions on Salesforce+.',
    image: 'https://www.informaticaworld.com/content/dam/informaticaworld/images/misc/iw26-streaming.png',
    primary: { label: 'Watch on demand', href: 'https://www.salesforce.com/plus/experience/informatica_world_2026' },
  }),
  'world-tours': page({
    eyebrow: 'World Tour',
    title: 'Find a World Tour near you',
    body: 'Join us in cities around the world to experience the latest Salesforce innovations in apps, data, and agents. Connect with leaders and experts from your industry at a World Tour near you.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agentforce-world-tour-new-york.webp',
    primary: { label: 'Get updates', href: 'https://www.salesforce.com/agentforce/events/save-the-date/' },
  }),
  'world-tour-nyc': page({
    eyebrow: 'World Tour New York',
    title: 'Unlock more value across your business. All in one day.',
    body: 'World Tour is back in New York with the latest innovations from Dreamforce. Experience Agentforce Coworker, Salesforce with Claude, Slackforce, and more.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agentforce-world-tour-new-york.webp',
    primary: { label: 'Register for free', href: 'https://www.salesforce.com/events/world-tour/nyc/' },
  }),
  'world-tour-philadelphia': page({
    eyebrow: 'World Tour Essentials Philadelphia',
    title: 'Unlock more value across your business. All in one day.',
    body: 'Thanks for joining us at World Tour Essentials Philadelphia. Continue the momentum with expert-led sessions, real-world use cases, and the latest product announcements, available on demand, all for free on Salesforce+.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/aiforce-wt-philadelphia-hero.webp',
    background: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/dal_hero_background_.webp',
    primary: { label: 'Watch now', href: 'https://www.salesforce.com/events/world-tour/philadelphia/' },
  }),
  'salesforce-plus': page({
    eyebrow: 'Salesforce+',
    title: 'Salesforce+',
    body: 'Fuel your professional growth and transform your company with our free live streaming and on-demand events. ' + plus,
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/events-overview-sf-plus-df26.webp',
    primary: { label: 'Visit Salesforce+', href: 'https://www.salesforce.com/plus/' },
  }),
  'plus-agentforce': page({
    eyebrow: 'Salesforce+',
    title: 'Agentforce and AI',
    body: 'Explore Agentforce and AI sessions on Salesforce+, free and on demand.',
    image: dfCard,
    primary: { label: 'Explore Agentforce and AI', href: 'https://www.salesforce.com/plus/explore/explore-agentforce-ai' },
  }),
  'plus-data': page({
    eyebrow: 'Salesforce+',
    title: 'Data, Analytics, and Integration',
    body: 'Watch data, analytics, and integration sessions on Salesforce+.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/12/Agenda1.webp',
    primary: { label: 'Explore the collection', href: 'https://www.salesforce.com/plus/explore/data-analytics-integration' },
  }),
  'plus-mylist': page({
    eyebrow: 'Salesforce+',
    title: 'My List',
    body: 'Save sessions on Salesforce+ and pick up where you left off.',
    image: dfCard,
    primary: { label: 'Open My List', href: 'https://www.salesforce.com/plus/mylist' },
  }),
  webinars: page({
    eyebrow: 'Webinars',
    title: 'Upcoming and On-Demand Webinars',
    body: 'Register to watch our upcoming live webinars or listen to on-demand webinars at any time. Whatever your business needs, you\'ll find a wealth of knowledge and business insights.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/webinars-landing-featured-image.jpg',
    background: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/01/backgrounds-marquee-background-agentforce-sales.jpg',
    primary: { label: 'Browse webinars', href: 'https://www.salesforce.com/events/webinars/' },
  }),
  community: page({
    eyebrow: 'Community',
    title: 'Community-led conferences',
    body: 'Meet Trailblazers at community-led conferences on Trailhead.',
    image: tdxImg,
    primary: { label: 'See community conferences', href: 'https://trailhead.salesforce.com/community/conferences/' },
  }),
  'customer-success': page({
    eyebrow: 'Customer Success',
    title: 'Customer Success events',
    body: 'Join Customer Success events and keep learning with the teams who run Salesforce with you.',
    image: dfCard,
    primary: { label: 'See Customer Success events', href: 'https://cs.salesforce.com/' },
  }),
  developers: page({
    eyebrow: 'Developers',
    title: 'Developer events',
    body: 'Find Salesforce developer events, workshops, and community meetups.',
    image: tdxImg,
    primary: { label: 'See developer events', href: 'https://developer.salesforce.com/events' },
  }),
  'user-groups': page({
    eyebrow: 'Trailblazer Community',
    title: 'Local user groups',
    body: 'Find a Trailblazer Community Group near you.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/feature-image-trailblazer-stories.png',
    primary: { label: 'Find a group', href: 'https://trailblazercommunitygroups.com/' },
  }),
};
