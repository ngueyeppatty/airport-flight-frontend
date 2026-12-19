import { useEffect, useState } from "react";

export default function usePagination(items, resetKey = "", pageSize = 10) {
  const [page, setPage] = useState(1);

  // When a filter changes, go back to page 1
  useEffect(() => {
    setPage(1);
  }, [resetKey]);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(page, totalPages); // if you delete the last row of a page, step back safely
  const startIndex = (current - 1) * pageSize;
  const pageItems = items.slice(startIndex, startIndex + pageSize);

  return { pageItems, page: current, setPage, totalPages, startIndex, total: items.length, pageSize };
}