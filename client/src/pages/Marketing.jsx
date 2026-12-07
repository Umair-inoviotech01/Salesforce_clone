import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  marketingAgent,
  marketingCommunity,
  marketingFaq,
  marketingHelp,
  marketingHero,
  marketingLogos,
  marketingNews,
  marketingNextSteps,
  marketingPiper,
  marketingProducts,
  marketingStats,
  marketingStories,
  marketingTrailhead,
} from '../data/marketingPage.js';

function ActionLink({ item, className = '' }) {
  const label = item.cta || item.label || item.title;
  if (item.external) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link to={item.href} className={className}>
      {label}
    </Link>
  );
}

function SafeImage({ src, alt, className }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

export default function Marketing() {
  const [storyId, setStoryId] = useState(marketingStories[0].id);
  const [newsId, setNewsId] = useState(marketingNews[0].id);
  const [openFaq, setOpenFaq] = useState(
    marketingFaq.find((item) => item.defaultOpen)?.id ?? marketingFaq[0].id,
  );
  const story = marketingStories.find((item) => item.id === storyId) ?? marketingStories[0];
  const news = marketingNews.find((item) => item.id === newsId) ?? marketingNews[0];

  return (
    <div className="bg-white">
      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{marketingHero.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-5xl">
              {marketingHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-sf-text/85 md:text-lg">{marketingHero.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={marketingHero.primary.href} target="_blank" rel="noreferrer" variant="primary">
                {marketingHero.primary.label}
              </Button>
              <Button as="a" href={marketingHero.secondary.href} target="_blank" rel="noreferrer" variant="outline">
                {marketingHero.secondary.label}
              </Button>
            </div>
          </div>
          <SafeImage
            src={marketingHero.image.src}
            alt={marketingHero.image.alt}
            className="h-auto w-full rounded-2xl border border-sf-navy/10 bg-white shadow-sm"
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Leading marketing teams of every size and industry drive growth with Marketing Cloud.
        </h2>
        <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          {marketingLogos.map((logo) => (
            <li key={logo.name}>
              <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-10 w-auto" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            How can Marketing Cloud help your business?
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {marketingHelp.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <SafeImage src={item.image.src} alt={item.image.alt} className="h-auto w-full" />
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{marketingAgent.title}</h2>
          <p className="mt-4 text-base leading-7 text-sf-text/85">{marketingAgent.body}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ActionLink item={marketingAgent.primary} className="text-sm font-semibold text-sf-blue-bright hover:underline" />
            <ActionLink item={marketingAgent.secondary} className="text-sm font-semibold text-sf-blue-bright hover:underline" />
          </div>
        </div>
        <SafeImage
          src={marketingAgent.image.src}
          alt={marketingAgent.image.alt}
          className="h-auto w-full rounded-2xl border border-sf-navy/10"
        />
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Here’s what sets Marketing Cloud apart.
          </h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {marketingStats.map((stat) => (
              <div key={stat.id} className="rounded-2xl bg-white/10 p-5">
                <dt className="font-display text-4xl font-semibold text-sf-teal">{stat.value}</dt>
                <dd className="mt-2 text-sm leading-6 text-white/85">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-white/60">Salesforce Customer Success Metrics</p>
          <div className="mt-12 max-w-3xl">
            <h3 className="font-display text-2xl font-semibold">{marketingPiper.title}</h3>
            <p className="mt-3 text-base leading-7 text-white/85">{marketingPiper.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ActionLink item={marketingPiper.primary} className="text-sm font-semibold text-sf-teal hover:underline" />
              <ActionLink item={marketingPiper.secondary} className="text-sm font-semibold text-sf-teal hover:underline" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Discover why Marketing Cloud is the #1 agentic marketing platform.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {marketingProducts.map((item) => (
            <article key={item.id} className="rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-lg font-semibold text-sf-navy">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <Link
                to={
                  {
                    next: '/products/marketing/cloud-next',
                    b2c: '/products/marketing/b2c',
                    b2b: '/products/marketing/b2b',
                    cms: '/products/marketing/cms',
                    smb: '/small-business',
                    cdp: '/products/marketing/data',
                    personalization: '/products/marketing/personalization',
                    analytics: '/products/marketing/analytics',
                    loyalty: '/products/marketing/loyalty',
                    conversations: '/products/marketing/conversational',
                  }[item.id] || `/preview/products/marketing/${item.id}`
                }
                className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
              >
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            See how some of the world's biggest companies succeed with Marketing Cloud.
          </h2>
          <div role="tablist" aria-label="Customer stories" className="mt-8 flex flex-wrap gap-2">
            {marketingStories.map((item) => {
              const selected = item.id === story.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    selected ? 'bg-sf-navy text-white' : 'bg-white text-sf-navy hover:bg-white/70'
                  }`}
                  onClick={() => setStoryId(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <article className="mt-4 rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-display text-2xl font-semibold text-sf-navy">{story.title}</h3>
            <p className="mt-3 max-w-3xl text-base leading-7 text-sf-text/85">{story.body}</p>
            <ActionLink item={story} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
          </article>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Discover what's new in Marketing.</h2>
        <div role="tablist" aria-label="Marketing resources" className="mt-8 flex flex-wrap gap-2">
          {marketingNews.map((group) => {
            const selected = group.id === news.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  selected ? 'bg-sf-navy text-white' : 'bg-sf-wash text-sf-navy hover:bg-sf-wash/70'
                }`}
                onClick={() => setNewsId(group.id)}
              >
                {group.label}
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {news.items.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{marketingCommunity.title}</h2>
            <p className="mt-4 text-base leading-7 text-sf-text/85">{marketingCommunity.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ActionLink
                item={marketingCommunity.primary}
                className="text-sm font-semibold text-sf-blue-bright hover:underline"
              />
              <ActionLink
                item={marketingCommunity.secondary}
                className="text-sm font-semibold text-sf-blue-bright hover:underline"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-sf-navy">{marketingTrailhead.title}</h2>
            <ActionLink
              item={marketingTrailhead}
              className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Ready to take the next step?</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {marketingNextSteps.map((item) => (
            <article key={item.id} className="rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Marketing Cloud FAQs</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10 bg-white">
            {marketingFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `marketing-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy md:text-lg"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(open ? '' : item.id)}
                    >
                      {item.question}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {open && (
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85 md:text-base">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
