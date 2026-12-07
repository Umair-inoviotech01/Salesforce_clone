import mongoose from 'mongoose';

const pageBlockSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, trim: true, default: '' },
    image: { type: String, trim: true, default: '' },
  },
  { _id: false },
);

const pageHighlightSchema = new mongoose.Schema(
  {
    eyebrow: { type: String, trim: true, default: '' },
    title: { type: String, required: true, trim: true },
    body: { type: String, trim: true, default: '' },
    ctaLabel: { type: String, trim: true, default: '' },
    ctaHref: { type: String, trim: true, default: '' },
  },
  { _id: false },
);

const pageContentSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ['company', 'events', 'learning', 'support', 'customers'],
      required: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    eyebrow: { type: String, trim: true, default: '' },
    title: { type: String, required: true, trim: true },
    body: { type: String, trim: true, default: '' },
    background: { type: String, trim: true, default: '' },
    image: { type: String, trim: true, default: '' },
    video: { type: String, trim: true, default: '' },
    primary: {
      label: { type: String, trim: true, default: '' },
      href: { type: String, trim: true, default: '' },
    },
    highlights: { type: [pageHighlightSchema], default: [] },
    blocks: { type: [pageBlockSchema], default: [] },
  },
  { timestamps: true },
);

pageContentSchema.index({ category: 1, slug: 1 }, { unique: true });

export const PageContent = mongoose.model('PageContent', pageContentSchema);
