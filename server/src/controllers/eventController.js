import mongoose from 'mongoose';
import { Event } from '../models/Event.js';
import { EventRegistration } from '../models/EventRegistration.js';
import { isValidEmail } from '../middleware/validate.js';

export async function listEvents(req, res, next) {
  try {
    const { badge, q, featured } = req.query;
    const filter = {};

    if (badge) filter.badge = new RegExp(`^${String(badge).trim()}$`, 'i');
    if (featured === 'true') filter.featured = true;
    if (featured === 'false') filter.featured = false;
    if (q) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { badge: regex },
        { dateLocation: regex },
      ];
    }

    const items = await Event.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    return res.status(200).json({
      success: true,
      data: {
        items,
        total: items.length,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getEvent(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const event = await Event.findOne(query).lean();
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      });
    }
    return res.status(200).json({ success: true, data: event });
  } catch (error) {
    return next(error);
  }
}

export async function createEvent(req, res, next) {
  try {
    const event = await Event.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Event created.',
      data: event,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateEvent(req, res, next) {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Event updated.',
      data: event,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteEvent(req, res, next) {
  try {
    const event = await Event.findByIdAndDelete(req.params.id).lean();
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Event deleted.',
      data: { id: event._id },
    });
  } catch (error) {
    return next(error);
  }
}

export async function registerForEvent(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const event = await Event.findOne(query);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      });
    }

    const { firstName, lastName, email, company = '', jobTitle = '' } = req.body || {};
    const errors = {};
    if (!String(firstName ?? '').trim()) errors.firstName = 'Enter first name.';
    if (!String(lastName ?? '').trim()) errors.lastName = 'Enter last name.';
    if (!isValidEmail(email)) errors.email = 'Enter valid email address.';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors,
      });
    }

    const registration = await EventRegistration.findOneAndUpdate(
      { event: event._id, email: email.trim().toLowerCase() },
      {
        event: event._id,
        eventSlug: event.slug,
        user: req.user?._id || null,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        company: String(company).trim(),
        jobTitle: String(jobTitle).trim(),
        status: 'registered',
      },
      { upsert: true, new: true, runValidators: true },
    );

    return res.status(201).json({
      success: true,
      message: `You are registered for ${event.title}.`,
      data: registration,
    });
  } catch (error) {
    return next(error);
  }
}

export async function listEventRegistrations(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const event = await Event.findOne(query).lean();
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      });
    }

    const items = await EventRegistration.find({ event: event._id })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      data: { event: event.title, items, total: items.length },
    });
  } catch (error) {
    return next(error);
  }
}
