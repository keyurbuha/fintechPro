import BlogCard from '@/components/BlogCard';
import Pagination from '@/components/Pagination';
import { LeaderboardAd, SidebarAd } from '@/components/AdUnit';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import Category from '@/models/Category';

async function getPosts(page = 1, category = null) {
  await connectDB();
  const limit = 12;
  const skip = (page - 1) * limit;

  const query = { status: 'published' };
  if (category) {
    const cat = await Category.findOne({ slug: category });
    if (cat) {
      query.categories = cat._id;
    }
  }

  const posts = await Post.find(query)
    .sort({ publishedAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('author', 'name photo')
    .populate('categories', 'name slug')
    .lean();

  const total = await Post.countDocuments(query);

  return {
    posts: JSON.parse(JSON.stringify(posts)),
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  };
}

async function getCategories() {
  await connectDB();
  const categories = await Category.find().sort({ order: 1 }).lean();
  return JSON.parse(JSON.stringify(categories));
}

export const metadata = {
  title: 'Blog - Latest Finance & Tech Articles',
  description: 'Browse our latest articles on personal finance, investing, tech careers, and financial tools.',
};

export default async function BlogPage({ searchParams }) {
  const page = parseInt(searchParams.page) || 1;
  const categorySlug = searchParams.category || null;

  const { posts, totalPages, currentPage } = await getPosts(page, categorySlug);
  const categories = await getCategories();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Top Ad */}
      <div className="container-custom pt-8">
        <LeaderboardAd />
      </div>

      {/* Page Header */}
      <div className="container-custom py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          {categorySlug ? `${categorySlug.replace('-', ' ')} Articles` : 'Latest Articles'}
        </h1>
        <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
          Explore expert insights on finance, investing, tech careers, and more
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="container-custom mb-8">
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="/blog"
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              !categorySlug
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All Posts
          </a>
          {categories.map((cat) => (
            <a
              key={cat._id}
              href={`/blog?category=${cat.slug}`}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                categorySlug === cat.slug
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat.name}
            </a>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Blog Posts */}
          <div className="lg:col-span-2">
            {posts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {posts.map((post) => (
                    <BlogCard key={post._id} post={post} />
                  ))}
                </div>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  basePath={categorySlug ? `/blog?category=${categorySlug}` : '/blog'}
                />
              </>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-gray-500 text-lg">No articles found.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Ad */}
            <SidebarAd />

            {/* Popular Posts Widget */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4">Popular Posts</h3>
              <p className="text-gray-500 text-sm">Coming soon...</p>
            </div>

            {/* Categories Widget */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat._id}>
                    <a
                      href={`/blog?category=${cat.slug}`}
                      className="text-gray-700 hover:text-primary-600 flex justify-between items-center"
                    >
                      <span>{cat.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ad */}
            <div className="sticky top-4">
              <div className="bg-gray-100 border border-gray-200 rounded p-4 text-center min-h-[250px] flex items-center justify-center">
                <span className="text-gray-400">Ad Space</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

