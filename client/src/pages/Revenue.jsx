import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  revenueBanner,
  revenueCommunity,
  revenueEngine,
  revenueFaqTopics,
  revenueGroups,
  revenueHero,
  revenueLearning,
  revenueNextSteps,
  revenuePartners,
  revenuePricing,
  revenueRelated,
  revenueResources,
  revenueStories,
} from '../data/revenuePage.js';

function ActionLink({ item, className = '' }) {
  const label = item.label || item.title;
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

function FeatureBand({ group, selectedId, onSelect }) {
  const selected = group.items.find((item) => item.id === selectedId) ?? group.items[0];
  return (
    <section className="border-t border-sf-navy/10">
      <div className="container-page grid items-start gap-8 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{group.title}</h2>
          {group.links && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              {group.links.map((link) => (
                <Button key={link.href} as="a" href={link.href} target="_blank" rel="noreferrer" variant="outline" size="sm">
                  {link.label}
                </Button>
              ))}
            </div>
          )}
          <div className="mt-6 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {group.items.map((item) => {
              const open = item.id === selected.id;
              const panelId = `revenue-${group.id}-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => onSelect(group.id, item.id)}
                    >
                      {item.name}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {open && (
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85">
                      {item.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <SafeImage
          src={selected.image.src}
          alt={selected.image.alt}
          className="h-auto w-full rounded-2xl border border-sf-navy/10 bg-white"
        />
      </div>
    </section>
  );
}

export default function Revenue() {
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(revenueGroups.map((group) => [group.id, group.items[0].id])),
  );
  const [storyIndex, setStoryIndex] = useState(0);
  const [faqTopic, setFaqTopic] = useState(revenueFaqTopics[0].id);
  const [openFaq, setOpenFaq] = useState(revenueFaqTopics[0].items[0].id);
  const story = revenueStories[storyIndex];
  const topic = revenueFaqTopics.find((item) => item.id === faqTopic) ?? revenueFaqTopics[0];

  function showStory(next) {
    const count = revenueStories.length;
    setStoryIndex((current) => (current + next + count) % count);
  }

  function chooseTopic(id) {
    const next = revenueFaqTopics.find((item) => item.id === id);
    setFaqTopic(id);
    setOpenFaq(next?.items[0].id ?? '');
  }

  return (
    <div className="bg-white">
      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 md:text-base">{revenueBanner.text}</p>
          <a href={revenueBanner.href} className="text-sm font-semibold text-sf-teal underline" target="_blank" rel="noreferrer">
            {revenueBanner.label}
          </a>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page max-w-4xl py-16 md:py-24">
          <div className="flex items-center gap-3">
            <SafeImage src={revenueHero.icon.src} alt={revenueHero.icon.alt} className="h-10 w-10" />
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{revenueHero.eyebrow}</p>
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-6xl">
            {revenueHero.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-sf-text/85 md:text-lg">{revenueHero.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href={revenueHero.primary.href} target="_blank" rel="noreferrer" variant="primary">
              {revenueHero.primary.label}
            </Button>
            <Button as="a" href={revenueHero.secondary.href} target="_blank" rel="noreferrer" variant="outline">
              {revenueHero.secondary.label}
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page max-w-4xl py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{revenueEngine.title}</h2>
        <p className="mt-4 text-base leading-7 text-sf-text/85">{revenueEngine.body}</p>
      </section>

      {revenueGroups.map((group) => (
        <FeatureBand
          key={group.id}
          group={group}
          selectedId={selected[group.id]}
          onSelect={(groupId, itemId) => setSelected((current) => ({ ...current, [groupId]: itemId }))}
        />
      ))}

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Extend the power of Revenue Cloud solutions with these related products.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {revenueRelated.map((item) => (
              <article key={item.id} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-sf-navy">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
          <Link to="/products" className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline">
            View all products
          </Link>
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col gap-4 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <h2 className="font-display text-3xl font-semibold">{revenuePricing.title}</h2>
            <p className="mt-2 text-white/85">{revenuePricing.body}</p>
          </div>
          <Button as="a" href={revenuePricing.href} target="_blank" rel="noreferrer" variant="light">
            {revenuePricing.label}
          </Button>
        </div>
      </section>

      <section className="container-page py-14 md:py-20" aria-roledescription="carousel" aria-label="Customer stories">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          See the impact of Revenue Cloud through the eyes of our customers.
        </h2>
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Customer stories">
          {revenueStories.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === storyIndex}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                index === storyIndex ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 text-sf-navy'
              }`}
              onClick={() => setStoryIndex(index)}
            >
              {item.company}
            </button>
          ))}
        </div>
        <article className="mt-6 grid items-center gap-8 rounded-2xl border border-sf-navy/10 p-6 md:grid-cols-[auto_1fr]">
          <SafeImage src={story.image.src} alt={story.image.alt} className="h-auto w-40 max-w-full rounded-xl" />
          <div>
            <blockquote>
              <p className="font-display text-xl font-semibold text-sf-navy md:text-2xl">“{story.quote}”</p>
            </blockquote>
            <p className="mt-4 font-semibold text-sf-navy">{story.name}</p>
            <p className="text-sm text-sf-text/75">{story.role}</p>
            <ActionLink item={story} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
          </div>
        </article>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy"
            onClick={() => showStory(-1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy"
            onClick={() => showStory(1)}
          >
            Next
          </button>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{revenuePartners.title}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/85">{revenuePartners.body}</p>
          <a
            href={revenuePartners.href}
            className="mt-3 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            {revenuePartners.label}
          </a>
          <ul className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {revenuePartners.logos.map((logo) => (
              <li key={logo.name} className="flex justify-center rounded-xl bg-white p-4">
                <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-10 w-auto max-w-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy">{revenueCommunity.title}</h2>
          <p className="mt-3 text-base leading-7 text-sf-text/85">{revenueCommunity.body}</p>
          <ActionLink item={revenueCommunity} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy">
            Learn how to use Revenue Lifecycle Management tools with free, guided learning on Trailhead.
          </h2>
          <ul className="mt-4 space-y-3">
            {revenueLearning.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="font-semibold text-sf-blue-bright hover:underline" target="_blank" rel="noreferrer">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Hit the ground running with revenue optimization tips, tricks, and best practices.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {revenueResources.map((item) => (
              <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
                <h3 className="mt-2 flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
          <a
            href="https://www.salesforce.com/blog/sales/"
            className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            See all resources
          </a>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Take the next step with us.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {revenueNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="FAQ topics">
            {revenueFaqTopics.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === faqTopic}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  item.id === faqTopic ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 text-sf-navy'
                }`}
                onClick={() => chooseTopic(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-6 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {topic.items.map((item) => {
              const open = openFaq === item.id;
              const panelId = `revenue-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy"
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
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85">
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
