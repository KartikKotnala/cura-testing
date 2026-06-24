import mongoose from 'mongoose';

const healthMetricSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
    unit: { type: String, trim: true },
    trend: { type: String, trim: true },
    trendUp: { type: Boolean, default: true },
    recordedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

healthMetricSchema.index({ userId: 1, label: 1, recordedAt: -1 });

healthMetricSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    label: this.label,
    value: this.value,
    unit: this.unit,
    trend: this.trend,
    trendUp: this.trendUp,
    recordedAt: this.recordedAt.toISOString(),
  };
};

export const HealthMetric =
  mongoose.models.HealthMetric ??
  mongoose.model('HealthMetric', healthMetricSchema);
