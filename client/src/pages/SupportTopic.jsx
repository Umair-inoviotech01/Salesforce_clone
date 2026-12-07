import TopicPageView from '../components/layout/TopicPageView.jsx';
import { supportLinks, supportTopics } from '../data/supportTopics.js';

export default function SupportTopic() {
  return (
    <TopicPageView
      category="support"
      navLabel="Support"
      links={supportLinks}
      topics={supportTopics}
      fallbackHref="/support"
      fallbackLabel="Support"
      secondaryCta={{ label: 'Contact us', href: '/contact' }}
    />
  );
}
