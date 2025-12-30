import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, User, Home, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { LeaderboardAd, InContentAd, SidebarAd } from '@/components/AdUnit';
import Newsletter from '@/components/Newsletter';
import BlogCard from '@/components/BlogCard';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import { generateArticleSchema, generateBreadcrumbSchema } from '@/utils/seo';
import { notFound } from 'next/navigation';

async function getPost(slug) {
  await connectDB();
  const post = await Post.findOne({ slug, status: 'published' })
    .populate('author', 'name bio photo')
    .populate('categories', 'name slug')
    .populate('relatedPosts')
    .lean();

  if (!post) return null;

  // Increment view count
  await Post.findByIdAndUpdate(post._id, { $inc: { viewsCount: 1 } });

  return JSON.parse(JSON.stringify(post));
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author?.name],
      images: post.featuredImage ? [{ url: post.featuredImage }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: post.featuredImage ? [post.featuredImage] : [],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourwebsite.com';

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    ...(post.categories && post.categories.length > 0
      ? [{ name: post.categories[0].name, url: `/blog?category=${post.categories[0].slug}` }]
      : []),
    { name: post.title, url: `/blog/${post.slug}` },
  ];

  return (
    <div className="bg-gray-50">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateArticleSchema(post, siteUrl)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems, siteUrl)),
        }}
      />

      {/* Top Ad */}
      <div className="container-custom pt-8">
        <LeaderboardAd />
      </div>

      {/* Breadcrumb */}
      <div className="container-custom pt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-primary-600">
            <Home className="w-4 h-4" />
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/blog" className="hover:text-primary-600">
            Blog
          </Link>
          {post.categories && post.categories.length > 0 && (
            <>
              <ChevronRight className="w-4 h-4" />
              <Link
                href={`/blog?category=${post.categories[0].slug}`}
                className="hover:text-primary-600"
              >
                {post.categories[0].name}
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* Main Content */}
      <article className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Article Header */}
              <div className="p-8 md:p-12">
                {post.categories && post.categories.length > 0 && (
                  <Link
                    href={`/blog?category=${post.categories[0].slug}`}
                    className="inline-block text-xs font-semibold text-primary-600 uppercase tracking-wide mb-4 hover:text-primary-700"
                  >
                    {post.categories[0].name}
                  </Link>
                )}

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  {post.title}
                </h1>

                {/* Author & Meta Info */}
                <div className="flex items-center space-x-6 mb-8 pb-8 border-b border-gray-200">
                  <div className="flex items-center space-x-3">
                    {post.author?.photo ? (
                      <Image
                        src={post.author.photo}
                        alt={post.author.name}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-primary-600" />
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">{post.author?.name}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {format(new Date(post.publishedAt), 'MMM dd, yyyy')}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.readTime} min read
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Featured Image */}
                {post.featuredImage && (
                  <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
                    <Image
                      src={post.featuredImage}
                      alt={post.imageAlt || post.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                )}

                {/* In-Content Ad (After 1st paragraph) */}
                <InContentAd className="my-8" />

                {/* Article Body */}
                <div
                  className="prose-custom"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Mid-Content Ad */}
                <InContentAd className="my-8" />

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Author Bio */}
                {post.author?.bio && (
                  <div className="mt-12 p-6 bg-gray-50 rounded-lg">
                    <div className="flex items-start space-x-4">
                      {post.author.photo ? (
                        <Image
                          src={post.author.photo}
                          alt={post.author.name}
                          width={80}
                          height={80}
                          className="rounded-full"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-10 h-10 text-primary-600" />
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-bold mb-2">About {post.author.name}</h3>
                        <p className="text-gray-600">{post.author.bio}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Related Posts */}
            {post.relatedPosts && post.relatedPosts.length > 0 && (
              <div className="mt-12">
                <h2 className="text-3xl font-bold mb-6">Related Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {post.relatedPosts.slice(0, 4).map((relatedPost) => (
                    <BlogCard key={relatedPost._id} post={relatedPost} />
                  ))}
                </div>
              </div>
            )}

            {/* Newsletter CTA */}
            <div className="mt-12">
              <Newsletter />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <SidebarAd />

            {/* Table of Contents (would be generated from H2/H3) */}
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-4">Table of Contents</h3>
              <p className="text-gray-500 text-sm">Auto-generated TOC coming soon</p>
            </div>

            {/* Ad */}
            <div className="bg-gray-100 border border-gray-200 rounded p-4 text-center min-h-[250px] flex items-center justify-center">
              <span className="text-gray-400">Ad Space</span>
            </div>
          </aside>
        </div>
      </article>

      {/* Bottom Ad */}
      <div className="container-custom pb-8">
        <LeaderboardAd />
      </div>
    </div>
  );
}

