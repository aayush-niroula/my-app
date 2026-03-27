'use client';

import { useAppStore } from '../store';
import { Button } from './ui/button';

interface UsersPaginationProps {
  totalItems: number;
}

export function UsersPagination({ totalItems }: UsersPaginationProps) {
  const usersPage = useAppStore((state) => state.usersPage);
  const usersPerPage = useAppStore((state) => state.usersPerPage);
  const setUsersPage = useAppStore((state) => state.setUsersPage);

  const totalPages = Math.ceil(totalItems / usersPerPage);

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-4">
      <Button
        variant="outline"
        onClick={() => setUsersPage(usersPage - 1)}
        disabled={usersPage === 1}
      >
        Previous
      </Button>
      <span className="px-3 py-2 text-sm">
        Page {usersPage} of {totalPages}
      </span>
      <Button
        variant="outline"
        onClick={() => setUsersPage(usersPage + 1)}
        disabled={usersPage === totalPages}
      >
        Next
      </Button>
    </div>
  );
}
