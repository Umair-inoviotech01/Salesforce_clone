import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema(
  {
    from: {
      type: String,
      enum: ['piper', 'visitor'],
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
  },
  { timestamps: true },
);

const chatSessionSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    pagePath: {
      type: String,
      trim: true,
      default: '/',
    },
    messages: {
      type: [chatMessageSchema],
      default: [],
    },
  },
  { timestamps: true },
);

export const ChatSession = mongoose.model('ChatSession', chatSessionSchema);
