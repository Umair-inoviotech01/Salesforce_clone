import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  platformAnnouncement,
  platformCapabilities,
  platformChangelog,
  platformCommunity,
  platformCustomerStory,
  platformCustomers,
  platformDeveloperTools,
  platformHero,
  platformPillars,
  platformResources,
} from '../data/platformPage.js';

function SafeImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div aria-hidden="true" className={`${className} bg-sf-wash`} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function ActionLink({ href, children, className }) {
  if (href.startsWith('/')) {
    return <Link to={href} className={className}>{children}</Link>;
  }
  return <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>;
}

function ResourceCard({ item }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <SafeImage src={item.image} alt={item.imageAlt || ''} className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
        {item.body && <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>}
        <ActionLink href={item.href} className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline">
          {item.label}
        </ActionLink>
      </div>
    </article>
  );
}

export default function Platform() {
  const [openPillar, setOpenPillar] = useState(platformPillars[0].id);
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <main>
      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/90">{platformAnnouncement.body}</p>
          <a href={platformAnnouncement.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-sf-teal hover:underline">
            {platformAnnouncement.label}
          </a>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-8 py-12 md:py-16 lg:grid-cols-2 lg:gap-12">
          <div className="relative">
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                aria-expanded={changelogOpen}
                aria-controls="platform-changelog"
                aria-label={changelogOpen ? 'Close changelog' : 'Open changelog'}
                onClick={() => setChangelogOpen((open) => !open)}
                className="inline-flex items-center gap-2 rounded-full border border-sf-navy/20 bg-white px-4 py-2 text-sm font-semibold text-sf-navy hover:border-sf-blue-bright"
              >
                Change Log
                <span aria-hidden="true">{changelogOpen ? '−' : '+'}</span>
              </button>
            </div>
            <div
              id="platform-changelog"
              aria-label="Recent Salesforce platform updates"
              hidden={!changelogOpen}
              className="absolute right-0 top-12 z-20 max-h-[70vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-sf-navy/10 bg-white p-4 shadow-xl"
            >
              <div className="space-y-3">
                {platformChangelog.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex gap-4 rounded-xl p-3 text-sf-navy transition hover:bg-sf-wash"
                  >
                    {item.image && (
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-20 w-28 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <span className="flex min-w-0 flex-col">
                      <span className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.category}</span>
                      <span className="mt-1 font-display text-sm font-semibold">{item.title}</span>
                      <span className="mt-1 text-xs text-sf-text/70">{item.date}</span>
                    </span>
                  </a>
                ))}
              </div>
              <a
                href="https://developer.salesforce.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex px-3 text-sm font-semibold text-sf-blue-bright hover:underline"
              >
                See all releases
              </a>
            </div>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-sf-navy md:text-5xl">
              {platformHero.title}
            </h1>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="mt-6 inline-flex rounded-full bg-sf-blue-bright px-6 py-3 font-semibold text-white hover:bg-sf-blue-deep"
            >
              Watch now
            </button>
          </div>
          <SafeImage src={platformHero.image} alt={platformHero.imageAlt} className="h-auto w-full rounded-2xl" />
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Meet the Salesforce Platform</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {platformPillars.map((item) => {
              const expanded = item.id === openPillar;
              return (
                <article key={item.id} className="overflow-hidden rounded-2xl border border-sf-navy/10 bg-white">
                  <h3>
                    <button
                      type="button"
                      id={`platform-tab-${item.id}`}
                      aria-expanded={expanded}
                      aria-controls={`platform-panel-${item.id}`}
                      onClick={() => setOpenPillar(expanded ? '' : item.id)}
                      className={`w-full px-5 py-4 text-left font-display text-xl font-semibold ${
                        expanded ? 'bg-sf-navy text-white' : 'text-sf-navy'
                      }`}
                    >
                      {item.title}
                    </button>
                  </h3>
                  {expanded && (
                    <div id={`platform-panel-${item.id}`} role="region" aria-labelledby={`platform-tab-${item.id}`} className="p-5">
                      <SafeImage src={item.image} alt={item.alt} className="h-36 w-full rounded-xl object-cover" />
                      <p className="mt-4 text-sm leading-6 text-sf-text/85">{item.body}</p>
                      <ActionLink href={item.href} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline">
                        Learn more
                      </ActionLink>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-10 md:py-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platformCapabilities.map((item) => (
              <ActionLink
                key={item.id}
                href={item.href}
                className="group flex min-h-56 flex-col justify-end rounded-2xl border border-sf-navy/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <h2 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-sf-text/80">{item.body}</p>
              </ActionLink>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="text-center font-display text-3xl font-semibold md:text-4xl">See why CIOs trust Salesforce.</h2>
          <ActionLink
            href={platformCustomerStory.href}
            className="mx-auto mt-8 inline-flex rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Read the Indeed customer story
          </ActionLink>
          <h2 className="mt-12 text-center font-display text-2xl font-semibold md:text-3xl">The world’s most innovative companies use Salesforce.</h2>
          <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-4 lg:grid-cols-7">
            {platformCustomers.map((item) => (
              <div key={item.id} className="flex h-16 items-center justify-center rounded-xl bg-white px-3">
                <SafeImage src={item.image} alt={`${item.name} logo`} className="max-h-12 w-auto max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="flex h-full flex-col justify-center rounded-2xl bg-sf-wash p-6 md:p-8">
            <blockquote className="font-display text-xl font-semibold leading-relaxed text-sf-navy md:text-2xl">
              “{platformCustomerStory.quote}”
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-sf-navy">{platformCustomerStory.name}</p>
            <p className="text-sm text-sf-text/70">{platformCustomerStory.role}</p>
            <ActionLink href={platformCustomerStory.href} className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline">
              Learn more
            </ActionLink>
          </article>
          {platformResources.map((item) => <ResourceCard key={item.id} item={item} />)}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Give your developers what they need to supercharge productivity.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {platformDeveloperTools.map((item) => <ResourceCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Get a head start on building your agentic enterprise.
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {platformCommunity.map((item) => <ResourceCard key={item.id} item={item} />)}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">Start your free trial.</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-white/85">
              Get started with Salesforce Development in a secure, non-production environment. Experience the full power of the Salesforce Platform to build apps, connect data, and create AI agents—all on one trusted, open foundation.
            </p>
          </div>
          <ActionLink href="https://www.salesforce.com/products/free-trial/developer/" className="inline-flex shrink-0 rounded-full bg-white px-6 py-3 font-semibold text-sf-navy hover:bg-sf-wash">
            Start your free trial
          </ActionLink>
        </div>
      </section>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-sf-navy/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="platform-video-title"
          onKeyDown={(event) => {
            if (event.key === 'Escape') setVideoOpen(false);
          }}
        >
          <div className="relative w-full max-w-5xl rounded-2xl bg-black p-3">
            <h2 id="platform-video-title" className="sr-only">Salesforce Platform video</h2>
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="mb-3 ml-auto block rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
              autoFocus
            >
              Close video
            </button>
            <iframe
              title="Agentforce Keynote"
              src="https://play.vidyard.com/qkRRRYMX162gGfqHqp7fnk?disable_popouts=1&type=inline&v=4.3.19"
              className="aspect-video w-full"
              allow="autoplay"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </main>
  );
}
