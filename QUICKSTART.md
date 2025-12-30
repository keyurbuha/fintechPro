# 🚀 Quick Start Guide

Get your Finance + Tech blog up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB installed (or MongoDB Atlas account)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment

Copy the example env file and configure:

```bash
cp .env.example .env
```

Edit `.env` and update:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - A secure random string (change the default!)

### 3. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**MongoDB Atlas:**
- Create a cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Update MONGODB_URI in .env

### 4. Initialize Database

Run the setup script to create admin user and categories:

```bash
node scripts/setup.js
```

This creates:
- Admin user: `admin@example.com` / `admin123`
- Default categories (Finance, Tech Reviews, Investing, Career, Side Hustles)

### 5. Start Development Server

```bash
npm run dev
```

### 6. Access Your Site

- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

Login with: `admin@example.com` / `admin123`

## Next Steps

1. **Change Admin Password**
   - Login to admin panel
   - Go to Users section
   - Update password

2. **Create Your First Post**
   - Click "New Post" in admin
   - Write content (HTML supported)
   - Add categories and tags
   - Publish!

3. **Configure SEO**
   - Add Google Analytics ID to .env
   - Submit sitemap to Google Search Console: `/sitemap.xml`

4. **Setup Ads (Optional)**
   - Apply for Google AdSense
   - Add AdSense Client ID to .env
   - Ads will appear automatically

## Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill

# Or use different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
```

## Production Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy!

---

Need help? Check the full README.md for detailed documentation.

