# 🔐 Environment Variables Setup

## Quick Start (3 Steps)

### 1. Create `.env` file in project root

```bash
cd /home/ubuntu/Desktop/Keyur/keyurB/finance
touch .env
```

### 2. Copy this content into `.env`

```env
# DATABASE (REQUIRED)
MONGODB_URI=mongodb://localhost:27017/finance_blog

# AUTHENTICATION (REQUIRED)
JWT_SECRET=dev-jwt-secret-change-in-production-use-secure-random-string

# SITE CONFIG (REQUIRED)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=FinTech Pro

# ANALYTICS (OPTIONAL)
NEXT_PUBLIC_GA_ID=

# ADS (OPTIONAL)
NEXT_PUBLIC_ADSENSE_CLIENT_ID=

# EMAIL (OPTIONAL)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=

# NEWSLETTER (OPTIONAL)
MAILCHIMP_API_KEY=
MAILCHIMP_LIST_ID=
```

### 3. Install & Run

```bash
# Install dependencies
npm install

# Initialize database (creates admin user)
node scripts/setup.js

# Start development server
npm run dev
```

Visit: **http://localhost:3000**

Admin login: **admin@example.com** / **admin123**

---

## 📝 Environment Variables Reference

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/finance_blog` |
| `JWT_SECRET` | Secret key for authentication | `your-32-character-secret` |
| `NEXT_PUBLIC_SITE_URL` | Your website URL | `http://localhost:3000` |

### Optional Variables

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics tracking ID | https://analytics.google.com |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | AdSense publisher ID | https://www.google.com/adsense |
| `NEXT_PUBLIC_MEDIANET_ID` | Media.net site ID | https://www.media.net |
| `SMTP_HOST` | Email server hostname | Your email provider |
| `SMTP_USER` | Email username | Your email address |
| `SMTP_PASSWORD` | Email password | App-specific password |
| `MAILCHIMP_API_KEY` | Mailchimp API key | https://mailchimp.com/developer |

---

## 🗄️ MongoDB Setup Options

### Option A: Local MongoDB (Easiest for Development)

```bash
# Install MongoDB (Ubuntu/Debian)
sudo apt install mongodb

# Start MongoDB
mongod

# Your URI:
MONGODB_URI=mongodb://localhost:27017/finance_blog
```

### Option B: MongoDB Atlas (Recommended for Production)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster (free tier)
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Update `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/finance_blog?retryWrites=true&w=majority
```

---

## 🔑 Generate Secure JWT Secret

### Method 1: OpenSSL (Recommended)
```bash
openssl rand -base64 32
```

### Method 2: Node.js
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### Method 3: Online
Visit: https://generate-secret.vercel.app/32

Copy output to `.env`:
```env
JWT_SECRET=your-generated-secret-here
```

---

## 📊 Setup Google Analytics (Optional)

1. Go to https://analytics.google.com
2. Create account/property
3. Get Measurement ID (format: `G-XXXXXXXXXX`)
4. Add to `.env`:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

5. Restart dev server

---

## 💰 Setup Google AdSense (Optional)

1. Apply at https://www.google.com/adsense
2. Get approved (1-2 weeks)
3. Get Publisher ID (format: `ca-pub-xxxxxxxxxxxxxxxxx`)
4. Add to `.env`:

```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxxx
```

5. Restart dev server
6. Ads will automatically appear!

---

## 📧 Setup Email (Optional)

### For Gmail:

1. Enable 2-Factor Authentication
2. Go to https://myaccount.google.com/apppasswords
3. Generate App Password
4. Add to `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-16-digit-app-password
```

---

## 🚀 Production Deployment

### Deploy to Vercel:

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git push
```

2. Import in Vercel (https://vercel.com)

3. Add environment variables in Vercel dashboard:

**Required:**
```
MONGODB_URI = mongodb+srv://...your-atlas-uri...
JWT_SECRET = your-production-secret
NEXT_PUBLIC_SITE_URL = https://yourdomain.vercel.app
```

**Optional:**
```
NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX
NEXT_PUBLIC_ADSENSE_CLIENT_ID = ca-pub-xxxxxxxxxxxxxxxxx
```

4. Deploy!

---

## ✅ Verify Setup

### Check MongoDB connection:
```bash
npm run dev
# Look for: "✅ Connected to MongoDB"
```

### Test admin login:
1. Visit: http://localhost:3000/admin
2. Login: admin@example.com / admin123
3. Should see dashboard

### Test site:
1. Visit: http://localhost:3000
2. Should see homepage
3. Click around - all pages should work

---

## 🔧 Troubleshooting

### MongoDB Error
```
Error: connect ECONNREFUSED
```
**Fix:** Start MongoDB: `mongod`

### JWT Error
```
Error: jwt malformed
```
**Fix:** Check JWT_SECRET is set in `.env`

### Environment not loading
**Fix:** Restart dev server (Ctrl+C, then `npm run dev`)

### Changes not appearing
**Fix:** 
```bash
rm -rf .next
npm run dev
```

---

## 📋 Complete `.env` Template

Create `.env` file with this content:

```env
# ==============================================
# REQUIRED
# ==============================================
MONGODB_URI=mongodb://localhost:27017/finance_blog
JWT_SECRET=your-secure-jwt-secret-min-32-chars
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=FinTech Pro

# ==============================================
# OPTIONAL
# ==============================================
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_ADSENSE_CLIENT_ID=
NEXT_PUBLIC_MEDIANET_ID=

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=

MAILCHIMP_API_KEY=
MAILCHIMP_LIST_ID=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

---

## 📞 Need Help?

- See `config.env.example` for detailed comments
- See `ENV_SETUP_GUIDE.md` for comprehensive guide
- MongoDB Docs: https://docs.mongodb.com
- Next.js Env Docs: https://nextjs.org/docs/basic-features/environment-variables

---

**Remember:** 
- ✅ `.env` is in `.gitignore` (won't be committed)
- ✅ Restart server after changing `.env`
- ✅ Use different secrets for dev and production
- ✅ Never share your `.env` file

