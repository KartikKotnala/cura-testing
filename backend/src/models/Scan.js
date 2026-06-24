import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['x-ray', 'mri', 'skin', 'eye', 'other'],
      default: 'other',
      index: true,
    },
    status: {
      type: String,
      enum: ['normal', 'review', 'pending', 'critical'],
      default: 'pending',
      index: true,
    },
    confidence: { type: Number, min: 0, max: 100 },
    resultSummary: { type: String, trim: true },
    scannedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

scanSchema.index({ userId: 1, scannedAt: -1 });

scanSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    type: this.type,
    category: this.category,
    status: this.status,
    confidence: this.confidence,
    resultSummary: this.resultSummary,
    scannedAt: this.scannedAt.toISOString(),
    createdAt: this.createdAt.toISOString(),
  };
};

export const Scan = mongoose.models.Scan ?? mongoose.model('Scan', scanSchema);
