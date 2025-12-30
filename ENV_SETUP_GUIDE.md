# 🔐 Environment Variables Setup Guide

This guide will help you configure all environment variables for your Finance + Tech blog.

## 📋 Quick Setup (Minimum Required)

For local development, you only need these 3 variables:

```env
MONGODB_URI=mongodb://localhost:27017/finance_blog
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Copy `.env.local` to `.env` and update these values.

---

## 🔑 Required Variables

### 1. Database Configuration

**MONGODB_URI** (Required)

```env
# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/finance_blog

# Option B: MongoDB Atlas (Recommended for production)
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/finance_blog?retryWrites=true&w=majority
```

**How to get MongoDB Atlas URI:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string
5. Replace `<password>` with your database password

---

### 2. Authentication

**JWT_SECRET** (Required)

```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
```

**Generate a secure secret:**
```bash
# Option 1: Using OpenSSL
openssl rand -base64 32

# Option 2: Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Option 3: Online generator
# Visit: https://generate-secret.vercel.app/32
```

⚠️ **Important:** Never commit your real JWT_SECRET to Git!

---

### 3. Site Configuration

**NEXT_PUBLIC_SITE_URL** (Required)

```env
# Development
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Production
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

**NEXT_PUBLIC_SITE_NAME** (Optional)

```env
NEXT_PUBLIC_SITE_NAME=FinTech Pro
```

---

## 📊 Optional: Analytics & Ads

### Google Analytics

**NEXT_PUBLIC_GA_ID**

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

**How to get:**
1. Go to https://analytics.google.com
2. Create account/property
3. Get Measurement ID (starts with G-)
4. Add to .env

---

### Google AdSense

**NEXT_PUBLIC_ADSENSE_CLIENT_ID**

```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxxx
```

**How to get:**
1. Apply at https://www.google.com/adsense
2. Get approved (takes 1-2 weeks)
3. Get Publisher ID from AdSense dashboard
4. Add to .env
5. Ads will automatically appear on your site!

---

### Media.net (Alternative Ad Network)

**NEXT_PUBLIC_MEDIANET_ID**

```env
NEXT_PUBLIC_MEDIANET_ID=your-medianet-id
```

**How to get:**
1. Sign up at https://www.media.net
2. Get approved
3. Get Site ID from dashboard
4. Add to .env

---

## 📧 Optional: Email Configuration

### SMTP Settings (for Contact Form)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

**Gmail Setup:**
1. Enable 2-Factor Authentication on your Google account
2. Go to https://myaccount.google.com/apppasswords
3. Generate App Password
4. Use that password (not your regular Gmail password)

**Alternative SMTP Providers:**
- **SendGrid**: smtp.sendgrid.net (Port 587)
- **Mailgun**: smtp.mailgun.org (Port 587)
- **AWS SES**: email-smtp.us-east-1.amazonaws.com (Port 587)

---

## 📬 Optional: Newsletter Integration

### Option 1: Mailchimp

```env
MAILCHIMP_API_KEY=your-api-key
MAILCHIMP_LIST_ID=your-list-id
```

**How to get:**
1. Go to https://mailchimp.com/developer/
2. Create API key
3. Get List ID from Audience settings
4. Add to .env

---

### Option 2: ConvertKit

```env
CONVERTKIT_API_KEY=your-api-key
CONVERTKIT_FORM_ID=your-form-id
```

**How to get:**
1. Go to https://app.convertkit.com/account/edit
2. Get API Secret
3. Create form and get Form ID
4. Add to .env

---

## 🖼️ Optional: Image Upload (Cloudinary)

```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

**How to get:**
1. Sign up at https://cloudinary.com
2. Go to Dashboard
3. Copy Cloud Name, API Key, and API Secret
4. Add to .env

---

## 🚀 Production Deployment (Vercel)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to https://vercel.com
2. Import your GitHub repository
3. Add environment variables in Vercel dashboard:

**Required for Production:**
```
MONGODB_URI=mongodb+srv://...your-atlas-connection...
JWT_SECRET=your-production-secret-key
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

**Optional (Add as needed):**
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxxx
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

### Step 3: Deploy!
Click "Deploy" and your site will be live in minutes!

---

## 🔒 Security Best Practices

### ✅ DO:
- Use different JWT_SECRET for development and production
- Use MongoDB Atlas with authentication in production
- Keep .env file in .gitignore
- Use environment variables in Vercel/hosting platform
- Generate strong, random secrets
- Use HTTPS in production (NEXT_PUBLIC_SITE_URL)

### ❌ DON'T:
- Commit .env to Git
- Share your JWT_SECRET
- Use default/example secrets in production
- Expose API keys in client-side code
- Use HTTP in production

---

## 📝 Environment File Priority

Next.js loads env files in this order (first found wins):

1. `.env.local` (Local overrides, gitignored)
2. `.env.development` (Development only)
3. `.env.production` (Production only)
4. `.env` (Default for all environments)

**Recommended structure:**
```
.env.local          # Your local development (gitignored)
.env.example        # Template for others (committed)
.env.production     # Production values (not committed, set in Vercel)
```

---

## 🧪 Testing Your Configuration

### Check if MongoDB is connected:
```bash
npm run dev
# Look for: "✅ Connected to MongoDB" in console
```

### Test admin login:
1. Run setup: `node scripts/setup.js`
2. Visit: http://localhost:3000/admin
3. Login: admin@example.com / admin123

### Test Google Analytics:
1. Add GA_ID to .env
2. Restart server
3. Visit your site
4. Check Analytics Real-Time report

---

## 🆘 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB locally: `mongod`

### JWT Error
```
Error: jwt malformed
```
**Solution:** Check JWT_SECRET is set in .env

### Ads Not Showing
**Reasons:**
- AdSense not approved yet
- Ad blockers enabled
- NEXT_PUBLIC_ADSENSE_CLIENT_ID not set
- Need to restart dev server after adding env vars

---

## 📞 Need Help?

- MongoDB Issues: https://www.mongodb.com/docs
- Vercel Deployment: https://vercel.com/docs
- Next.js Env Vars: https://nextjs.org/docs/basic-features/environment-variables

---

**Remember:** Always restart your development server after changing environment variables!

```bash
# Stop server (Ctrl+C)
npm run dev
```

