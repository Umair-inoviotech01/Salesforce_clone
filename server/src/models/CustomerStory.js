import mongoose from 'mongoose';

const customerStorySchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    section: {
      type: String,
      enum: ['directory', 'agentforce', 'data360'],
      default: 'directory',
      index: true,
    },
    badge: {
      type: String,
      trim: true,
      default: 'Customer Story',
    },
    title: {
      type: String,
      required: [true, 'Story title is required.'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Story description is required.'],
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
    imageFit: {
      type: String,
      enum: ['cover', 'contain'],
      default: 'cover',
    },
    ctaLabel: {
      type: String,
      trim: true,
      default: 'Read story',
    },
    href: {
      type: String,
      required: true,
      trim: true,
    },
    products: {
      type: [String],
      default: [],
      index: true,
    },
    industries: {
      type: [String],
      default: [],
      index: true,
    },
    businessSizes: {
      type: [String],
      default: [],
      index: true,
    },
    topics: {
      type: [String],
      default: [],
      index: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

customerStorySchema.index({
  title: 'text',
  description: 'text',
  products: 'text',
  industries: 'text',
  topics: 'text',
});

export const CustomerStory = mongoose.model('CustomerStory', customerStorySchema);
