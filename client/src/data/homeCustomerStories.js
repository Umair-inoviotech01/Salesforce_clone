/**
 * Homepage Customer Stories carousel (Phase 4F).
 * Verified from salesforce.com after Values, before G2 Leader section.
 * Poster images: public Vidyard thumbnails used on the live homepage.
 * Logos: public Salesforce Contentful CDN assets.
 * Educational clone — not affiliated with Salesforce, Inc.
 *
 * Live cards open a Vidyard video modal. This clone routes to preview pages.
 * Temporary links: /preview/customers/{slug}
 */

import { asset } from '../lib/asset.js';

export const customerStories = [
  {
    id: 'pandora',
    title: 'Pandora makes every online shopper feel like a gem with Agentforce',
    ctaLabel: 'See how',
    href: '/customer-stories/pandora',
    video: '/assets/stories/pandora.mp4',
    poster: { src: '/assets/stories/pandora-poster.jpg', alt: 'Pandora customer story' },
    logo: { src: '/assets/stories/pandora-logo.webp', alt: 'Pandora logo' },
  },
  {
    id: 'anthropic',
    title: 'How Anthropic hit a 79% resolution rate with Fin',
    ctaLabel: 'See how',
    href: '/customer-stories/anthropic',
    video: null,
    poster: { src: '/assets/stories/anthropic-poster.jpg', alt: 'Anthropic customer story' },
    logo: { src: '/assets/stories/anthropic-logo.png', alt: 'Anthropic logo' },
  },
  {
    id: 'williams-sonoma',
    title: 'Williams-Sonoma nurtures lifelong relationships with data',
    ctaLabel: 'See how',
    href: '/customer-stories/williams-sonoma',
    video: '/assets/stories/williams-sonoma.mp4',
    poster: { src: '/assets/stories/williams-sonoma-poster.jpg', alt: 'Williams-Sonoma customer story' },
    logo: { src: '/assets/stories/williams-sonoma-logo.webp', alt: 'Williams-Sonoma logo' },
  },
  {
    id: 'pacers',
    title: 'Pacers Sports & Entertainment reaches new fan heights with Agentforce',
    ctaLabel: 'See how',
    href: '/customer-stories/pacers',
    video: '/assets/stories/pacers.mp4',
    poster: { src: '/assets/stories/pacers-poster.jpg', alt: 'Pacers customer story' },
    logo: { src: '/assets/stories/pacers-logo.webp', alt: 'Pacers logo' },
  },
  {
    id: 'good360',
    title: 'Good360 routes disaster recovery donations 3x faster with Agentforce',
    ctaLabel: 'See how',
    href: '/customer-stories/good360',
    video: '/assets/stories/good360.mp4',
    poster: { src: '/assets/stories/good360-poster.jpg', alt: 'Good360 customer story' },
    logo: { src: '/assets/stories/good360-logo.webp', alt: 'Good360 logo' },
  },
  {
    id: 'siemens',
    title: 'Siemens transforms sales through data, AI, and trusted partnerships',
    ctaLabel: 'See how',
    href: '/customer-stories/siemens',
    video: '/assets/stories/siemens.mp4',
    poster: { src: '/assets/stories/siemens-poster.jpg', alt: 'Siemens customer story' },
    logo: { src: '/assets/stories/siemens-logo.webp', alt: 'Siemens logo' },
  },
  {
    id: 'sharkninja',
    title: 'SharkNinja builds loyalty through stellar shopping experiences',
    ctaLabel: 'See how',
    href: '/customer-stories/sharkninja',
    video: '/assets/stories/sharkninja.mp4',
    poster: { src: '/assets/stories/sharkninja-poster.jpg', alt: 'SharkNinja customer story' },
    logo: { src: '/assets/stories/sharkninja-logo.webp', alt: 'SharkNinja logo' },
  },
  {
    id: 'pearson',
    title: 'Pearson personalizes learning journeys with the Salesforce Platform',
    ctaLabel: 'See how',
    href: '/customer-stories/pearson',
    video: '/assets/stories/pearson.mp4',
    poster: { src: '/assets/stories/pearson-poster.jpg', alt: 'Pearson customer story' },
    logo: { src: '/assets/stories/pearson-logo.webp', alt: 'Pearson logo' },
  },
].map((story) => ({
  ...story,
  video: story.video ? asset(story.video) : story.video,
  poster: { ...story.poster, src: asset(story.poster.src) },
  logo: { ...story.logo, src: asset(story.logo.src) },
}));
