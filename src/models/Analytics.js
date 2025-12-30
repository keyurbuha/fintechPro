import mongoose from 'mongoose';

const AnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
  },
  pageviews: {
    type: Number,
    default: 0,
  },
  uniqueVisitors: {
    type: Number,
    default: 0,
  },
  revenueEstimate: {
    type: Number,
    default: 0,
  },
  source: {
    type: String,
  },
}, {
  timestamps: true,
});

AnalyticsSchema.index({ date: -1, post: 1 });

export default mongoose.models.Analytics || mongoose.model('Analytics', AnalyticsSchema);

