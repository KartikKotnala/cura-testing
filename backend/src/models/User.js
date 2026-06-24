import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['patient', 'doctor'],
      default: 'patient',
      index: true,
    },
    displayName: { type: String, trim: true, maxlength: 120 },
    healthScore: { type: Number, min: 0, max: 100, default: null },
    plan: { type: String, enum: ['free', 'pro'], default: 'free' },

    tokenVersion: { type: Number, default: 0 },
    refreshTokenJti: { type: String, select: false },
    refreshTokenHash: { type: String, select: false },
    refreshTokenExpiresAt: { type: Date, select: false },
  },
  { timestamps: true }
);

userSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    role: this.role,
    displayName: this.displayName ?? this.name,
    healthScore: this.healthScore,
    plan: this.plan,
  };
};

export const User = mongoose.models.User ?? mongoose.model('User', userSchema);
