import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    badge: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Event title is required.'],
      trim: true,
    },
    dateLocation: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    ctaLabel: {
      type: String,
      trim: true,
      default: 'Register now',
    },
    linkLabel: {
      type: String,
      trim: true,
      default: 'Learn more',
    },
    href: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
      trim: true,
    },
    external: {
      type: Boolean,
      default: false,
    },
    featured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const Event = mongoose.model('Event', eventSchema);
