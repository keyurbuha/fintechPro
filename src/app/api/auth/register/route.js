import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Author from '@/models/Author';
import { hashPassword, generateToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();

    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if author exists
    const existing = await Author.findOne({ email: email.toLowerCase() });

    if (existing) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = hashPassword(password);

    // Create author
    const author = await Author.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'author', // Default role
    });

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
      },
    }, { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
}

