import CustomerLogos from '../components/home/CustomerLogos.jsx';
import CustomerStories from '../components/home/CustomerStories.jsx';
import DeepDive from '../components/home/DeepDive.jsx';
import DemoExperience from '../components/home/DemoExperience.jsx';
import Faq from '../components/home/Faq.jsx';
import G2Recognition from '../components/home/G2Recognition.jsx';
import GetStartedCTA from '../components/home/GetStartedCTA.jsx';
import Hero from '../components/home/Hero.jsx';
import PlatformStorytelling from '../components/home/PlatformStorytelling.jsx';
import ProductDiscovery from '../components/home/ProductDiscovery.jsx';
import Values from '../components/home/Values.jsx';

/** Shared live gradient shell for Deep Dive (4H) + Get Started CTA (4I). */
const AGENTIC_SHELL_GRADIENT =
  'linear-gradient(rgb(2, 42, 192) 0%, rgb(209, 125, 254) 100%)';

/**
 * Homepage route.
 * 4A–4I + 4J FAQ
 */
function Home() {
  return (
    <main>
      <Hero />
      <DemoExperience />
      <CustomerLogos />
      <PlatformStorytelling />
      <ProductDiscovery />
      <Values />
      <CustomerStories />
      <G2Recognition />
      <div className="relative w-full" style={{ backgroundImage: AGENTIC_SHELL_GRADIENT }}>
        <DeepDive />
        <GetStartedCTA />
      </div>
      <Faq />
    </main>
  );
}

export default Home;
