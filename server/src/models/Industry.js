import mongoose from 'mongoose';

const industrySchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Industry name is required.'],
      trim: true,
    },
    icon: {
      type: String,
      trim: true,
      default: '',
    },
    href: {
      type: String,
      required: true,
      trim: true,
    },
    summary: {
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

export const Industry = mongoose.model('Industry', industrySchema);
