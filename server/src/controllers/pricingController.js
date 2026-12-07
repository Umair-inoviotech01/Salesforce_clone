import mongoose from 'mongoose';
import { PricingPlan } from '../models/PricingPlan.js';

export async function listPricingPlans(req, res, next) {
  try {
    const { group, q } = req.query;
    const filter = {};
    if (group) filter.group = String(group).trim().toLowerCase();
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { body: regex }];
    }

    const items = await PricingPlan.find(filter).sort({ group: 1, order: 1, title: 1 }).lean();
    const rolePricing = items.filter((item) => item.group === 'role');
    const industryPricing = items.filter((item) => item.group === 'industry');

    return res.status(200).json({
      success: true,
      data: {
        items,
        rolePricing,
        industryPricing,
        total: items.length,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getPricingPlan(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };
    const plan = await PricingPlan.findOne(query).lean();
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Pricing plan not found.' });
    }
    return res.status(200).json({ success: true, data: plan });
  } catch (error) {
    return next(error);
  }
}

export async function createPricingPlan(req, res, next) {
  try {
    const plan = await PricingPlan.create(req.body);
    return res.status(201).json({ success: true, message: 'Pricing plan created.', data: plan });
  } catch (error) {
    return next(error);
  }
}

export async function updatePricingPlan(req, res, next) {
  try {
    const plan = await PricingPlan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Pricing plan not found.' });
    }
    return res.status(200).json({ success: true, message: 'Pricing plan updated.', data: plan });
  } catch (error) {
    return next(error);
  }
}

export async function deletePricingPlan(req, res, next) {
  try {
    const plan = await PricingPlan.findByIdAndDelete(req.params.id).lean();
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Pricing plan not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Pricing plan deleted.',
      data: { id: plan._id },
    });
  } catch (error) {
    return next(error);
  }
}
