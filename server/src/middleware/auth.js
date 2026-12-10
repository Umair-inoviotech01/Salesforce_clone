import mongoose from 'mongoose';
import { User } from '../models/User.js';

export async function protect(req, res, next) {
  try {
    const userId = String(req.get('x-user-id') || '').trim();
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: 'Sign in to continue.',
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Sign in to continue.',
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const userId = String(req.get('x-user-id') || '').trim();
    if (mongoose.isValidObjectId(userId)) {
      req.user = await User.findById(userId);
    }
  } catch {
    req.user = null;
  }
  return next();
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin privileges required for this action.',
    });
  }
  return next();
}
