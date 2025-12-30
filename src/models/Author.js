import mongoose from 'mongoose';

const AuthorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  bio: {
    type: String,
  },
  photo: {
    type: String,
  },
  role: {
    type: String,
    enum: ['admin', 'editor', 'author', 'contributor'],
    default: 'author',
  },
  socialLinks: {
    twitter: String,
    linkedin: String,
    github: String,
    website: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

AuthorSchema.index({ email: 1 });

export default mongoose.models.Author || mongoose.model('Author', AuthorSchema);

