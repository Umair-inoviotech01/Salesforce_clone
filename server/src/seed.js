import fs from 'node:fs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { connectDB, disconnectDB } from './config/db.js';
import { CustomerStory } from './models/CustomerStory.js';
import { Event } from './models/Event.js';
import { Faq } from './models/Faq.js';
import { FormCampaign } from './models/FormCampaign.js';
import { Industry } from './models/Industry.js';
import { Lead } from './models/Lead.js';
import { PageContent } from './models/PageContent.js';
import { PricingPlan } from './models/PricingPlan.js';
import { Product } from './models/Product.js';
import { Resource } from './models/Resource.js';
import { User } from './models/User.js';

import {
  agentforceSuccessSection,
  customerStoryCards,
  data360SuccessSection,
} from '../../client/src/data/customerStoriesPage.js';
import { featuredEvents } from '../../client/src/data/eventsPage.js';
import { industriesOverviewGrid } from '../../client/src/data/industriesPage.js';
import { resourcesSections } from '../../client/src/data/learningResourcesPage.js';
import { industryPricing, pricingFaq, rolePricing } from '../../client/src/data/pricingPage.js';
import { catalogSection, productsFaq } from '../../client/src/data/productsPage.js';
import { supportFaq } from '../../client/src/data/supportServicesPage.js';
import { companyTopics } from '../../client/src/data/companyTopics.js';
import { customerTopics } from '../../client/src/data/customerTopics.js';
import { eventTopics } from '../../client/src/data/eventTopics.js';
import { learningTopics } from '../../client/src/data/learningTopics.js';
import { supportTopics } from '../../client/src/data/supportTopics.js';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 90);
}

function titleFromUrl(url) {
  const parts = url
    .replace(/^https?:\/\/[^/]+\/form\//i, '')
    .replace(/\/+$/, '')
    .split('/')
    .filter(Boolean);
  const last = parts[parts.length - 1] || 'salesforce-form';
  return last
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function parseFormsCsv() {
  const csvPath = fileURLToPath(new URL('../../forms.csv', import.meta.url));
  if (!fs.existsSync(csvPath)) return [];
  const raw = fs.readFileSync(csvPath, 'utf8');
  const lines = raw.split(/\r?\n/).slice(1).filter((l) => l.trim());
  const seen = new Set();
  const docs = [];

  for (const line of lines) {
    const cols = [...line.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
    if (cols.length < 4) continue;
    const [url, group, status, template] = cols;
    const pathPart = url.replace(/^https?:\/\/[^/]+\/form\//i, '').replace(/\/+$/, '');
    const slug = slugify(pathPart || url);
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);

    docs.push({
      slug,
      url,
      group: group || '/form',
      title: titleFromUrl(url),
      template: template || 'form',
      status: status === 'archived' ? 'archived' : 'active',
    });
  }
  return docs;
}

async function upsertBulk(Model, docs) {
  if (!docs.length) return;
  await Model.bulkWrite(
    docs.map((doc) => ({
      updateOne: {
        filter: { slug: doc.slug },
        update: { $set: doc },
        upsert: true,
      },
    })),
    { ordered: false },
  );
}

async function seed() {
  await connectDB();
  console.log('Connected to MongoDB. Seeding all Salesforce clone collections...');

  // 1. Demo Admin User
  const demoEmail = 'trailblazer@example.com';
  let demoUser = await User.findOne({ email: demoEmail });
  if (!demoUser) {
    demoUser = new User({
      email: demoEmail,
      username: demoEmail,
      firstName: 'Trailblazer',
      lastName: 'Demo',
      company: 'Salesforce Clone Demo',
      role: 'admin',
      authMethod: 'Salesforce',
      provider: 'Password',
      locale: 'en-in',
    });
    await demoUser.setPassword('Salesforce123!');
    await demoUser.save();
  }

  // 2. Customer Stories (32 stories)
  const storyDocs = [
    ...customerStoryCards.map((card, index) => ({
      slug: card.id || slugify(card.title),
      section: 'directory',
      badge: 'Customer Story',
      title: card.title,
      description: card.description,
      image: card.image,
      imageAlt: card.imageAlt || card.title,
      imageFit: card.imageFit === 'contain' ? 'contain' : 'cover',
      ctaLabel: 'Read story',
      href: card.href,
      products: card.products || [],
      industries: card.industries || [],
      businessSizes: card.businessSizes || [],
      topics: card.topics || [],
      order: index + 1,
    })),
    ...agentforceSuccessSection.cards.map((card, index) => ({
      slug: `agentforce-${card.id || slugify(card.title)}`,
      section: 'agentforce',
      badge: card.badge || 'Customer Story',
      title: card.title,
      description: card.description,
      image: card.image,
      imageAlt: card.imageAlt || card.title,
      imageFit: 'cover',
      ctaLabel: card.ctaLabel || 'Read story',
      href: card.href,
      products: ['Agentforce'],
      industries: [],
      businessSizes: [],
      topics: ['AI'],
      order: index + 1,
    })),
    ...data360SuccessSection.cards.map((card, index) => ({
      slug: `data360-${card.id || slugify(card.title)}`,
      section: 'data360',
      badge: card.badge || 'Customer Story',
      title: card.title,
      description: card.description,
      image: card.image,
      imageAlt: card.imageAlt || card.title,
      imageFit: 'cover',
      ctaLabel: card.ctaLabel || 'Read story',
      href: card.href,
      products: ['Data 360'],
      industries: [],
      businessSizes: [],
      topics: ['Data'],
      order: index + 1,
    })),
  ];
  await upsertBulk(CustomerStory, storyDocs);

  // 3. Events (17 events)
  const eventDocs = featuredEvents.map((ev, i) => ({
    slug: ev.id || slugify(ev.title),
    badge: ev.badge,
    title: ev.title,
    dateLocation: ev.dateLocation || '',
    description: ev.description || '',
    ctaLabel: ev.linkLabel || ev.ctaLabel || 'Learn more',
    linkLabel: ev.linkLabel || ev.ctaLabel || 'Learn more',
    href: ev.href,
    image: ev.image,
    external: Boolean(ev.external),
    featured: true,
    order: i + 1,
  }));
  await upsertBulk(Event, eventDocs);

  // 4. Products (17 portfolio items)
  const productDocs = catalogSection.products.map((item, i) => ({
    slug: slugify(item.name),
    name: item.name,
    category: 'Salesforce Portfolio',
    tagline: `Explore ${item.name} on the #1 AI CRM.`,
    description: `${item.name} connects your teams, trusted data, and Agentforce AI agents in one unified Salesforce platform.`,
    icon: item.icon || '',
    href: item.href,
    featured: true,
    order: i + 1,
  }));
  await upsertBulk(Product, productDocs);

  // 5. Pricing Plans (role + industry pricing cards)
  const pricingDocs = [
    ...rolePricing.map((item, i) => ({
      slug: `role-${item.id || slugify(item.title)}`,
      group: 'role',
      title: item.title,
      body: item.body,
      pricingHref: item.pricingHref || '',
      pricingLabel: item.pricingLabel || '',
      overviewHref: item.overviewHref || '',
      contactSales: Boolean(item.contactSales),
      order: i + 1,
    })),
    ...industryPricing.map((item, i) => ({
      slug: `industry-${item.id || slugify(item.title)}`,
      group: 'industry',
      title: item.title,
      body: item.body,
      pricingHref: item.pricingHref || '',
      pricingLabel: item.pricingLabel || '',
      overviewHref: item.overviewHref || '',
      contactSales: Boolean(item.contactSales),
      order: i + 1,
    })),
  ];
  await upsertBulk(PricingPlan, pricingDocs);

  // 6. Learning Resources (25 live photo cards across 5 sections)
  const resourceDocs = [];
  resourcesSections.forEach((sec, secIdx) => {
    sec.cards.forEach((card, cardIdx) => {
      resourceDocs.push({
        slug: `${sec.id}-${card.id || slugify(card.title)}`,
        sectionId: sec.id,
        sectionHeading: sec.heading,
        sectionColumns: sec.columns || 3,
        sectionOrder: secIdx + 1,
        title: card.title,
        description: card.description,
        ctaLabel: card.ctaLabel || 'Learn more',
        href: card.href,
        image: card.image,
        imageAlt: card.imageAlt || card.title,
        order: cardIdx + 1,
      });
    });
  });
  await upsertBulk(Resource, resourceDocs);

  // 7. Industries (16 live industries)
  const industryDocs = industriesOverviewGrid.map((ind, i) => ({
    slug: slugify(ind.label || ind.name),
    name: ind.label || ind.name,
    icon: ind.icon || '',
    href: ind.href,
    summary: `Salesforce solutions tailored for ${ind.label || ind.name}.`,
    order: i + 1,
  }));
  await upsertBulk(Industry, industryDocs);

  // 8. FAQs (Products, Pricing, Support)
  const faqDocs = [
    ...productsFaq.map((item, i) => ({
      slug: `products-${item.id || i + 1}`,
      page: 'products',
      question: item.question,
      answer: '',
      paragraphs: item.paragraphs || [],
      defaultOpen: Boolean(item.defaultOpen),
      order: i + 1,
    })),
    ...pricingFaq.map((item, i) => ({
      slug: `pricing-${item.id || i + 1}`,
      page: 'pricing',
      question: item.question,
      answer: item.answer || '',
      paragraphs: [],
      defaultOpen: i === 0,
      order: i + 1,
    })),
    ...supportFaq.map((item, i) => ({
      slug: `support-${item.id || i + 1}`,
      page: 'support',
      question: item.question,
      answer: item.answer || '',
      paragraphs: item.paragraphs || [],
      defaultOpen: Boolean(item.defaultOpen),
      order: i + 1,
    })),
  ];
  await upsertBulk(Faq, faqDocs);

  // 9. Form Campaigns from forms.csv (258 gated forms)
  const formDocs = parseFormsCsv();
  await upsertBulk(FormCampaign, formDocs);

  // 10. Topic Subpage Content (Company, Events, Learning, Support, Customers)
  const topicSets = [
    ['company', companyTopics],
    ['events', eventTopics],
    ['learning', learningTopics],
    ['support', supportTopics],
    ['customers', customerTopics],
  ];
  const pageOps = [];
  for (const [category, dict] of topicSets) {
    for (const [slug, entry] of Object.entries(dict)) {
      pageOps.push({
        updateOne: {
          filter: { category, slug },
          update: {
            $set: {
              category,
              slug,
              eyebrow: entry.eyebrow || category,
              title: entry.title || slug,
              body:
                entry.body ||
                `Explore official Salesforce ${entry.eyebrow || category} guidance, documentation, and solutions.`,
              background: entry.background || '',
              image: entry.image || '',
              video: entry.video || '',
              primary: entry.primary || { label: 'Learn more', href: '/contact' },
              blocks: (entry.blocks || []).filter((b) => b && b.title),
            },
          },
          upsert: true,
        },
      });
    }
  }
  if (pageOps.length) {
    await PageContent.bulkWrite(pageOps, { ordered: false });
  }

  // 11. Sample Lead (if empty)
  const existingLeads = await Lead.countDocuments();
  if (existingLeads === 0) {
    await Lead.create({
      source: 'contact',
      firstName: 'Aarav',
      lastName: 'Sharma',
      jobTitle: 'VP of Sales Operations',
      company: 'Acme Cloud Technologies',
      companySize: '201-500 employees',
      productInterest: 'Agentforce',
      country: 'India',
      stateProvince: 'Karnataka',
      email: 'aarav.sharma@example.com',
      phoneCode: 'IN (+91)',
      phone: '9876543210',
      comments: 'Interested in Agentforce + Sales Cloud demo for our enterprise team.',
      status: 'new',
    });
  }

  console.log(
    `Seed complete: ${storyDocs.length} customer stories, ${eventDocs.length} events, ${productDocs.length} products, ${pricingDocs.length} pricing items, ${resourceDocs.length} resources, ${industryDocs.length} industries, ${faqDocs.length} FAQs, ${formDocs.length} form campaigns, ${pageOps.length} topic subpages, demo user (${demoEmail} / Salesforce123!).`,
  );
  await disconnectDB();
}

seed().catch(async (error) => {
  console.error('Seed failed:', error.message);
  await disconnectDB();
  process.exitCode = 1;
});
