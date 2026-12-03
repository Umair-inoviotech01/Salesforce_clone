const cdn = (path) => `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const slackAnnouncement = {
  body: 'Slack provides the infrastructure to distribute trusted agents at scale.',
  label: 'Read more',
  href: 'https://www.slack.com/resources/why-use-slack/ai-agent-infrastructure',
};

export const slackHero = {
  eyebrow: 'Slack',
  title: 'The most innovative companies run on Slack and Salesforce',
  body: 'Slack is now included with every new Salesforce org. No setup required.',
  learnHref: 'https://www.salesforce.com/blog/connect-slack-to-salesforce/',
  primary: {
    label: 'Watch demo',
    href: 'https://www.salesforce.com/slack/demos/overview/',
  },
  secondary: {
    label: 'Get started',
    href: 'https://www.slack.com/get-started',
  },
  image: cdn('2026/09/unfurl-slack-main.jpg'),
};

export const slackLogos = [
  { id: 'anthropic', name: 'Anthropic', src: cdn('2026/09/logo-anthropic_949b8e.webp') },
  { id: 'openai', name: 'OpenAI', src: cdn('2026/09/logo-openai.webp') },
  { id: 'oneoncology', name: 'One Oncology', src: cdn('2026/09/logo-oneoncology.webp') },
  { id: 'rocket', name: 'Rocket Mortgage', src: cdn('2026/09/logo-rocketcompanies.webp') },
  { id: 'rbc', name: 'RBC Wealth Management', src: cdn('2026/09/logo-rbc-wealth-management.webp') },
  { id: 'rivian', name: 'Rivian', src: cdn('2026/09/logo-rivian.webp') },
  { id: 'slalom', name: 'Slalom', src: cdn('2026/09/logo-slalom_fb1a2c.webp') },
  { id: 'stripe', name: 'Stripe', src: cdn('2026/09/logo-stripe_7cb681.webp') },
  { id: 'ibm', name: 'IBM', src: cdn('2026/09/logo-ibm.webp') },
];

export const slackStartCards = [
  {
    id: 'salesforce',
    title: 'How does Slack work with Salesforce?',
    image: cdn('2026/09/unfurl-slack-main.jpg'),
    href: '#slack-and-salesforce',
  },
  {
    id: 'team',
    title: 'What else can Slack do for my team?',
    image: cdn('2026/09/unfurl-slack-main.jpg'),
    href: '#slack-capabilities',
  },
  {
    id: 'small-business',
    title: 'How do I grow my small business with Slack?',
    image: cdn('2026/09/unfurl-slack-main.jpg'),
    href: 'https://www.slack.com/solutions/small-business',
  },
];

export const slackUpdates = [
  {
    id: 'agent-infrastructure',
    date: 'December 2026',
    title: 'Slack is your Agent Infrastructure for Enterprise Scale',
    body: 'Slack gives agents business context, a shared place to work with teams, and the controls IT needs to scale safely.',
    image: cdn('2026/12/sfdc-agent-infrastructure-whats-new-720x405-1.png'),
    href: 'https://www.slack.com/resources/why-use-slack/ai-agent-infrastructure',
  },
  {
    id: 'slackbot',
    date: 'November 2026',
    title: 'AI for every employee, without the token meter',
    body: 'Slackbot helps teams get answers, create content, and tackle everyday tasks at a predictable cost.',
    image: cdn('2026/11/img-slackbot-tokenless-salesforce-promo-1.png'),
    href: 'https://slack.com/resources/why-use-slack/tokenless-ai-slackbot',
  },
  {
    id: 'multiplayer',
    date: 'November 2026',
    title: 'Slack Is Where AI Becomes Multiplayer',
    body: 'Bring AI out of private chats so teams and agents can collaborate in shared channels.',
    image: cdn('2026/11/Multiplayer-ai-whats-new-feature.png'),
    href: 'https://slack.com/resources/why-use-slack/multiplayer-ai',
  },
  {
    id: 'frontline',
    date: 'October 2026',
    title: 'One work OS, from headquarters to the floor',
    body: 'Slack Frontline gives deskless teams a secure way to manage tasks and stay connected.',
    image: cdn('2026/10/Hero_1920x1080.jpg'),
    href: 'https://www.salesforce.com/slack/slack-frontline',
  },
];

export const slackClouds = [
  { id: 'agentforce', title: 'Agentforce', body: 'Put AI agents to work directly in your channels.', icon: cdn('2024/09/icon-agentforce.svg'), href: 'https://www.salesforce.com/slack/agentforce' },
  { id: 'sales', title: 'Sales Cloud', body: 'Close deals faster with Agentforce and your CRM in Slack.', icon: cdn('2024/06/icon-sales.svg'), href: 'https://www.salesforce.com/slack/solutions/sales' },
  { id: 'service', title: 'Service Cloud', body: 'Resolve cases without leaving the flow of work.', icon: cdn('2024/06/icon-service.svg'), href: 'https://www.salesforce.com/slack/solutions/service' },
  { id: 'marketing', title: 'Marketing Cloud', body: 'Run campaigns and see audience trends without switching tabs.', icon: cdn('2024/06/icon-marketing.svg'), href: 'https://www.salesforce.com/slack/solutions/marketing' },
  { id: 'tableau', title: 'Tableau Next', body: 'See data, discuss it, and act on it from the same place.', icon: cdn('2024/06/icon-tableau.svg'), href: 'https://www.salesforce.com/slack/solutions/tableau' },
];

export const slackWays = [
  { id: 'teamwork', title: 'AI-powered Teamwork', body: 'Close deals and move projects forward with people and AI agents together.', image: cdn('2026/09/overview-teamwork.webp'), href: 'https://www.salesforce.com/slack/ai-powered-teamwork/' },
  { id: 'slackbot', title: 'Slackbot', body: 'Meet your AI teammate that already knows your business.', image: cdn('2026/09/overview-slackbot.webp'), href: 'https://www.salesforce.com/slack/slackbot/' },
  { id: 'platform', title: 'Platform', body: 'Build, deploy, and securely scale apps and trusted partner tools.', image: cdn('2026/09/overview-platform.webp'), href: 'https://www.salesforce.com/slack/platform/' },
  { id: 'crm', title: 'CRM in Slack', body: 'Everything your growing team needs is here, right out of the box.', image: cdn('2026/09/overiew-crm.webp'), href: 'https://www.salesforce.com/slack/crm/' },
];

export const slackStats = [
  { id: 'roi', value: '312', suffix: '%', caption: 'ROI', detail: 'Independent Forrester research proves Slack turns AI investment into measurable business returns.' },
  { id: 'hours', value: '20', suffix: ' hrs', caption: 'per week saved', detail: 'Slackbot helps heavy Slackbot users get more done without leaving Slack.' },
  { id: 'calls', value: '2.9M', suffix: '', caption: 'MCP tool calls per week', detail: 'Agents in Slack are completing work at unprecedented scale.' },
  { id: 'productivity', value: '49', suffix: '%', caption: 'productivity increase', detail: 'Salesforce and Slack help teams move faster through conversation.' },
];

export const slackTeams = {
  title: 'Using Microsoft?',
  highlight: '76% of Slack customers do too!',
  body: 'Teams is a solid tool for meetings, calls, and calendars. Slack brings people, data, apps, and agents together in one place, so everything works better for you.',
  label: 'Compare Slack and Microsoft Teams',
  href: 'https://www.salesforce.com/slack/slack-and-teams/',
  image: cdn('2026/09/promo-slack-teams.webp'),
};

export const slackResources = [
  { id: 'guide', eyebrow: 'Guide', title: 'AI for every employee, without the token meter', image: cdn('2026/09/resources-10-ways-to-make-your-work-life-better-with-slack.jpg'), href: 'https://www.slack.com/resources/why-use-slack/10-ways-to-make-your-work-life-better-with-slack' },
  { id: 'paper', eyebrow: 'White Paper', title: 'How Conversational Context Improves Productivity', image: cdn('2026/09/resources-agentic-capabilities-slack-conversational-context-productivity.jpg'), href: 'https://www.slack.com/resources/why-use-slack/agentic-capabilities-slack-conversational-context-productivity' },
  { id: 'teams', eyebrow: 'Guide', title: '10 Ways Teams Move Faster and Work Smarter with Slackbot', image: cdn('2026/09/resources-teams-work-smarter-with-slackbot-and-ai.jpg'), href: 'https://www.slack.com/resources/why-use-slack/teams-work-smarter-with-slackbot-and-ai' },
];

export const slackNext = [
  { id: 'free', title: 'Get started with Slack for free.', body: 'Fast setup, zero commitment.', label: 'Get Slack', href: 'https://www.slack.com/get-started' },
  { id: 'salesforce', title: 'Already using Salesforce?', body: 'Connect a free Slack workspace to your Salesforce instance.', label: 'Learn how', href: 'https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_setup.htm&type=5' },
  { id: 'sales', title: 'Talk to a sales rep', body: 'Schedule a custom demo and get answers to your questions.', label: 'Get in touch', href: 'https://www.salesforce.com/form/contact/slack/' },
];

export const slackFaq = [
  { id: 'use', question: 'How does Slack help my sales team work with Salesforce?', answer: 'Slack brings your deal team, Salesforce data, and AI agents together in one place. Reps can see opportunity details and get instant answers from Slackbot without hopping between tools.' },
  { id: 'clouds', question: 'What Salesforce products connect with Slack?', answer: 'Slack connects with Sales Cloud, Service Cloud, Marketing Cloud, Agentforce, and Slack-native Salesforce apps for approvals, record notifications, and workflow automation.' },
  { id: 'records', question: 'Can Slackbot update Salesforce records?', answer: 'Yes. Slackbot can create and update Salesforce records in conversation, with human confirmation before changes are saved. Salesforce Channels can also connect conversations directly to records.' },
  { id: 'flow', question: 'Does Slack work with Salesforce Flow?', answer: 'Salesforce Flow includes native Slack actions, while Slack Workflow Builder can trigger steps that read or write Salesforce records. Salesforce approvals can also run directly in Slack.' },
  { id: 'update', question: 'How can I update a Salesforce record from Slack?', answer: 'Tell Slackbot what changed in plain language and confirm the suggested update. If a Salesforce Channel is attached to the record, you can also use channel quick actions.' },
  { id: 'approvals', question: 'Can approvals happen in Slack?', answer: 'Yes. Approval requests can appear directly in Slack with approve and reject actions built in.' },
];
