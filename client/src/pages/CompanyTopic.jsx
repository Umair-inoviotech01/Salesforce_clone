import TopicPageView from '../components/layout/TopicPageView.jsx';
import { companyLinks, companyTopics } from '../data/companyTopics.js';

export default function CompanyTopic() {
  return (
    <TopicPageView
      category="company"
      navLabel="Company"
      links={companyLinks}
      topics={companyTopics}
      fallbackHref="/company/our-story"
      fallbackLabel="Our story"
      secondaryCta={{ label: 'Contact us', href: '/contact' }}
    />
  );
}
