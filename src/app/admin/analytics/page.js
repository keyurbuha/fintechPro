'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, Eye, Users, Clock } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState({
    totalViews: 0,
    uniqueVisitors: 0,
    avgReadTime: 0,
    topPosts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const res = await fetch('/api/admin/analytics', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Track your blog's performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Views</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalViews.toLocaleString()}
              </p>
            </div>
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Unique Visitors</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.uniqueVisitors.toLocaleString()}
              </p>
            </div>
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Avg. Read Time</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.avgReadTime} min
              </p>
            </div>
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Growth</p>
              <p className="text-3xl font-bold text-gray-900">+12%</p>
            </div>
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Top Posts */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Top Performing Posts</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {stats.topPosts && stats.topPosts.length > 0 ? (
            stats.topPosts.map((post, index) => (
              <div key={post._id} className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-2xl font-bold text-gray-300">
                    #{index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{post.title}</h3>
                    <p className="text-sm text-gray-500">{post.viewsCount || 0} views</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-12 text-center text-gray-500">
              <p>No data available yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Integration Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Integrate with Google Analytics
        </h3>
        <p className="text-blue-800 mb-4">
          For detailed analytics, integrate Google Analytics by adding your tracking ID to the .env file.
        </p>
        <code className="bg-blue-100 px-3 py-1 rounded text-sm">
          NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
        </code>
      </div>
    </div>
  );
}

