import mongoose from 'mongoose';

const pricingPlanSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    group: {
      type: String,
      enum: ['role', 'industry'],
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Pricing item title is required.'],
      trim: true,
    },
    body: {
      type: String,
      required: [true, 'Pricing item description is required.'],
      trim: true,
    },
    pricingHref: {
      type: String,
      trim: true,
      default: '',
    },
    pricingLabel: {
      type: String,
      trim: true,
      default: '',
    },
    overviewHref: {
      type: String,
      trim: true,
      default: '',
    },
    contactSales: {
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

export const PricingPlan = mongoose.model('PricingPlan', pricingPlanSchema);
