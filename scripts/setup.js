/* eslint-disable */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance_blog';

// Author Schema (inline for setup script)
const AuthorSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, lowercase: true },
  password: String,
  bio: String,
  photo: String,
  role: String,
  socialLinks: Object,
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Author = mongoose.models.Author || mongoose.model('Author', AuthorSchema);

// Category Schema
const CategorySchema = new mongoose.Schema({
  name: { type: String, unique: true },
  slug: { type: String, unique: true },
  description: String,
  metaDescription: String,
  image: String,
  order: { type: Number, default: 0 },
}, { timestamps: true });

const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);

async function setup() {
  try {
    console.log('🚀 Starting setup...\n');

    // Connect to MongoDB
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Create Admin User
    console.log('👤 Creating admin user...');
    const existingAdmin = await Author.findOne({ email: 'admin@example.com' });

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
    } else {
      const hashedPassword = bcrypt.hashSync('admin123', 10);
      await Author.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
        bio: 'System Administrator',
        isActive: true,
      });
      console.log('✅ Admin user created');
      console.log('   Email: admin@example.com');
      console.log('   Password: admin123');
      console.log('   ⚠️  IMPORTANT: Change password after first login!\n');
    }

    // Create Default Categories
    console.log('📁 Creating default categories...');
    const categories = [
      { name: 'Finance', slug: 'finance', description: 'Personal finance tips and advice', order: 1 },
      { name: 'Tech Reviews', slug: 'tech-reviews', description: 'Reviews of financial software and apps', order: 2 },
      { name: 'Investing', slug: 'investing', description: 'Investment strategies and tips', order: 3 },
      { name: 'Career', slug: 'career', description: 'Tech career advice and salary guides', order: 4 },
      { name: 'Side Hustles', slug: 'side-hustles', description: 'Ways to earn extra income', order: 5 },
    ];

    for (const cat of categories) {
      const existing = await Category.findOne({ slug: cat.slug });
      if (!existing) {
        await Category.create(cat);
        console.log(`   ✅ Created category: ${cat.name}`);
      } else {
        console.log(`   ⚠️  Category already exists: ${cat.name}`);
      }
    }

    console.log('\n✨ Setup complete!\n');
    console.log('🎯 Next steps:');
    console.log('   1. Run: npm run dev');
    console.log('   2. Visit: http://localhost:3000');
    console.log('   3. Admin panel: http://localhost:3000/admin');
    console.log('   4. Login with: admin@example.com / admin123');
    console.log('   5. Create your first blog post!\n');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
    process.exit(0);
  }
}

setup();

