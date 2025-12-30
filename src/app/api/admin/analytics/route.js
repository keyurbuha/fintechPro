import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    // Get total views
    const viewsResult = await Post.aggregate([
      { $group: { _id: null, total: { $sum: '$viewsCount' } } },
    ]);
    const totalViews = viewsResult[0]?.total || 0;

    // Get top posts
    const topPosts = await Post.find({ status: 'published' })
      .sort({ viewsCount: -1 })
      .limit(10)
      .select('title slug viewsCount')
      .lean();

    // Calculate average read time
    const avgReadTimeResult = await Post.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: null, avg: { $avg: '$readTime' } } },
    ]);
    const avgReadTime = Math.round(avgReadTimeResult[0]?.avg || 0);

    return NextResponse.json({
      totalViews,
      uniqueVisitors: Math.round(totalViews * 0.6), // Estimate
      avgReadTime,
      topPosts,
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}

