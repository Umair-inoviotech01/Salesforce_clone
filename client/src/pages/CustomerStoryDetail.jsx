import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { customerStoryCards } from '../data/customerStoriesPage.js';
import { api } from '../lib/api.js';

export default function CustomerStoryDetail() {
  const { slug } = useParams();
  const staticMatch = customerStoryCards.find((card) => card.id === slug) || null;
  const [remoteState, setRemoteState] = useState({ slug: '', data: null, settled: false });

  useEffect(() => {
    let active = true;

    api
      .get(`/api/customer-stories/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (active) {
          setRemoteState({ slug, data: res?.data || null, settled: true });
        }
      })
      .catch(() => {
        if (active) setRemoteState({ slug, data: null, settled: true });
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const story = remoteState.slug === slug && remoteState.data ? remoteState.data : staticMatch;
  const loading = !story && !(remoteState.slug === slug && remoteState.settled);

  if (loading) {
    return (
      <div className="container-page py-20 text-center text-[#032d60]">
        Loading customer story...
      </div>
    );
  }

  if (!story) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="font-display text-4xl font-semibold" style={{ color: '#032d60' }}>
          Customer story not found
        </h1>
        <Link
          to="/customer-stories"
          className="mt-6 inline-flex rounded-full bg-[#066afe] px-6 py-3 text-sm font-semibold text-white no-underline"
          style={{ color: '#ffffff' }}
        >
          Back to Customer Stories
        </Link>
      </div>
    );
  }

  const related = customerStoryCards.filter((item) => item.id !== slug).slice(0, 3);

  return (
    <main className="product-page bg-white text-[#181818]">
      <section
        className="py-14 md:py-20"
        style={{ background: 'linear-gradient(180deg, #EAF5FE 0%, #FFFFFF 100%)' }}
      >
        <div className="container-page grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <Link
              to="/customer-stories"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#014486] no-underline hover:underline"
            >
              ← All Customer Stories
            </Link>
            <span className="mt-4 block w-fit rounded-full bg-[#eaf5fe] px-3 py-1 text-xs font-bold text-[#032d60]">
              {story.badge || 'Customer Story'}
            </span>
            <h1
              className="mt-3 font-display text-3xl leading-tight font-semibold md:text-5xl"
              style={{ color: '#001e5b' }}
            >
              {story.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-[#181818] md:text-lg">
              {story.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[...(story.products || []), ...(story.industries || []), ...(story.topics || [])]
                .slice(0, 8)
                .map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#d8dee6] bg-white px-3 py-1 text-xs font-semibold text-[#032d60]"
                  >
                    {tag}
                  </span>
                ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {story.href?.startsWith('http') ? (
                <a
                  href={story.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-[#066afe] px-7 py-3 text-sm font-bold text-white no-underline hover:bg-[#022ac0]"
                  style={{ color: '#ffffff' }}
                >
                  Read full story on Salesforce.com
                </a>
              ) : null}
              <Link
                to="/contact"
                className="inline-flex rounded-full border-2 border-[#022ac0] px-7 py-3 text-sm font-bold text-[#022ac0] no-underline hover:bg-[#eaf5fe]"
              >
                Talk to Sales
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-[0_12px_32px_rgba(3,45,96,0.12)]">
            <img
              src={story.image}
              alt={story.imageAlt || story.title}
              className={`aspect-[16/10] w-full rounded-xl ${
                story.imageFit === 'contain' ? 'object-contain p-4' : 'object-cover'
              }`}
            />
          </div>
        </div>
      </section>

      <section className="container-page px-4 py-14 sm:px-6 md:py-16">
        <h2 className="font-display text-2xl font-semibold md:text-3xl" style={{ color: '#032d60' }}>
          More Customer Stories
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_22px_rgba(3,45,96,0.08)] ring-1 ring-[#032d60]/8"
            >
              <img
                src={item.image}
                alt={item.imageAlt || item.title}
                className={`aspect-[16/9] w-full ${
                  item.imageFit === 'contain' ? 'bg-white object-contain p-4' : 'object-cover'
                }`}
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold" style={{ color: '#023248' }}>
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#444]">{item.description}</p>
                <Link
                  to={`/customer-stories/${item.id}`}
                  className="mt-4 text-sm font-bold text-[#022ac0] underline underline-offset-4"
                >
                  Read story
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AskPiper />
    </main>
  );
}
