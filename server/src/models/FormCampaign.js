import mongoose from 'mongoose';

const formCampaignSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    group: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    template: {
      type: String,
      trim: true,
      default: 'form',
    },
    status: {
      type: String,
      enum: ['active', 'todo', 'archived'],
      default: 'active',
    },
    submissionsCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const FormCampaign = mongoose.model('FormCampaign', formCampaignSchema);
