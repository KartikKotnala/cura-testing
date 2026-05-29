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
    },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['patient', 'doctor'],
      default: 'patient',
      index: true,
    },
    displayName: { type: String, trim: true, maxlength: 120 },

    /** Bumped on logout to invalidate outstanding access tokens */
    tokenVersion: { type: Number, default: 0 },

    /** Refresh token rotation (hashed at rest) */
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
  };
};

export const User = mongoose.models.User ?? mongoose.model('User', userSchema);
