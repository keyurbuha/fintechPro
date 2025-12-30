# FinTech Pro - Finance + Tech Blog

A comprehensive, SEO-optimized blog website built with Next.js, MongoDB, and JavaScript. Designed for finance and tech content targeting US, UK, Canada, and Australia audiences.

## 🚀 Features

### Frontend Features
- **Modern, Responsive Design** - Mobile-first approach with Tailwind CSS
- **SEO Optimized** - Dynamic meta tags, schema markup, auto-generated sitemaps
- **Ad Integration Ready** - Built-in support for Google AdSense, Media.net, and Ezoic
- **Blog System** - Category filtering, pagination, search functionality
- **Financial Tools** - Interactive calculators (salary, investment, budget, loan)
- **Newsletter Integration** - Email subscription system
- **Fast Performance** - Optimized images, code splitting, caching
- **Accessibility** - WCAG compliant, semantic HTML

### Admin Panel Features
- **Dashboard** - Analytics overview, quick actions, recent posts
- **Content Management** - Full CRUD for posts, categories
- **Rich Text Editor** - Write and format blog posts with HTML support
- **SEO Tools** - Meta titles, descriptions, slug management
- **Media Management** - Image uploads and optimization
- **Comment Moderation** - Approve, reject, or mark as spam
- **Subscriber Management** - View and export email subscribers
- **Analytics** - Track pageviews, popular posts, engagement
- **User Roles** - Admin, Editor, Author, Contributor permissions

### Technical Features
- **Next.js 14** - App Router, Server Components, API Routes
- **MongoDB** - Flexible NoSQL database with Mongoose ODM
- **Authentication** - JWT-based auth system
- **Image Optimization** - Automatic WebP conversion, lazy loading
- **Dynamic Sitemap** - Auto-updates with new content
- **Schema Markup** - Article, Breadcrumb, Organization schemas

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB (local or cloud instance like MongoDB Atlas)
- npm or yarn package manager

## 🛠️ Installation

### 1. Clone & Install Dependencies

```bash
cd finance
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/finance_blog

# JWT Secret (change in production)
JWT_SECRET=your-super-secret-jwt-key-change-this

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=FinTech Pro

# Google Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Google AdSense (optional)
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxxx

# Media.net (optional)
NEXT_PUBLIC_MEDIANET_ID=your-medianet-id

# Email Configuration (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Newsletter (optional)
MAILCHIMP_API_KEY=your-mailchimp-api-key
MAILCHIMP_LIST_ID=your-list-id
```

### 3. Setup MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# macOS
brew install mongodb-community

# Ubuntu
sudo apt install mongodb

# Start MongoDB
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string and add to `.env`

### 4. Create Initial Admin User

Run the setup script to create an admin account:

```bash
node scripts/setup.js
```

This creates an admin user:
- **Email**: admin@example.com
- **Password**: admin123
- **Role**: admin

⚠️ **Important**: Change these credentials after first login!

### 5. Start Development Server

```bash
npm run dev
```

Visit:
- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## 📁 Project Structure

```
finance/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── admin/             # Admin panel pages
│   │   ├── api/               # API routes
│   │   ├── blog/              # Blog pages
│   │   ├── tools/             # Calculator tools
│   │   ├── layout.js          # Root layout
│   │   └── page.js            # Home page
│   ├── components/            # React components
│   │   ├── AdUnit.js          # Ad placements
│   │   ├── BlogCard.js        # Blog post card
│   │   ├── Footer.js          # Site footer
│   │   ├── Header.js          # Site header
│   │   ├── Newsletter.js      # Newsletter form
│   │   └── Pagination.js      # Pagination component
│   ├── lib/                   # Utility libraries
│   │   ├── mongodb.js         # MongoDB connection
│   │   └── auth.js            # Authentication helpers
│   ├── models/                # MongoDB models
│   │   ├── Post.js
│   │   ├── Category.js
│   │   ├── Author.js
│   │   ├── Comment.js
│   │   ├── Subscriber.js
│   │   └── Analytics.js
│   └── utils/                 # Helper functions
│       ├── cn.js              # Class name utility
│       ├── generateSlug.js    # Slug generator
│       ├── readTime.js        # Read time calculator
│       └── seo.js             # SEO utilities
├── public/                    # Static assets
├── scripts/                   # Setup scripts
├── .env                       # Environment variables
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind configuration
└── package.json              # Dependencies
```

## 🎨 Customization

### Branding
Update site name and colors in:
- `src/app/layout.js` - Site metadata
- `tailwind.config.js` - Color theme
- `src/components/Header.js` - Logo and navigation

### Ad Placements
Configure ads in `.env` and customize placement in:
- `src/components/AdUnit.js`
- Add/remove ad units in page components

### Categories
Add default categories via Admin Panel or database seeding:
- Finance
- Tech Reviews
- Investing
- Career
- Side Hustles

## 📝 Content Creation

### Writing a Blog Post

1. Login to Admin Panel (`/admin`)
2. Click "New Post"
3. Fill in:
   - **Title** - Post headline
   - **Slug** - URL-friendly version (auto-generated)
   - **Content** - HTML supported
   - **Excerpt** - Brief summary (300 chars)
   - **Categories** - Select relevant categories
   - **Tags** - Comma-separated keywords
   - **Featured Image** - Post thumbnail URL
   - **SEO Settings** - Meta title & description
4. Save as Draft or Publish

### SEO Best Practices

- **Title**: 50-60 characters
- **Meta Description**: 150-160 characters
- **Content**: Minimum 2000 words for pillar posts
- **Images**: Include alt text
- **Internal Links**: Link to 3-5 related posts
- **External Links**: Link to authoritative sources
- **Keywords**: Use long-tail keywords naturally

## 🔧 API Endpoints

### Public APIs
- `GET /api/posts` - Get posts (with pagination)
- `GET /api/posts/[id]` - Get single post
- `GET /api/categories` - Get all categories
- `POST /api/newsletter/subscribe` - Subscribe to newsletter
- `POST /api/contact` - Send contact message

### Admin APIs (Require Authentication)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Create admin user
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/analytics` - Analytics data
- `GET /api/admin/subscribers` - Get subscribers
- `GET /api/admin/comments` - Get comments
- `PUT /api/posts/[id]` - Update post
- `DELETE /api/posts/[id]` - Delete post

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables for Production
Update `.env` with production values:
- Change `JWT_SECRET`
- Update `NEXT_PUBLIC_SITE_URL`
- Add analytics IDs
- Add ad platform credentials

## 📊 Monetization Setup

### Google AdSense
1. Apply at https://www.google.com/adsense
2. Add site, get approved
3. Get AdSense Publisher ID
4. Add to `.env`: `NEXT_PUBLIC_ADSENSE_CLIENT_ID`
5. Ads will auto-appear on pages

### Media.net
1. Sign up at https://www.media.net
2. Get Site ID
3. Add to `.env`: `NEXT_PUBLIC_MEDIANET_ID`

### Ezoic (For 10k+ monthly visitors)
1. Apply at https://www.ezoic.com
2. Integrate using their Chrome extension
3. AI-optimized ad placements

## 🔐 Security

- JWT tokens expire in 7 days
- Passwords hashed with bcrypt
- API routes protected with authentication middleware
- Environment variables for sensitive data
- Input validation on all forms

## ⚡ Performance

- **Lighthouse Score**: 90+ (target)
- **Core Web Vitals**: Optimized
- **Image Optimization**: Automatic WebP
- **Code Splitting**: Automatic with Next.js
- **Caching**: Configured for static assets

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check MongoDB is running: `mongod --version`
- Verify connection string in `.env`
- For Atlas, whitelist your IP address

### Build Errors
- Clear cache: `rm -rf .next node_modules`
- Reinstall: `npm install`
- Check Node.js version: `node -v` (18+)

### Admin Login Not Working
- Run setup script again: `node scripts/setup.js`
- Check JWT_SECRET in `.env`
- Clear browser localStorage

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [SEO Best Practices](https://developers.google.com/search/docs)

## 📧 Support

For questions or issues, contact: support@fintechpro.com

## 📄 License

This project is proprietary software. All rights reserved.

---

Built with ❤️ for tech professionals

