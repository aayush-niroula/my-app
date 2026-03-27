'use client';

import { useEffect, useMemo } from 'react';
import { User } from '../types';
import { useAppStore } from '../store';
import { UserCard } from '../components/UserCard';
import { SearchBar } from '../components/SearchBar';
import { UsersPagination } from '../components/UsersPagination';
import { Loading } from '../components/Loading';
import { ErrorDisplay } from '../components/ErrorDisplay';

interface UserListProps {
  initialUsers: User[];
}

export function UserList({ initialUsers }: UserListProps) {
  const users = useAppStore((state) => state.users);
  const usersLoading = useAppStore((state) => state.usersLoading);
  const usersError = useAppStore((state) => state.usersError);
  const searchQuery = useAppStore((state) => state.searchQuery);
  const usersPage = useAppStore((state) => state.usersPage);
  const usersPerPage = useAppStore((state) => state.usersPerPage);
  const setUsers = useAppStore((state) => state.setUsers);

  useEffect(() => {
    if (initialUsers.length > 0) {
      setUsers(initialUsers);
    }
  }, [initialUsers, setUsers]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery) return users;
    const query = searchQuery.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
  }, [users, searchQuery]);

  const paginatedUsers = useMemo(() => {
    const start = (usersPage - 1) * usersPerPage;
    return filteredUsers.slice(start, start + usersPerPage);
  }, [filteredUsers, usersPage, usersPerPage]);

  if (usersLoading) {
    return <Loading message="Loading users..." />;
  }

  if (usersError) {
    return <ErrorDisplay message={usersError} />;
  }

  return (
    <div>
      <div className="mb-6">
        <SearchBar />
      </div>
      {filteredUsers.length === 0 ? (
        <p className="text-muted-foreground">No users found</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
          <UsersPagination totalItems={filteredUsers.length} />
        </>
      )}
    </div>
  );
}