import mongoose from 'mongoose';
import { Resource } from '../models/Resource.js';

export async function listResources(req, res, next) {
  try {
    const { sectionId, q } = req.query;
    const filter = {};
    if (sectionId) filter.sectionId = String(sectionId).trim();
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { description: regex }, { sectionHeading: regex }];
    }

    const items = await Resource.find(filter)
      .sort({ sectionOrder: 1, order: 1, createdAt: 1 })
      .lean();

    const sectionMap = new Map();
    for (const item of items) {
      if (!sectionMap.has(item.sectionId)) {
        sectionMap.set(item.sectionId, {
          id: item.sectionId,
          heading: item.sectionHeading,
          columns: item.sectionColumns || 3,
          cards: [],
        });
      }
      sectionMap.get(item.sectionId).cards.push({
        id: item.slug || String(item._id),
        title: item.title,
        description: item.description,
        ctaLabel: item.ctaLabel,
        href: item.href,
        image: item.image,
        imageAlt: item.imageAlt,
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        items,
        sections: [...sectionMap.values()],
        total: items.length,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getResource(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };
    const resource = await Resource.findOne(query).lean();
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }
    return res.status(200).json({ success: true, data: resource });
  } catch (error) {
    return next(error);
  }
}

export async function createResource(req, res, next) {
  try {
    const resource = await Resource.create(req.body);
    return res.status(201).json({ success: true, message: 'Resource created.', data: resource });
  } catch (error) {
    return next(error);
  }
}

export async function updateResource(req, res, next) {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }
    return res.status(200).json({ success: true, message: 'Resource updated.', data: resource });
  } catch (error) {
    return next(error);
  }
}

export async function deleteResource(req, res, next) {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id).lean();
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Resource deleted.',
      data: { id: resource._id },
    });
  } catch (error) {
    return next(error);
  }
}
