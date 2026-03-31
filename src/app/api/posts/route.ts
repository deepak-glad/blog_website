import { NextResponse } from 'next/server';
import { getPosts, savePost } from '@/lib/data';

export async function GET() {
  try {
    const posts = await getPosts();
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newPost = await request.json();
    const savedPost = await savePost(newPost);
    return NextResponse.json(savedPost, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save post' }, { status: 500 });
  }
}
