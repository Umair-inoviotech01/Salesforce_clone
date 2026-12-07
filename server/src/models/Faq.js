import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    page: {
      type: String,
      enum: ['home', 'products', 'pricing', 'support'],
      required: true,
      index: true,
    },
    question: {
      type: String,
      required: [true, 'FAQ question is required.'],
      trim: true,
    },
    answer: {
      type: String,
      trim: true,
      default: '',
    },
    paragraphs: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    defaultOpen: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const Faq = mongoose.model('Faq', faqSchema);
