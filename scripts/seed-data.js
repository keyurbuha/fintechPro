/* eslint-disable */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance_blog';

// Schemas
const PostSchema = new mongoose.Schema({
  title: String,
  slug: String,
  content: String,
  excerpt: String,
  metaTitle: String,
  metaDescription: String,
  featuredImage: String,
  imageAlt: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author' },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  tags: [String],
  status: String,
  viewsCount: { type: Number, default: 0 },
  readTime: { type: Number, default: 5 },
  publishedAt: Date,
}, { timestamps: true });

const CategorySchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  metaDescription: String,
  order: Number,
}, { timestamps: true });

const AuthorSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  bio: String,
  photo: String,
  role: String,
  isActive: Boolean,
}, { timestamps: true });

const CommentSchema = new mongoose.Schema({
  post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  authorName: String,
  authorEmail: String,
  content: String,
  status: String,
}, { timestamps: true });

const SubscriberSchema = new mongoose.Schema({
  email: String,
  status: String,
  source: String,
  subscribedAt: Date,
}, { timestamps: true });

const AnalyticsSchema = new mongoose.Schema({
  date: Date,
  post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  pageviews: Number,
  uniqueVisitors: Number,
}, { timestamps: true });

const Post = mongoose.models.Post || mongoose.model('Post', PostSchema);
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
const Author = mongoose.models.Author || mongoose.model('Author', AuthorSchema);
const Comment = mongoose.models.Comment || mongoose.model('Comment', CommentSchema);
const Subscriber = mongoose.models.Subscriber || mongoose.model('Subscriber', SubscriberSchema);
const Analytics = mongoose.models.Analytics || mongoose.model('Analytics', AnalyticsSchema);

// Dummy Data
const dummyPosts = [
  {
    category: 'finance',
    title: 'Top 10 Budgeting Apps for Tech Professionals in 2024',
    slug: 'top-10-budgeting-apps-tech-professionals-2024',
    content: `<h2>Introduction</h2>
<p>Managing your finances as a tech professional can be challenging, especially with stock options, RSUs, and high salaries. Here are the best budgeting apps to help you stay on track.</p>

<h2>1. Mint - The Classic Choice</h2>
<p>Mint has been around for years and remains one of the most popular budgeting apps. It automatically categorizes your transactions and provides insights into your spending habits.</p>

<h3>Key Features:</h3>
<ul>
<li>Free to use</li>
<li>Automatic transaction categorization</li>
<li>Budget tracking and alerts</li>
<li>Credit score monitoring</li>
<li>Bill payment reminders</li>
</ul>

<h2>2. YNAB (You Need A Budget)</h2>
<p>YNAB follows a zero-based budgeting approach, where every dollar has a job. It's perfect for tech professionals who want granular control over their finances.</p>

<h2>3. Personal Capital</h2>
<p>Personal Capital combines budgeting with investment tracking, making it ideal for tech workers with significant portfolios.</p>

<h2>Conclusion</h2>
<p>Choose the app that best fits your financial situation and goals. Most offer free trials, so test a few before committing.</p>`,
    excerpt: 'Discover the best budgeting apps designed specifically for tech professionals with high incomes, stock options, and complex financial situations.',
    tags: ['budgeting', 'apps', 'tech-finance', 'personal-finance'],
    readTime: 8,
    views: 2453,
  },
  {
    category: 'investing',
    title: 'How to Invest Your First $10,000: A Guide for Software Engineers',
    slug: 'invest-first-10000-software-engineers',
    content: `<h2>Starting Your Investment Journey</h2>
<p>Congratulations! You've saved your first $10,000. Now comes the exciting part - putting that money to work. As a software engineer, you understand the power of compound growth in code; the same principle applies to investments.</p>

<h2>Emergency Fund First</h2>
<p>Before investing, ensure you have 3-6 months of expenses in a high-yield savings account. This is your financial safety net.</p>

<h2>401(k) Match</h2>
<p>If your employer offers a 401(k) match, contribute enough to get the full match. This is free money - typically a 50-100% instant return.</p>

<h2>Index Funds: The Foundation</h2>
<p>Consider low-cost index funds like:</p>
<ul>
<li>Vanguard Total Stock Market Index Fund (VTSAX)</li>
<li>S&P 500 Index Funds</li>
<li>Total International Stock Index</li>
</ul>

<h2>Portfolio Allocation</h2>
<p>A simple allocation for beginners:</p>
<ul>
<li>70% US Stock Market Index</li>
<li>20% International Stock Index</li>
<li>10% Bonds</li>
</ul>

<h2>Dollar-Cost Averaging</h2>
<p>Instead of investing all $10,000 at once, consider spreading it over 6-12 months to reduce timing risk.</p>`,
    excerpt: 'Learn how to invest your first $10,000 wisely with this comprehensive guide tailored for software engineers and tech professionals.',
    tags: ['investing', 'index-funds', 'beginners', '401k'],
    readTime: 10,
    views: 3821,
  },
  {
    category: 'career',
    title: 'Tech Salary Negotiation: How I Increased My Offer by $40,000',
    slug: 'tech-salary-negotiation-increase-offer-40000',
    content: `<h2>The Power of Negotiation</h2>
<p>Last year, I received a job offer for $120,000. After negotiation, I accepted $160,000 plus better benefits. Here's exactly how I did it.</p>

<h2>Step 1: Do Your Research</h2>
<p>Before negotiating, I gathered data from:</p>
<ul>
<li>Levels.fyi - Real compensation data</li>
<li>Glassdoor - Company-specific insights</li>
<li>Blind - Anonymous discussions</li>
<li>My network - Conversations with peers</li>
</ul>

<h2>Step 2: Anchor High</h2>
<p>When asked for salary expectations, I said "I'm looking for total compensation in the $160-180k range, depending on the full package."</p>

<h2>Step 3: Never Accept the First Offer</h2>
<p>When they offered $120k, I responded: "Thank you for the offer. I'm excited about this role. However, based on my research and experience, I was expecting something closer to $160k. Can we work together to get there?"</p>

<h2>Step 4: Negotiate Multiple Components</h2>
<p>Don't just focus on base salary. I negotiated:</p>
<ul>
<li>Base salary: +$25k</li>
<li>Signing bonus: +$15k</li>
<li>RSUs: +$20k annual value</li>
<li>Additional PTO: +5 days</li>
</ul>

<h2>The Result</h2>
<p>Total increase: ~$40k in year one value. Always negotiate - the worst they can say is no!</p>`,
    excerpt: 'Real story of how I negotiated a $40,000 increase on a tech job offer, with exact scripts and strategies you can use.',
    tags: ['negotiation', 'salary', 'career', 'job-offer'],
    readTime: 7,
    views: 5234,
  },
  {
    category: 'tech-reviews',
    title: 'TurboTax vs. H&R Block vs. TaxAct: Which is Best for Tech Workers?',
    slug: 'turbotax-hr-block-taxact-comparison-tech-workers',
    content: `<h2>Tax Software Comparison for Tech Professionals</h2>
<p>Filing taxes with stock options, RSUs, and multiple income sources can be complex. I tested all three major tax software platforms to find the best option.</p>

<h2>TurboTax Premier ($89)</h2>
<h3>Pros:</h3>
<ul>
<li>Best user interface</li>
<li>Excellent stock option handling</li>
<li>Great mobile app</li>
<li>Live CPA support</li>
</ul>
<h3>Cons:</h3>
<ul>
<li>Most expensive</li>
<li>Upsells additional features</li>
</ul>

<h2>H&R Block Deluxe ($55)</h2>
<h3>Pros:</h3>
<ul>
<li>Good value</li>
<li>In-person support available</li>
<li>Clean interface</li>
</ul>
<h3>Cons:</h3>
<ul>
<li>Stock option handling less intuitive</li>
<li>Slower than TurboTax</li>
</ul>

<h2>TaxAct Premier ($45)</h2>
<h3>Pros:</h3>
<li>Most affordable</li>
<li>All features included</li>
<li>No upselling</li>
</ul>
<h3>Cons:</h3>
<ul>
<li>Dated interface</li>
<li>Limited support</li>
</ul>

<h2>Verdict</h2>
<p>For tech workers with RSUs/options: <strong>TurboTax</strong>. For simpler situations: <strong>TaxAct</strong> offers great value.</p>`,
    excerpt: 'Comprehensive comparison of TurboTax, H&R Block, and TaxAct for tech professionals with stock options and RSUs.',
    tags: ['tax-software', 'turbotax', 'review', 'comparison'],
    readTime: 6,
    views: 1872,
  },
  {
    category: 'side-hustles',
    title: '5 Side Hustles That Made Me $50,000 While Working Full-Time',
    slug: '5-side-hustles-50000-working-full-time',
    content: `<h2>Building Multiple Income Streams</h2>
<p>Last year, while working as a full-time software engineer, I earned an additional $50,000 from side projects. Here's the breakdown:</p>

<h2>1. Technical Blogging ($18,000)</h2>
<p>I started writing technical tutorials on Medium and my own blog. Income sources:</p>
<ul>
<li>Medium Partner Program: $400/month</li>
<li>Sponsored posts: $1,000-2,000 each</li>
<li>Affiliate links: $300/month</li>
</ul>

<h2>2. Freelance Consulting ($20,000)</h2>
<p>Offered specialized consulting in my niche (React/Node.js) at $150/hour, 2-3 hours per week.</p>

<h2>3. Digital Products ($8,000)</h2>
<p>Created and sold:</p>
<ul>
<li>Notion templates: $2,000</li>
<li>Code boilerplates: $3,000</li>
<li>Video course: $3,000</li>
</ul>

<h2>4. YouTube Channel ($3,000)</h2>
<p>Tech tutorials and coding videos. Ad revenue + sponsorships.</p>

<h2>5. Newsletter Sponsorships ($1,000)</h2>
<p>Built email list to 5,000 subscribers. Started accepting sponsors at $200/week.</p>

<h2>Time Investment</h2>
<p>Total: 8-10 hours per week. Key is choosing projects you enjoy!</p>`,
    excerpt: 'Discover the 5 side hustles that earned me $50,000 extra income while working full-time as a software engineer.',
    tags: ['side-hustle', 'passive-income', 'freelancing', 'extra-income'],
    readTime: 9,
    views: 4567,
  },
  {
    category: 'finance',
    title: 'Understanding RSUs: The Complete Guide for Tech Employees',
    slug: 'understanding-rsus-complete-guide-tech-employees',
    content: `<h2>What Are RSUs?</h2>
<p>Restricted Stock Units (RSUs) are a form of compensation where companies grant you shares of stock that vest over time. They're common at tech companies like Google, Amazon, and Meta.</p>

<h2>How RSUs Work</h2>
<p>When you receive an RSU grant:</p>
<ul>
<li>You don't own the shares immediately</li>
<li>They vest according to a schedule (typically 4 years)</li>
<li>Upon vesting, you receive actual shares</li>
<li>Taxes are automatically withheld</li>
</ul>

<h2>Common Vesting Schedules</h2>
<h3>Standard 4-Year Vest:</h3>
<p>25% after year 1, then monthly or quarterly for remaining 3 years</p>

<h3>Amazon's Backloaded Schedule:</h3>
<ul>
<li>Year 1: 5%</li>
<li>Year 2: 15%</li>
<li>Year 3: 40%</li>
<li>Year 4: 40%</li>
</ul>

<h2>Tax Implications</h2>
<p>RSUs are taxed as ordinary income when they vest. If your company stock is worth $100/share and 100 shares vest, you'll pay income tax on $10,000.</p>

<h2>Strategies to Maximize RSUs</h2>
<ol>
<li>Understand your vesting schedule</li>
<li>Plan for tax liability</li>
<li>Consider selling immediately vs. holding</li>
<li>Diversify - don't hold too much company stock</li>
</ol>`,
    excerpt: 'Everything you need to know about RSUs (Restricted Stock Units) - how they work, taxes, vesting schedules, and optimization strategies.',
    tags: ['rsu', 'stock-compensation', 'equity', 'tech-compensation'],
    readTime: 12,
    views: 3891,
  },
  {
    category: 'investing',
    title: 'Cryptocurrency Investing for Beginners: A Balanced Approach',
    slug: 'cryptocurrency-investing-beginners-balanced-approach',
    content: `<h2>Should You Invest in Crypto?</h2>
<p>Cryptocurrency is highly volatile and speculative. I recommend allocating no more than 5-10% of your portfolio to crypto.</p>

<h2>Understanding the Basics</h2>
<p>Before investing, understand:</p>
<ul>
<li>Blockchain technology fundamentals</li>
<li>Different types of cryptocurrencies</li>
<li>How exchanges work</li>
<li>Wallet security</li>
</ul>

<h2>Major Cryptocurrencies</h2>
<h3>Bitcoin (BTC)</h3>
<p>The original cryptocurrency. Digital gold. Most established and least volatile of cryptos.</p>

<h3>Ethereum (ETH)</h3>
<p>Platform for smart contracts and decentralized applications. More utility than Bitcoin.</p>

<h3>Other Altcoins</h3>
<p>Thousands exist. Most are speculative. Stick to top 10-20 by market cap if exploring.</p>

<h2>How to Get Started</h2>
<ol>
<li>Choose a reputable exchange (Coinbase, Kraken, Gemini)</li>
<li>Complete identity verification</li>
<li>Start small - $100-500</li>
<li>Use dollar-cost averaging</li>
<li>Move to cold storage for large amounts</li>
</ol>

<h2>Risk Management</h2>
<ul>
<li>Only invest what you can afford to lose</li>
<li>Don't panic sell during crashes</li>
<li>Don't FOMO into pumps</li>
<li>Beware of scams and "guaranteed returns"</li>
</ul>`,
    excerpt: 'A balanced, beginner-friendly guide to cryptocurrency investing - what you need to know, risks, and how to get started safely.',
    tags: ['cryptocurrency', 'bitcoin', 'ethereum', 'crypto-investing'],
    readTime: 11,
    views: 2934,
  },
  {
    category: 'career',
    title: 'From Junior to Senior Developer: My 5-Year Journey and Salary Growth',
    slug: 'junior-senior-developer-journey-salary-growth',
    content: `<h2>My Career Progression</h2>
<p>In 2019, I started as a Junior Developer at $65,000. Today, I'm a Senior Engineer earning $180,000 + equity. Here's how I did it.</p>

<h2>Year 1: Junior Developer ($65,000)</h2>
<p>What I learned:</p>
<ul>
<li>Git workflows and code reviews</li>
<li>Working in a team</li>
<li>Production debugging</li>
<li>Writing tests</li>
</ul>

<h2>Year 2: Mid-Level Developer ($85,000)</h2>
<p>Promotion came with:</p>
<ul>
<li>Leading small features</li>
<li>Mentoring junior devs</li>
<li>Participating in system design</li>
</ul>

<h2>Year 3: Senior Developer ($120,000)</h2>
<p>Changed companies. New responsibilities:</p>
<ul>
<li>Architecting systems</li>
<li>Technical leadership</li>
<li>Cross-team collaboration</li>
</ul>

<h2>Year 4-5: Senior Engineer ($180,000 + equity)</h2>
<p>Another job change to FAANG. Focus areas:</p>
<ul>
<li>Mentoring and growing team members</li>
<li>Driving technical strategy</li>
<li>Improving engineering processes</li>
</ul>

<h2>Key Lessons</h2>
<ol>
<li>Job hopping accelerates salary growth</li>
<li>Specialize in high-demand technologies</li>
<li>Communication skills matter as much as coding</li>
<li>Build a strong network</li>
<li>Keep learning - I spent 5-10 hours per week on side projects</li>
</ol>`,
    excerpt: 'My detailed 5-year journey from Junior Developer ($65k) to Senior Engineer ($180k+), with salary numbers and lessons learned.',
    tags: ['career-growth', 'salary-progression', 'senior-developer'],
    readTime: 8,
    views: 6123,
  },
];

const dummyComments = [
  { name: 'Sarah Johnson', email: 'sarah.j@example.com', content: 'Great article! I used Mint and it completely changed how I manage my money. Highly recommend it!' },
  { name: 'Mike Chen', email: 'mike.chen@example.com', content: 'I switched from Mint to YNAB last year and never looked back. The zero-based budgeting approach really works!' },
  { name: 'Alex Rodriguez', email: 'alex.r@example.com', content: 'Thanks for this comprehensive comparison. I was considering all three but went with TurboTax based on your recommendation.' },
  { name: 'Emily Davis', email: 'emily.davis@example.com', content: 'This is exactly what I needed! Just got my first RSU grant and was confused about the tax implications.' },
  { name: 'David Park', email: 'david.p@example.com', content: 'Your negotiation tactics worked! I just got a $30k increase using your scripts. Thank you!' },
  { name: 'Jessica Lee', email: 'jessica.lee@example.com', content: 'Love the side hustle ideas. Already started a tech blog following your advice!' },
  { name: 'Tom Wilson', email: 'tom.w@example.com', content: 'As someone new to crypto, this balanced approach is refreshing. Most articles are either too bullish or too bearish.' },
  { name: 'Rachel Brown', email: 'rachel.b@example.com', content: 'Your career journey is inspiring! I\'m currently a mid-level dev and this gives me hope for the future.' },
  { name: 'Kevin Ng', email: 'kevin.ng@example.com', content: 'Question: Do you recommend investing in individual stocks or just stick with index funds?' },
  { name: 'Lisa Anderson', email: 'lisa.a@example.com', content: 'This should be required reading for all new tech workers. Wish I had this when I started!' },
];

const dummySubscribers = [
  'john.smith@example.com',
  'jane.doe@example.com',
  'robert.johnson@example.com',
  'maria.garcia@example.com',
  'william.martinez@example.com',
  'linda.wilson@example.com',
  'james.anderson@example.com',
  'patricia.taylor@example.com',
  'michael.thomas@example.com',
  'jennifer.jackson@example.com',
  'david.white@example.com',
  'sarah.harris@example.com',
  'christopher.martin@example.com',
  'nancy.thompson@example.com',
  'daniel.moore@example.com',
  'karen.robinson@example.com',
  'paul.clark@example.com',
  'betty.lewis@example.com',
  'mark.walker@example.com',
  'sandra.hall@example.com',
];

function generateRandomDate(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date;
}

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Connect to MongoDB
    console.log('📦 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get or create admin author
    console.log('👤 Getting admin author...');
    let admin = await Author.findOne({ email: 'admin@example.com' });
    if (!admin) {
      admin = await Author.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: bcrypt.hashSync('admin123', 10),
        role: 'admin',
        bio: 'Tech finance blogger and software engineer',
        isActive: true,
      });
      console.log('✅ Created admin author');
    } else {
      console.log('✅ Admin author exists');
    }

    // Get all categories
    console.log('\n📁 Fetching categories...');
    const categories = await Category.find();
    console.log(`✅ Found ${categories.length} categories`);

    if (categories.length === 0) {
      console.log('❌ No categories found. Please run setup.js first!');
      process.exit(1);
    }

    // Create category map
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.slug] = cat._id;
    });

    // Create posts
    console.log('\n📝 Creating blog posts...');
    const createdPosts = [];
    
    for (const postData of dummyPosts) {
      const categoryId = categoryMap[postData.category];
      if (!categoryId) {
        console.log(`⚠️  Category ${postData.category} not found, skipping post`);
        continue;
      }

      const post = await Post.create({
        title: postData.title,
        slug: postData.slug,
        content: postData.content,
        excerpt: postData.excerpt,
        metaTitle: postData.title,
        metaDescription: postData.excerpt,
        author: admin._id,
        categories: [categoryId],
        tags: postData.tags,
        status: 'published',
        viewsCount: postData.views,
        readTime: postData.readTime,
        publishedAt: generateRandomDate(60),
      });

      createdPosts.push(post);
      console.log(`   ✅ Created: ${post.title}`);
    }

    console.log(`\n✅ Created ${createdPosts.length} blog posts`);

    // Create comments
    console.log('\n💬 Creating comments...');
    let commentCount = 0;
    
    for (const post of createdPosts) {
      const numComments = Math.floor(Math.random() * 3) + 1; // 1-3 comments per post
      
      for (let i = 0; i < numComments; i++) {
        const commentData = dummyComments[Math.floor(Math.random() * dummyComments.length)];
        await Comment.create({
          post: post._id,
          authorName: commentData.name,
          authorEmail: commentData.email,
          content: commentData.content,
          status: Math.random() > 0.2 ? 'approved' : 'pending', // 80% approved
          createdAt: generateRandomDate(30),
        });
        commentCount++;
      }
    }

    console.log(`✅ Created ${commentCount} comments`);

    // Create subscribers
    console.log('\n📧 Creating subscribers...');
    for (const email of dummySubscribers) {
      await Subscriber.create({
        email,
        status: 'active',
        source: 'website',
        subscribedAt: generateRandomDate(90),
      });
    }
    console.log(`✅ Created ${dummySubscribers.length} subscribers`);

    // Create analytics data
    console.log('\n📊 Creating analytics data...');
    let analyticsCount = 0;
    
    for (const post of createdPosts) {
      // Create analytics for last 30 days
      for (let i = 0; i < 30; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        await Analytics.create({
          date,
          post: post._id,
          pageviews: Math.floor(Math.random() * 200) + 50,
          uniqueVisitors: Math.floor(Math.random() * 150) + 30,
        });
        analyticsCount++;
      }
    }

    console.log(`✅ Created ${analyticsCount} analytics records`);

    // Summary
    console.log('\n' + '='.repeat(50));
    console.log('✨ Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   • Posts: ${createdPosts.length}`);
    console.log(`   • Comments: ${commentCount}`);
    console.log(`   • Subscribers: ${dummySubscribers.length}`);
    console.log(`   • Analytics records: ${analyticsCount}`);
    console.log('='.repeat(50));

    console.log('\n🎯 Next steps:');
    console.log('   1. Visit: http://localhost:3000');
    console.log('   2. Browse blog posts');
    console.log('   3. Check admin panel: http://localhost:3000/admin');
    console.log('   4. View analytics and subscriber data\n');

  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error(error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
    process.exit(0);
  }
}

seedDatabase();

