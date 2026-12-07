import TopicPageView from '../components/layout/TopicPageView.jsx';
import { eventLinks, eventTopics } from '../data/eventTopics.js';

export default function EventTopic() {
  return (
    <TopicPageView
      category="events"
      navLabel="Events"
      links={eventLinks}
      topics={eventTopics}
      fallbackHref="/events"
      fallbackLabel="Events"
      secondaryCta={{ label: 'All events', href: '/events' }}
    />
  );
}
