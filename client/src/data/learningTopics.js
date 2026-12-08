const wash =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/industries_category_marquee_background_desktop.webp';
const trailheadMark =
  'https://trailhead.salesforce.com/assets/trailhead-og-flogo-9ac90ab0d1b86ea359e1f7b60f6081fa56f0e7d8b61abfffbf572fac2f5ace5a.png';

export const learningLinks = [
  { label: 'Trailhead', href: '/learning/trailhead' },
  { label: 'Trails', href: '/learning/trails' },
  { label: 'Certification', href: '/learning/certification' },
  { label: 'Career Paths', href: '/learning/career-paths' },
  { label: 'Free trial', href: '/learning/free-trial' },
  { label: 'What is Salesforce?', href: '/learning/what-is-salesforce' },
  { label: 'Blogs', href: '/learning/blogs' },
  { label: 'Resources', href: '/learning/resources' },
];

function page(fields) {
  return { background: wash, video: '', blocks: [], ...fields };
}

export const learningTopics = {
  trailhead: page({
    eyebrow: 'Trailhead',
    title: 'Build Salesforce and AI Skills',
    body: 'Learn for free with hands-on training on Trailhead. Build real-world expertise to solve business challenges and drive impact.',
    image: trailheadMark,
    primary: { label: 'Explore Trailhead', href: '/learning/trailhead' },
  }),
  trails: page({
    eyebrow: 'Trailhead',
    title: 'Trails',
    body: 'Trails are guided learning paths through modules and projects that help you cover the most ground in the shortest amount of time.',
    image: trailheadMark,
    primary: { label: 'Browse trails', href: '/learning/trails' },
  }),
  academy: page({
    eyebrow: 'Trailhead Academy',
    title: 'Expert-led Learning',
    body: 'Skill up for the future from anywhere with Trailhead, our free, online learning platform. Expert-led classes are taught through Trailhead Academy.',
    image: trailheadMark,
    primary: { label: 'Explore Trailhead Academy', href: '/products' },
  }),
  certification: page({
    eyebrow: 'Trailhead Academy',
    title: 'Salesforce Certification',
    body: 'Show what you know with Salesforce certifications, offered through Trailhead Academy.',
    image: trailheadMark,
    primary: { label: 'See certifications', href: '/products' },
  }),
  'career-paths': page({
    eyebrow: 'Trailhead',
    title: 'Salesforce Career Paths',
    body: 'Build the skills to lead in the Agentic AI era. Our free guided pathways take you from CRM basics to deploying autonomous AI agents, helping you bridge the gap between technical fluency and career-ready confidence.',
    image: trailheadMark,
    primary: { label: 'Explore career paths', href: '/learning/trailhead' },
  }),
  'higher-education': page({
    eyebrow: 'Salesforce for Higher Education',
    title: 'Salesforce for Higher Education',
    body: 'Discover curriculum, tools, and expert guidance that bring Salesforce and AI skills into the classroom — and drive real-world impact.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/04/higher-education-overview-marquee-three-1.png',
    primary: { label: 'Explore programs', href: '/products' },
  }),
  'free-trial': page({
    eyebrow: 'Free trial',
    title: 'Salesforce CRM Free Trial',
    body: 'Choose from Salesforce free CRM and product trials to find your perfect fit. Access sales, service, and marketing tools for free — no credit card required.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/04/htb-free-trial-og.jpg',
    primary: { label: 'Start for free', href: '/get-started' },
  }),
  'developer-edition': page({
    eyebrow: 'Developer Edition',
    title: 'Developer Edition',
    body: 'Sign up for a free Developer Edition so you can build and test on the Salesforce platform.',
    image: trailheadMark,
    primary: { label: 'Sign up', href: '/form/developer-signup' },
  }),
  'what-is-salesforce': page({
    eyebrow: 'New to Salesforce',
    title: 'What is Salesforce?',
    body: 'Salesforce is the world’s #1 AI CRM. Our leading customer relationship management platform brings together people, AI agents, apps, and data on one open, trusted platform across any surface your business runs on.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/04/image_2_16x9_1x.webp',
    video: 'TAzgsBKsACibJf8fHxWaLb',
    primary: { label: 'Learn more about Salesforce', href: '/products' },
  }),
  'customer-360': page({
    eyebrow: 'Customer 360',
    title: 'Customer 360: a complete guide to unified customer data',
    body: 'Customer 360 brings together Salesforce’s category-leading AI-powered apps for sales, service, marketing, commerce, IT, industries, partners, and more.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/01/marquee_products_whatisCustomer360.jpg',
    primary: { label: 'Read the guide', href: '/learning/blogs' },
  }),
  'ai-agents': page({
    eyebrow: 'AI agents',
    title: 'What Are AI Agents?',
    body: 'An AI agent is a piece of software that uses generative AI to solve problems: it decides what to do and determines what tools to use, instead of following a script written in advance.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/11/marquee-af-ai-agents.jpg',
    primary: { label: 'Learn about AI agents', href: '/products/agentforce' },
  }),
  'agentforce-video': page({
    eyebrow: 'Agentforce',
    title: 'What is Agentforce Video',
    body: 'Watch the What is Agentforce video.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/01/collection-header-img-Agentforce-2.webp',
    video: 'SoaZMzbG3LrFckm9uqeBk3',
    primary: { label: 'Watch on Salesforce', href: '/products/agentforce' },
  }),
  blogs: page({
    eyebrow: 'Blogs',
    title: 'Get expert advice on agentic AI, data, and CRM for your company and career.',
    body: 'From the latest trends dominating your industry to career-specific tips, find the information you need to help you succeed.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/01/og-blog-routing-page.jpg',
    primary: { label: 'Explore all blogs', href: '/learning/blogs' },
  }),
  '360-blog': page({
    eyebrow: 'The 360 Blog',
    title: 'The 360 Blog',
    body: 'Stay in step with the latest trends at work. Learn more about the technologies that matter most to your business.',
    image: 'https://www.salesforce.com/blog/wp-content/uploads/sites/2/2020/09/default.jpg',
    primary: { label: 'Read the 360 Blog', href: '/learning/blogs' },
  }),
  'ai-research': page({
    eyebrow: 'AI Research',
    title: 'AI Research',
    body: 'Read Salesforce research on artificial intelligence.',
    image: 'https://www.salesforce.com/blog/wp-content/uploads/sites/2/2020/09/default.jpg',
    primary: { label: 'Read AI Research', href: '/learning/blogs' },
  }),
  'developer-blog': page({
    eyebrow: 'Developer Blog',
    title: 'Developer Blog',
    body: 'News, tips, and stories for people building on Salesforce. The full blog is published on Salesforce Developers.',
    image: trailheadMark,
    primary: { label: 'Read the Developer Blog', href: '/learning/developer-docs' },
  }),
  salesblazer: page({
    eyebrow: 'Salesblazer',
    title: 'Salesblazer',
    body: 'Get free sales templates, workbooks, and guides. Improve your processes and streamline your sales with these expert-backed resources.',
    image: 'https://www.salesforce.com/blog/wp-content/uploads/sites/2/2023/09/salesblazer-hub-resource-card.webp',
    primary: { label: 'Explore Salesblazer', href: '/learning/blogs' },
  }),
  resources: page({
    eyebrow: 'Resources',
    title: 'Explore free articles, guides, demos, best practices, research, and more.',
    body: 'Access a wide range of free Salesforce resources, including in-depth articles, expert guides, best practice tips, and videos to help you succeed.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/08/salesforce-logo.webp',
    primary: { label: 'Explore all resources', href: '/learning/resources' },
  }),
  'analyst-reports': page({
    eyebrow: 'Analyst Reports',
    title: 'Analyst Reports',
    body: 'Discover the latest perspectives from leading analyst firms on Salesforce across CRM, AI, data, and more, including in-depth evaluations of our products, capabilities, and market presence.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/01/og-blog-routing-page.jpg',
    primary: { label: 'Read analyst reports', href: '/company/our-story' },
  }),
  'developer-docs': page({
    eyebrow: 'Developers',
    title: 'Developer Documentation',
    body: 'Find tutorials, sample code, developer guides, and API references.',
    image: trailheadMark,
    primary: { label: 'Open the docs', href: '/learning/developer-docs' },
  }),
  newsletter: page({
    eyebrow: 'Newsletter',
    title: 'Role-based newsletter',
    body: 'Sign up for Salesforce news tailored to your role.',
    image: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/01/og-blog-routing-page.jpg',
    primary: { label: 'Sign up', href: '/form/other/role-based-newsletter' },
  }),
};
