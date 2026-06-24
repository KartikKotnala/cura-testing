import mongoose from 'mongoose';

const aiInsightSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    severity: {
      type: String,
      enum: ['info', 'success', 'warning', 'critical'],
      default: 'info',
    },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    isRead: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

aiInsightSchema.index({ userId: 1, createdAt: -1 });

aiInsightSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    severity: this.severity,
    message: this.message,
    isRead: this.isRead,
    createdAt: this.createdAt.toISOString(),
  };
};

export const AiInsight =
  mongoose.models.AiInsight ?? mongoose.model('AiInsight', aiInsightSchema);
