import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    sectionId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    sectionHeading: {
      type: String,
      required: true,
      trim: true,
    },
    sectionColumns: {
      type: Number,
      default: 3,
    },
    sectionOrder: {
      type: Number,
      default: 0,
    },
    title: {
      type: String,
      required: [true, 'Resource title is required.'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Resource description is required.'],
      trim: true,
    },
    ctaLabel: {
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
    imageAlt: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const Resource = mongoose.model('Resource', resourceSchema);
