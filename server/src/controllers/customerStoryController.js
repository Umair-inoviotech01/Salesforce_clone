import mongoose from 'mongoose';
import { CustomerStory } from '../models/CustomerStory.js';

function parseList(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value
      .flatMap((v) => String(v).split(','))
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return String(value)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function listCustomerStories(req, res, next) {
  try {
    const {
      section = 'directory',
      q = '',
      products,
      industries,
      businessSizes,
      topics,
      page = 1,
      limit = 12,
    } = req.query;

    const baseSectionFilter = section === 'all' ? {} : { section: String(section) };
    const filter = { ...baseSectionFilter };

    const productList = parseList(products);
    const industryList = parseList(industries);
    const sizeList = parseList(businessSizes);
    const topicList = parseList(topics);

    if (productList.length) filter.products = { $in: productList };
    if (industryList.length) filter.industries = { $in: industryList };
    if (sizeList.length) filter.businessSizes = { $in: sizeList };
    if (topicList.length) filter.topics = { $in: topicList };

    const term = String(q).trim();
    if (term) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { products: regex },
        { industries: regex },
        { businessSizes: regex },
        { topics: regex },
      ];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 12));

    const [items, total, facetDocs] = await Promise.all([
      CustomerStory.find(filter)
        .sort({ order: 1, createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      CustomerStory.countDocuments(filter),
      CustomerStory.find(baseSectionFilter, {
        products: 1,
        industries: 1,
        businessSizes: 1,
        topics: 1,
      }).lean(),
    ]);

    const collectUnique = (key) =>
      [...new Set(facetDocs.flatMap((doc) => doc[key] || []))].sort((a, b) =>
        a.localeCompare(b),
      );

    return res.status(200).json({
      success: true,
      data: {
        items,
        total,
        page: pageNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum)),
        filters: {
          products: collectUnique('products'),
          industries: collectUnique('industries'),
          businessSizes: collectUnique('businessSizes'),
          topics: collectUnique('topics'),
        },
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getCustomerStory(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const story = await CustomerStory.findOne(query).lean();
    if (!story) {
      return res.status(404).json({
        success: false,
        message: 'Customer story not found.',
      });
    }
    return res.status(200).json({ success: true, data: story });
  } catch (error) {
    return next(error);
  }
}

export async function createCustomerStory(req, res, next) {
  try {
    const story = await CustomerStory.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Customer story created.',
      data: story,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateCustomerStory(req, res, next) {
  try {
    const story = await CustomerStory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!story) {
      return res.status(404).json({
        success: false,
        message: 'Customer story not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Customer story updated.',
      data: story,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteCustomerStory(req, res, next) {
  try {
    const story = await CustomerStory.findByIdAndDelete(req.params.id).lean();
    if (!story) {
      return res.status(404).json({
        success: false,
        message: 'Customer story not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Customer story deleted.',
      data: { id: story._id },
    });
  } catch (error) {
    return next(error);
  }
}
