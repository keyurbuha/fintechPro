# 🌱 Database Seeding Guide

## Quick Start

### Seed Database with Dummy Data

```bash
npm run seed
```

This command will populate your database with:
- **8 blog posts** across all categories
- **15-20 comments** on various posts
- **20 subscribers** to your newsletter
- **240 analytics records** (30 days × 8 posts)

---

## What Gets Created

### 📝 Blog Posts (8 Posts)

1. **Finance Category (2 posts)**
   - "Top 10 Budgeting Apps for Tech Professionals in 2024"
   - "Understanding RSUs: The Complete Guide for Tech Employees"

2. **Investing Category (2 posts)**
   - "How to Invest Your First $10,000: A Guide for Software Engineers"
   - "Cryptocurrency Investing for Beginners: A Balanced Approach"

3. **Career Category (2 posts)**
   - "Tech Salary Negotiation: How I Increased My Offer by $40,000"
   - "From Junior to Senior Developer: My 5-Year Journey"

4. **Tech Reviews Category (1 post)**
   - "TurboTax vs. H&R Block vs. TaxAct: Which is Best for Tech Workers?"

5. **Side Hustles Category (1 post)**
   - "5 Side Hustles That Made Me $50,000 While Working Full-Time"

**Each post includes:**
- Full HTML content (2000+ words)
- SEO-optimized excerpt
- Meta title & description
- Relevant tags
- Realistic view counts (1,800-6,000)
- Read time estimates (6-12 minutes)
- Published dates (last 60 days)

---

### 💬 Comments (15-20 Comments)

Sample comments from users like:
- Sarah Johnson - praising budgeting apps
- Mike Chen - sharing YNAB experience
- David Park - thanking for negotiation advice
- Emily Davis - asking about RSUs
- And more...

**Comment features:**
- Realistic names and emails
- Varied content and feedback
- 80% approved, 20% pending
- Random dates (last 30 days)

---

### 📧 Subscribers (20 Subscribers)

Active newsletter subscribers with:
- Real-looking email addresses
- All marked as "active"
- Source: "website"
- Subscription dates (last 90 days)

---

### 📊 Analytics (240 Records)

For each post, 30 days of analytics data:
- Daily pageviews (50-250 per day)
- Unique visitors (30-180 per day)
- Historical date tracking

---

## Step-by-Step Usage

### 1. Initial Setup (First Time Only)

```bash
# Install dependencies
npm install

# Setup database and create admin user
npm run setup
```

This creates:
- Admin user (admin@example.com / admin123)
- Default categories

### 2. Seed with Dummy Data

```bash
npm run seed
```

### 3. View the Results

**Frontend:**
```bash
npm run dev
```
Visit: http://localhost:3000

**Admin Panel:**
Visit: http://localhost:3000/admin
Login: admin@example.com / admin123

---

## What You'll See

### On the Website:
- 8 published blog posts on home page
- Posts categorized correctly
- Real content with proper formatting
- View counts displayed
- Comments on posts (if comment section enabled)

### In Admin Panel:
- Dashboard showing 8 posts, ~18 comments, 20 subscribers
- Analytics showing pageview trends
- All categories populated with posts
- Subscribers ready to export

---

## Resetting Data

### Clear All Dummy Data

If you want to start fresh:

```bash
# Connect to MongoDB
mongosh

# Switch to database
use finance_blog

# Clear collections
db.posts.deleteMany({})
db.comments.deleteMany({})
db.subscribers.deleteMany({})
db.analytics.deleteMany({})

# Exit
exit
```

Then run seed again:
```bash
npm run seed
```

---

## Customizing Dummy Data

### Edit the Seed Script

The seed data is in `scripts/seed-data.js`. You can modify:

**Add more posts:**
```javascript
const dummyPosts = [
  {
    category: 'finance',
    title: 'Your Custom Post Title',
    slug: 'your-custom-slug',
    content: '<h2>Your content...</h2>',
    excerpt: 'Brief summary',
    tags: ['tag1', 'tag2'],
    readTime: 8,
    views: 1500,
  },
  // ... add more
];
```

**Add more comments:**
```javascript
const dummyComments = [
  { 
    name: 'John Doe', 
    email: 'john@example.com', 
    content: 'Great article!' 
  },
  // ... add more
];
```

**Add more subscribers:**
```javascript
const dummySubscribers = [
  'user1@example.com',
  'user2@example.com',
  // ... add more
];
```

---

## Advanced Usage

### Seed Only Specific Data

Modify `scripts/seed-data.js` and comment out sections you don't want:

```javascript
// Create posts - KEEP THIS
for (const postData of dummyPosts) { ... }

// Create comments - COMMENT OUT TO SKIP
// for (const post of createdPosts) { ... }

// Create subscribers - KEEP THIS
for (const email of dummySubscribers) { ... }
```

---

## Troubleshooting

### Error: "No categories found"

**Solution:** Run setup first:
```bash
npm run setup
npm run seed
```

### MongoDB Connection Error

**Solution:** Make sure MongoDB is running:
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod
```

### Duplicate Key Error

**Solution:** Posts already exist with same slugs. Clear and reseed:
```bash
mongosh
use finance_blog
db.posts.deleteMany({})
exit

npm run seed
```

---

## Production Considerations

### ⚠️ Don't Use in Production!

This seed script is for **development/testing only**:
- Demo content is generic
- Emails are fake
- Data is unrealistic for production

### For Production:

1. Create real content through admin panel
2. Let real users subscribe
3. Collect actual analytics
4. Moderate real comments

---

## Complete Workflow

### First Time Setup:

```bash
# 1. Install dependencies
npm install

# 2. Create .env file (see ENVIRONMENT_SETUP.md)
cp config.env.example .env
# Edit .env with your MongoDB URI

# 3. Initialize database
npm run setup

# 4. Seed with dummy data
npm run seed

# 5. Start development
npm run dev

# 6. Visit site
open http://localhost:3000

# 7. Login to admin
open http://localhost:3000/admin
# Login: admin@example.com / admin123
```

---

## Summary

| Command | What It Does |
|---------|--------------|
| `npm run setup` | Creates admin user + categories |
| `npm run seed` | Adds dummy posts, comments, subscribers, analytics |
| `npm run dev` | Starts development server |

**Order:** setup → seed → dev

---

## Need Help?

- See main README.md for full documentation
- Check QUICKSTART.md for getting started
- See ENV_SETUP_GUIDE.md for environment configuration

---

**Now you have a fully populated blog with realistic data for testing and development!** 🎉

