import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Author from '@/models/Author';
import { comparePassword, generateToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();

    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find author
    const author = await Author.findOne({ email: email.toLowerCase() });

    if (!author || !author.isActive) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password
    const isValid = comparePassword(password, author.password);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Generate token
    const token = generateToken({
      id: author._id.toString(),
      email: author.email,
      role: author.role,
      name: author.name,
    });

    return NextResponse.json({
      token,
      user: {
        id: author._id,
        name: author.name,
        email: author.email,
        role: author.role,
        photo: author.photo,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}

