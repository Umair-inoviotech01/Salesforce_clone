import { PageContent } from '../models/PageContent.js';

export async function listPageContents(req, res, next) {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category) filter.category = String(category).trim().toLowerCase();
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { body: regex }, { eyebrow: regex }];
    }

    const items = await PageContent.find(filter)
      .sort({ category: 1, slug: 1 })
      .lean();
    return res.status(200).json({
      success: true,
      data: { items, total: items.length },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getPageContent(req, res, next) {
  try {
    const category = String(req.params.category || '').trim().toLowerCase();
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const page = await PageContent.findOne({ category, slug }).lean();
    if (!page) {
      return res.status(404).json({
        success: false,
        message: `Page not found: /${category}/${slug}`,
      });
    }
    return res.status(200).json({ success: true, data: page });
  } catch (error) {
    return next(error);
  }
}

export async function upsertPageContent(req, res, next) {
  try {
    const { category, slug } = req.body || {};
    if (!category || !slug) {
      return res.status(400).json({
        success: false,
        message: 'Both category and slug are required.',
      });
    }
    const page = await PageContent.findOneAndUpdate(
      { category: String(category).toLowerCase(), slug: String(slug).toLowerCase() },
      req.body,
      { upsert: true, new: true, runValidators: true },
    ).lean();
    return res.status(201).json({
      success: true,
      message: 'Page content saved.',
      data: page,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deletePageContent(req, res, next) {
  try {
    const page = await PageContent.findByIdAndDelete(req.params.id).lean();
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page content not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Page content deleted.',
      data: { id: page._id },
    });
  } catch (error) {
    return next(error);
  }
}
