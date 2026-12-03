import CustomerLogos from '../components/home/CustomerLogos.jsx';
import CustomerStories from '../components/home/CustomerStories.jsx';
import Faq from '../components/home/Faq.jsx';
import AskPiper from '../components/home/AskPiper.jsx';
import ChapterStage from '../components/home/ChapterStage.jsx';
import EarningsBanner from '../components/home/EarningsBanner.jsx';
import Hero from '../components/home/Hero.jsx';
import Agentblazer from '../components/home/Agentblazer.jsx';
import AiSuccess from '../components/home/AiSuccess.jsx';
import NewsletterPromo from '../components/home/NewsletterPromo.jsx';
import PlatformForChange from '../components/home/PlatformForChange.jsx';
import AnalystRecognition from '../components/home/AnalystRecognition.jsx';
import FoundationsPromo from '../components/home/FoundationsPromo.jsx';
import IndustrySolutions from '../components/home/IndustrySolutions.jsx';
import PlatformStorytelling from '../components/home/PlatformStorytelling.jsx';

function Home() {
  return (
    <main>
      <EarningsBanner />
      <ChapterStage />
      <CustomerStories />
      <Hero />
      <CustomerLogos />
      <PlatformStorytelling />
      <IndustrySolutions />
      <AnalystRecognition />
      <FoundationsPromo />
      <Agentblazer />
      <PlatformForChange />
      <AiSuccess />
      <NewsletterPromo />
      <Faq />
      <AskPiper />
    </main>
  );
}

export default Home;
