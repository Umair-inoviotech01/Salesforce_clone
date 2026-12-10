import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter valid email address.'],
    },
    username: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      select: false,
    },
    name: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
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
    company: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    authMethod: {
      type: String,
      enum: [
        'Salesforce',
        'Marketing Cloud',
        'Trailblazer',
        'Starter Free Trial',
        'Salesforce Custom Domain',
      ],
      default: 'Salesforce',
    },
    provider: {
      type: String,
      trim: true,
      default: 'Email',
    },
    customDomain: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    locale: {
      type: String,
      trim: true,
      default: 'en-in',
    },
    avatar: {
      type: String,
      trim: true,
      default: '',
    },
    googleId: {
      type: String,
      trim: true,
      sparse: true,
      default: undefined,
    },
    accountStatus: {
      type: String,
      enum: ['registered'],
      default: 'registered',
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    verificationCodeHash: {
      type: String,
      select: false,
      default: null,
    },
    verificationExpiresAt: {
      type: Date,
      default: null,
    },
    lastLoginAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

userSchema.methods.setPassword = async function setPassword(plainPassword) {
  const salt = await bcrypt.genSalt(10);
  this.passwordHash = await bcrypt.hash(plainPassword, salt);
};

userSchema.methods.comparePassword = async function comparePassword(plainPassword) {
  if (!this.passwordHash) return false;
  return bcrypt.compare(plainPassword, this.passwordHash);
};

userSchema.methods.setVerificationCode = async function setVerificationCode(code) {
  const salt = await bcrypt.genSalt(10);
  this.verificationCodeHash = await bcrypt.hash(String(code), salt);
  this.verificationExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
};

userSchema.methods.compareVerificationCode = async function compareVerificationCode(code) {
  if (!this.verificationCodeHash || !this.verificationExpiresAt) return false;
  if (this.verificationExpiresAt.getTime() < Date.now()) return false;
  return bcrypt.compare(String(code), this.verificationCodeHash);
};

userSchema.methods.toPublicJSON = function toPublicJSON() {
  const fullName =
    this.name ||
    [this.firstName, this.lastName].filter(Boolean).join(' ').trim() ||
    this.username ||
    this.email;

  return {
    id: this._id,
    email: this.email,
    username: this.username || this.email,
    name: fullName,
    firstName: this.firstName,
    lastName: this.lastName,
    company: this.company,
    role: this.role,
    method: this.authMethod,
    provider: this.provider,
    customDomain: this.customDomain,
    locale: this.locale,
    avatar: this.avatar || '',
    status: this.accountStatus || 'registered',
    isEmailVerified: Boolean(this.isEmailVerified),
    lastLoginAt: this.lastLoginAt,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model('User', userSchema);
