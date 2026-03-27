import { create } from 'zustand';
import { User, Post } from '../types';

interface AppState {
  users: User[];
  posts: Post[];
  localPosts: Post[];
  usersLoading: boolean;
  postsLoading: boolean;
  usersError: string | null;
  postsError: string | null;
  searchQuery: string;
  currentPage: number;
  usersPage: number;
  postsPerPage: number;
  usersPerPage: number;
  
  setUsers: (users: User[]) => void;
  setPosts: (posts: Post[]) => void;
  addLocalPost: (post: Post) => void;
  setUsersLoading: (loading: boolean) => void;
  setPostsLoading: (loading: boolean) => void;
  setUsersError: (error: string | null) => void;
  setPostsError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  setUsersPage: (page: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  users: [],
  posts: [],
  localPosts: [],
  usersLoading: false,
  postsLoading: false,
  usersError: null,
  postsError: null,
  searchQuery: '',
  currentPage: 1,
  usersPage: 1,
  postsPerPage: 10,
  usersPerPage: 6,

  setUsers: (users) => set({ users }),
  setPosts: (posts) => set({ posts }),
  addLocalPost: (post) => set((state) => ({ localPosts: [post, ...state.localPosts] })),
  setUsersLoading: (usersLoading) => set({ usersLoading }),
  setPostsLoading: (postsLoading) => set({ postsLoading }),
  setUsersError: (usersError) => set({ usersError }),
  setPostsError: (postsError) => set({ postsError }),
  setSearchQuery: (searchQuery) => set({ searchQuery, usersPage: 1 }),
  setCurrentPage: (currentPage) => set({ currentPage }),
  setUsersPage: (usersPage) => set({ usersPage }),
}));
