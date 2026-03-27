'use client';

import { useAppStore } from '../store';
import { Button } from './ui/button';

interface PaginationProps {
  totalItems: number;
}

export function Pagination({ totalItems }: PaginationProps) {
  const currentPage = useAppStore((state) => state.currentPage);
  const postsPerPage = useAppStore((state) => state.postsPerPage);
  const setCurrentPage = useAppStore((state) => state.setCurrentPage);

  const totalPages = Math.ceil(totalItems / postsPerPage);

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-4">
      <Button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </Button>
      <span className="px-3 py-2 text-sm">
        Page {currentPage} of {totalPages}
      </span>
      <Button
      className=' bg-black text-white rounded-lg'
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </Button>
    </div>
  );
}
