'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Post, User } from '@/types';
import { useAppStore } from '@/store';
import { PostCard } from '@/components/PostCard';
import { PostForm } from '@/components/PostForm';
import { Pagination } from '@/components/Pagination';
import { Loading } from '@/components/Loading';
import { ErrorDisplay } from '@/components/ErrorDisplay';

interface UserPostsProps {
  initialPosts: Post[];
  user: User;
}

export function UserPosts({ initialPosts, user }: UserPostsProps) {
  const posts = useAppStore((state) => state.posts);
  const localPosts = useAppStore((state) => state.localPosts);
  const postsLoading = useAppStore((state) => state.postsLoading);
  const postsError = useAppStore((state) => state.postsError);
  const currentPage = useAppStore((state) => state.currentPage);
  const postsPerPage = useAppStore((state) => state.postsPerPage);
  const setPosts = useAppStore((state) => state.setPosts);
  const setPostsLoading = useAppStore((state) => state.setPostsLoading);
  const setPostsError = useAppStore((state) => state.setPostsError);
  const setCurrentPage = useAppStore((state) => state.setCurrentPage);

  useEffect(() => {
    if (initialPosts.length > 0) {
      setPosts(initialPosts);
    }
  }, [initialPosts, setPosts]);

  useEffect(() => {
    return () => {
      setCurrentPage(1);
    };
  }, [setCurrentPage]);

  const allPosts = useMemo(() => {
    return [...posts, ...localPosts];
  }, [posts, localPosts]);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * postsPerPage;
    return allPosts.slice(start, start + postsPerPage);
  }, [allPosts, currentPage, postsPerPage]);

  if (postsLoading) {
    return <Loading message="Loading posts..." />;
  }

  if (postsError) {
    return <ErrorDisplay message={postsError} />;
  }

  return (
    <div>
      <Link
        href="/"
        className="text-blue-500 hover:underline mb-4 inline-block"
      >
        ← Back to Users
      </Link>
      
      <h1 className="text-2xl font-bold mb-2">{user.name}'s Posts</h1>
      <p className="text-gray-600 mb-6">{user.email}</p>

      <PostForm userId={user.id} />

      {paginatedPosts.length === 0 ? (
        <p className="text-gray-500">No posts found</p>
      ) : (
        <>
          <div className="space-y-4">
            {paginatedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination totalItems={allPosts.length} />
        </>
      )}
    </div>
  );
}