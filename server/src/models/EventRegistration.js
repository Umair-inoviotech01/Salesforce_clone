import mongoose from 'mongoose';

const eventRegistrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
      index: true,
    },
    eventSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    firstName: {
      type: String,
      required: [true, 'First name is required.'],
      trim: true,
      maxlength: 80,
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required.'],
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, 'Enter valid email address.'],
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter valid email address.'],
    },
    company: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    jobTitle: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    status: {
      type: String,
      enum: ['registered', 'cancelled'],
      default: 'registered',
    },
  },
  { timestamps: true },
);

eventRegistrationSchema.index({ event: 1, email: 1 }, { unique: true });

export const EventRegistration = mongoose.model(
  'EventRegistration',
  eventRegistrationSchema,
);
