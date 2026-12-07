import { CustomerStory } from '../models/CustomerStory.js';
import { Event } from '../models/Event.js';
import { Industry } from '../models/Industry.js';
import { PricingPlan } from '../models/PricingPlan.js';
import { Product } from '../models/Product.js';
import { Resource } from '../models/Resource.js';

export async function globalSearch(req, res, next) {
  try {
    const term = String(req.query.q ?? '').trim();
    if (!term) {
      return res.status(400).json({
        success: false,
        message: 'Search query parameter "q" is required.',
      });
    }

    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    const limit = Math.min(20, Math.max(1, Number(req.query.limit) || 6));

    const [products, industries, customerStories, events, resources, pricing] =
      await Promise.all([
        Product.find({ $or: [{ name: regex }, { tagline: regex }, { description: regex }] })
          .limit(limit)
          .lean(),
        Industry.find({ $or: [{ name: regex }, { summary: regex }] })
          .limit(limit)
          .lean(),
        CustomerStory.find({
          $or: [{ title: regex }, { description: regex }, { products: regex }, { industries: regex }],
        })
          .limit(limit)
          .lean(),
        Event.find({ $or: [{ title: regex }, { description: regex }, { badge: regex }] })
          .limit(limit)
          .lean(),
        Resource.find({ $or: [{ title: regex }, { description: regex }] })
          .limit(limit)
          .lean(),
        PricingPlan.find({ $or: [{ title: regex }, { body: regex }] })
          .limit(limit)
          .lean(),
      ]);

    const total =
      products.length +
      industries.length +
      customerStories.length +
      events.length +
      resources.length +
      pricing.length;

    return res.status(200).json({
      success: true,
      data: {
        query: term,
        total,
        products,
        industries,
        customerStories,
        events,
        resources,
        pricing,
      },
    });
  } catch (error) {
    return next(error);
  }
}
