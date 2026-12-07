import { Faq } from '../models/Faq.js';

export async function listFaqs(req, res, next) {
  try {
    const { page, q } = req.query;
    const filter = {};
    if (page) filter.page = String(page).trim().toLowerCase();
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ question: regex }, { answer: regex }];
    }

    const items = await Faq.find(filter).sort({ page: 1, order: 1 }).lean();
    return res.status(200).json({
      success: true,
      data: { items, total: items.length },
    });
  } catch (error) {
    return next(error);
  }
}

export async function createFaq(req, res, next) {
  try {
    const faq = await Faq.create(req.body);
    return res.status(201).json({ success: true, message: 'FAQ created.', data: faq });
  } catch (error) {
    return next(error);
  }
}

export async function updateFaq(req, res, next) {
  try {
    const faq = await Faq.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found.' });
    }
    return res.status(200).json({ success: true, message: 'FAQ updated.', data: faq });
  } catch (error) {
    return next(error);
  }
}

export async function deleteFaq(req, res, next) {
  try {
    const faq = await Faq.findByIdAndDelete(req.params.id).lean();
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'FAQ deleted.',
      data: { id: faq._id },
    });
  } catch (error) {
    return next(error);
  }
}
