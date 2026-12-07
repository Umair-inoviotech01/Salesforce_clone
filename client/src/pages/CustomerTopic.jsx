import TopicPageView from '../components/layout/TopicPageView.jsx';
import { customerLinks, customerTopics } from '../data/customerTopics.js';

export default function CustomerTopic() {
  return (
    <TopicPageView
      category="customers"
      navLabel="Customers"
      links={customerLinks}
      topics={customerTopics}
      fallbackHref="/customer-stories"
      fallbackLabel="Customer Stories"
      secondaryCta={{ label: 'All stories', href: '/customer-stories' }}
      videoHeading="Watch the story"
    />
  );
}
