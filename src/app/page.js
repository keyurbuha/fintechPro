import Link from 'next/link';
import BlogCard from '@/components/BlogCard';
import Newsletter from '@/components/Newsletter';
import { LeaderboardAd, SidebarAd } from '@/components/AdUnit';
import { TrendingUp, Laptop, DollarSign, Briefcase } from 'lucide-react';

// This would fetch real data in production
async function getLatestPosts() {
  // Simulated data - replace with actual API call
  return [];
}

async function getPopularPosts() {
  // Simulated data - replace with actual API call
  return [];
}

export default async function HomePage() {
  const latestPosts = await getLatestPosts();
  const popularPosts = await getPopularPosts();

  const categories = [
    {
      name: 'Tech Career Finance',
      icon: Laptop,
      description: 'Navigate your tech career finances',
      href: '/blog?category=career',
      color: 'bg-blue-500',
    },
    {
      name: 'Investment & Wealth',
      icon: TrendingUp,
      description: 'Grow your wealth intelligently',
      href: '/blog?category=investing',
      color: 'bg-green-500',
    },
    {
      name: 'Tech Tools & Software',
      icon: DollarSign,
      description: 'Best financial tools reviewed',
      href: '/blog?category=tech-reviews',
      color: 'bg-purple-500',
    },
    {
      name: 'Side Hustles',
      icon: Briefcase,
      description: 'Build passive income streams',
      href: '/blog?category=side-hustles',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="container-custom py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Smart Finance for Tech Professionals
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Expert advice on personal finance, investing, and career growth tailored for tech workers in the US, UK, Canada, and Australia
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/blog" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Explore Articles
              </Link>
              <Link href="/tools" className="btn-outline border-white text-white hover:bg-white/10">
                Free Tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Top Ad */}
      <div className="container-custom mt-8">
        <LeaderboardAd />
      </div>

      {/* Categories Grid */}
      <section className="container-custom py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Explore Our Content</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href={category.href}
                className="group bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className={`${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600">
                  {category.name}
                </h3>
                <p className="text-gray-600">{category.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="container-custom py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Latest Articles</h2>
          <Link href="/blog" className="text-primary-600 hover:text-primary-700 font-semibold">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.length > 0 ? (
            latestPosts.map((post) => <BlogCard key={post._id} post={post} />)
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No articles yet. Start creating content in the admin panel!</p>
              <Link href="/admin" className="btn-primary mt-4 inline-block">
                Go to Admin Panel
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="container-custom py-16">
        <Newsletter />
      </section>

      {/* Popular Posts */}
      {popularPosts.length > 0 && (
        <section className="container-custom py-16">
          <h2 className="text-3xl font-bold mb-8">Popular Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularPosts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Bottom Ad */}
      <div className="container-custom mb-8">
        <LeaderboardAd />
      </div>
    </div>
  );
}

