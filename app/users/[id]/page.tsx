import { fetchUserPosts } from '@/lib/api';
import { Post, User } from '@/types';
import { UserPosts } from './UserPosts';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getUserPosts(userId: number): Promise<Post[]> {
  try {
    const posts = await fetchUserPosts(userId);
    return posts;
  } catch {
    return [];
  }
}

async function getUser(userId: number): Promise<User | null> {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    if (!response.ok) return null;
    return response.json();
  } catch {
    return null;
  }
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const userId = parseInt(id, 10);
  
  const [posts, user] = await Promise.all([
    getUserPosts(userId),
    getUser(userId)
  ]);

  if (!user) {
    return (
      <div className="min-h-screen p-8">
        <p className="text-red-500">User not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <UserPosts initialPosts={posts} user={user} />
    </div>
  );
}