import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';
import Comment from '@/models/Comment';
import Subscriber from '@/models/Subscriber';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const [
      totalPosts,
      publishedPosts,
      draftPosts,
      totalComments,
      totalSubscribers,
      viewsResult,
    ] = await Promise.all([
      Post.countDocuments(),
      Post.countDocuments({ status: 'published' }),
      Post.countDocuments({ status: 'draft' }),
      Comment.countDocuments({ status: 'approved' }),
      Subscriber.countDocuments({ status: 'active' }),
      Post.aggregate([
        { $group: { _id: null, total: { $sum: '$viewsCount' } } },
      ]),
    ]);

    const totalViews = viewsResult[0]?.total || 0;

    return NextResponse.json({
      totalPosts,
      publishedPosts,
      draftPosts,
      totalViews,
      totalComments,
      totalSubscribers,
    });
  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}

