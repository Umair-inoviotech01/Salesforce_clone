import mongoose from 'mongoose';
import { Product } from '../models/Product.js';

export async function listProducts(req, res, next) {
  try {
    const { category, q } = req.query;
    const filter = {};

    if (category) filter.category = new RegExp(`^${String(category).trim()}$`, 'i');
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ name: regex }, { tagline: regex }, { description: regex }];
    }

    const items = await Product.find(filter).sort({ order: 1, name: 1 }).lean();
    return res.status(200).json({
      success: true,
      data: { items, total: items.length },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getProduct(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const product = await Product.findOne(query).lean();
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }
    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    return next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const product = await Product.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Product created.',
      data: product,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Product updated.',
      data: product,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id).lean();
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Product deleted.',
      data: { id: product._id },
    });
  } catch (error) {
    return next(error);
  }
}
