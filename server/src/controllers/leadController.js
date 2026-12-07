import { Lead } from '../models/Lead.js';
import { validateLeadPayload } from '../middleware/validate.js';

export async function createLead(req, res, next) {
  try {
    const payload = req.body || {};
    const { valid, errors } = validateLeadPayload(payload);

    if (!valid) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors,
      });
    }

    const lead = await Lead.create({
      source: payload.source || 'contact',
      firstName: String(payload.firstName ?? '').trim(),
      lastName: String(payload.lastName ?? '').trim(),
      jobTitle: String(payload.jobTitle ?? '').trim(),
      company: String(payload.company ?? '').trim(),
      companySize: String(payload.companySize ?? '').trim(),
      productInterest: String(payload.productInterest ?? '').trim(),
      country: String(payload.country ?? 'India').trim(),
      stateProvince: String(payload.stateProvince ?? '').trim(),
      email: String(payload.email ?? '').trim().toLowerCase(),
      phoneCode: String(payload.phoneCode ?? '').trim(),
      phone: String(payload.phone ?? '').trim(),
      comments: String(payload.comments ?? '').trim(),
      agreedToTerms: Boolean(payload.agreedToTerms),
    });

    return res.status(201).json({
      success: true,
      message: 'Your submission has been received.',
      data: lead,
    });
  } catch (error) {
    return next(error);
  }
}

export async function listLeads(req, res, next) {
  try {
    const { source, status, q, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (source) filter.source = String(source);
    if (status) filter.status = String(status);
    if (q) {
      const regex = new RegExp(String(q).trim(), 'i');
      filter.$or = [
        { firstName: regex },
        { lastName: regex },
        { email: regex },
        { company: regex },
        { productInterest: regex },
      ];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 20));

    const [items, total] = await Promise.all([
      Lead.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Lead.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        items,
        total,
        page: pageNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum)),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function listMyLeads(req, res, next) {
  try {
    const items = await Lead.find({ email: req.user.email })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return res.status(200).json({
      success: true,
      data: { items, total: items.length },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getLeadById(req, res, next) {
  try {
    const lead = await Lead.findById(req.params.id).lean();
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }
    return res.status(200).json({ success: true, data: lead });
  } catch (error) {
    return next(error);
  }
}

export async function updateLead(req, res, next) {
  try {
    const allowedFields = [
      'status',
      'productInterest',
      'companySize',
      'comments',
      'jobTitle',
      'company',
    ];
    const updates = {};
    for (const key of allowedFields) {
      if (req.body && key in req.body) {
        updates[key] = req.body[key];
      }
    }

    const lead = await Lead.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).lean();

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Lead updated.',
      data: lead,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteLead(req, res, next) {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id).lean();
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Lead deleted.',
      data: { id: lead._id },
    });
  } catch (error) {
    return next(error);
  }
}
