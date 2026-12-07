import mongoose from 'mongoose';
import { FormCampaign } from '../models/FormCampaign.js';
import { Lead } from '../models/Lead.js';
import { isValidEmail } from '../middleware/validate.js';

export async function listFormCampaigns(req, res, next) {
  try {
    const { group, q, page = 1, limit = 50 } = req.query;
    const filter = {};
    if (group) filter.group = String(group).trim();
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { slug: regex }, { url: regex }, { group: regex }];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(300, Math.max(1, Number(limit) || 50));

    const [items, total, groups] = await Promise.all([
      FormCampaign.find(filter)
        .sort({ group: 1, title: 1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      FormCampaign.countDocuments(filter),
      FormCampaign.distinct('group'),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        items,
        total,
        page: pageNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum)),
        groups: groups.sort(),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getFormCampaign(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };
    const campaign = await FormCampaign.findOne(query).lean();
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Form campaign not found.' });
    }
    return res.status(200).json({ success: true, data: campaign });
  } catch (error) {
    return next(error);
  }
}

export async function createFormCampaign(req, res, next) {
  try {
    const campaign = await FormCampaign.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Form campaign created.',
      data: campaign,
    });
  } catch (error) {
    return next(error);
  }
}

export async function submitFormCampaign(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };
    const campaign = await FormCampaign.findOne(query);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Form campaign not found.' });
    }

    const payload = req.body || {};
    if (!isValidEmail(payload.email)) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid email address.',
        errors: { email: 'Enter valid email address.' },
      });
    }

    const lead = await Lead.create({
      source: campaign.group.includes('signup') ? 'starter-trial' : 'contact',
      firstName: String(payload.firstName ?? '').trim(),
      lastName: String(payload.lastName ?? '').trim(),
      jobTitle: String(payload.jobTitle ?? '').trim(),
      company: String(payload.company ?? '').trim(),
      companySize: String(payload.companySize ?? '').trim(),
      productInterest: campaign.title,
      country: String(payload.country ?? 'India').trim(),
      stateProvince: String(payload.stateProvince ?? '').trim(),
      email: String(payload.email).trim().toLowerCase(),
      phoneCode: String(payload.phoneCode ?? '').trim(),
      phone: String(payload.phone ?? '').trim(),
      comments: String(payload.comments ?? `Submitted via ${campaign.slug}`).trim(),
      agreedToTerms: Boolean(payload.agreedToTerms),
    });

    campaign.submissionsCount += 1;
    await campaign.save();

    return res.status(201).json({
      success: true,
      message: `Submission received for ${campaign.title}.`,
      data: { campaign: campaign.slug, lead },
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteFormCampaign(req, res, next) {
  try {
    const campaign = await FormCampaign.findByIdAndDelete(req.params.id).lean();
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Form campaign not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Form campaign deleted.',
      data: { id: campaign._id },
    });
  } catch (error) {
    return next(error);
  }
}
