import TopicPageView from '../components/layout/TopicPageView.jsx';
import { learningLinks, learningTopics } from '../data/learningTopics.js';

export default function LearningTopic() {
  return (
    <TopicPageView
      category="learning"
      navLabel="Learning"
      links={learningLinks}
      topics={learningTopics}
      fallbackHref="/learning/resources"
      fallbackLabel="Resources"
      secondaryCta={{ label: 'All resources', href: '/learning/resources' }}
      imageContain
    />
  );
}
