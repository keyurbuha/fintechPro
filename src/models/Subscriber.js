import mongoose from 'mongoose';

const SubscriberSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  status: {
    type: String,
    enum: ['active', 'unsubscribed'],
    default: 'active',
  },
  source: {
    type: String,
    default: 'website',
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

SubscriberSchema.index({ email: 1 });

export default mongoose.models.Subscriber || mongoose.model('Subscriber', SubscriberSchema);

