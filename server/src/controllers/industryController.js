import mongoose from 'mongoose';
import { Industry } from '../models/Industry.js';

export async function listIndustries(req, res, next) {
  try {
    const { q } = req.query;
    const filter = {};
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ name: regex }, { summary: regex }];
    }

    const items = await Industry.find(filter).sort({ order: 1, name: 1 }).lean();
    return res.status(200).json({
      success: true,
      data: { items, total: items.length },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getIndustry(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };
    const industry = await Industry.findOne(query).lean();
    if (!industry) {
      return res.status(404).json({ success: false, message: 'Industry not found.' });
    }
    return res.status(200).json({ success: true, data: industry });
  } catch (error) {
    return next(error);
  }
}

export async function createIndustry(req, res, next) {
  try {
    const industry = await Industry.create(req.body);
    return res.status(201).json({ success: true, message: 'Industry created.', data: industry });
  } catch (error) {
    return next(error);
  }
}

export async function updateIndustry(req, res, next) {
  try {
    const industry = await Industry.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!industry) {
      return res.status(404).json({ success: false, message: 'Industry not found.' });
    }
    return res.status(200).json({ success: true, message: 'Industry updated.', data: industry });
  } catch (error) {
    return next(error);
  }
}

export async function deleteIndustry(req, res, next) {
  try {
    const industry = await Industry.findByIdAndDelete(req.params.id).lean();
    if (!industry) {
      return res.status(404).json({ success: false, message: 'Industry not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Industry deleted.',
      data: { id: industry._id },
    });
  } catch (error) {
    return next(error);
  }
}
