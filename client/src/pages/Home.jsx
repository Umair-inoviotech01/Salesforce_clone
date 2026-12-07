import Agentblazer from '../components/home/Agentblazer.jsx';
import AiSuccess from '../components/home/AiSuccess.jsx';
import AnalystRecognition from '../components/home/AnalystRecognition.jsx';
import AskPiper from '../components/home/AskPiper.jsx';
import CustomerLogos from '../components/home/CustomerLogos.jsx';
import CustomerStories from '../components/home/CustomerStories.jsx';
import DemoExperience from '../components/home/DemoExperience.jsx';
import FoundationsPromo from '../components/home/FoundationsPromo.jsx';
import Hero from '../components/home/Hero.jsx';
import IndustrySolutions from '../components/home/IndustrySolutions.jsx';
import NewsletterPromo from '../components/home/NewsletterPromo.jsx';
import PlatformForChange from '../components/home/PlatformForChange.jsx';
import PlatformStorytelling from '../components/home/PlatformStorytelling.jsx';

function Home() {
  return (
    <main>
      <div className="agentic-php-wrapper">
        <Hero />
        <DemoExperience />
        <CustomerLogos />
      </div>
      <PlatformStorytelling />
      <CustomerStories />
      <IndustrySolutions />
      <AnalystRecognition />
      <FoundationsPromo />
      <Agentblazer />
      <PlatformForChange />
      <AiSuccess />
      <NewsletterPromo />
      <AskPiper />
    </main>
  );
}

export default Home;
