import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import Category from '@/models/Category';

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourwebsite.com';

  try {
    await connectDB();

    // Get all published posts
    const posts = await Post.find({ status: 'published' })
      .select('slug updatedAt')
      .lean();

    // Get all categories
    const categories = await Category.find()
      .select('slug updatedAt')
      .lean();

    // Static pages
    const staticPages = [
      {
        url: siteUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
      {
        url: `${siteUrl}/blog`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${siteUrl}/about`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: `${siteUrl}/contact`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      },
      {
        url: `${siteUrl}/tools`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      },
    ];

    // Blog posts
    const postUrls = posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    // Categories
    const categoryUrls = categories.map((cat) => ({
      url: `${siteUrl}/blog?category=${cat.slug}`,
      lastModified: new Date(cat.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    return [...staticPages, ...postUrls, ...categoryUrls];
  } catch (error) {
    console.error('Sitemap generation error:', error);
    return [
      {
        url: siteUrl,
        lastModified: new Date(),
      },
    ];
  }
}

