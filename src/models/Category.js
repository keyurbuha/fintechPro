import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  description: {
    type: String,
  },
  metaDescription: {
    type: String,
    maxlength: 160,
  },
  image: {
    type: String,
  },
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null,
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

CategorySchema.index({ slug: 1 });

export default mongoose.models.Category || mongoose.model('Category', CategorySchema);

