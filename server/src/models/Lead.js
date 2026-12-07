import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      required: true,
      enum: [
        'contact',
        'industries-contact',
        'sales-free-trial',
        'starter-trial',
        'newsletter',
      ],
      default: 'contact',
      index: true,
    },
    firstName: {
      type: String,
      trim: true,
      maxlength: 80,
      default: '',
    },
    lastName: {
      type: String,
      trim: true,
      maxlength: 80,
      default: '',
    },
    jobTitle: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    company: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    companySize: {
      type: String,
      trim: true,
      maxlength: 60,
      default: '',
    },
    productInterest: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    country: {
      type: String,
      trim: true,
      maxlength: 100,
      default: 'India',
    },
    stateProvince: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    email: {
      type: String,
      required: [true, 'Enter valid email address.'],
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter valid email address.'],
      index: true,
    },
    phoneCode: {
      type: String,
      trim: true,
      maxlength: 40,
      default: '',
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
      default: '',
    },
    comments: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    agreedToTerms: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'closed'],
      default: 'new',
      index: true,
    },
  },
  { timestamps: true },
);

export const Lead = mongoose.model('Lead', leadSchema);
