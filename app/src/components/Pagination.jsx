import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

// Builds [1, "...", 4, 5, 6, "...", 20] style lists
function getPages(page, totalPages) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  if (start > 2) pages.push("...");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("...");
  pages.push(totalPages);
  return pages;
}

export default function Pagination({ pg, label }) {
  const { page, setPage, totalPages, startIndex, total, pageSize } = pg;
  const from = total === 0 ? 0 : startIndex + 1;
  const to = Math.min(startIndex + pageSize, total);
  const btn =
    "flex h-8 min-w-8 items-center justify-center rounded-lg border border-slate-200 px-2 text-sm text-slate-600 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
      <p>
        Showing {from} to {to} of {total} {label}
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-1">
          <button className={btn} disabled={page === 1} onClick={() => setPage(1)}><ChevronsLeft size={16} /></button>
          <button className={btn} disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={16} /></button>

          {getPages(page, totalPages).map((p, i) =>
            p === "..." ? (
              <span key={`dots-${i}`} className="px-2">...</span>
            ) : (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`${btn} ${p === page ? "!border-blue-600 !bg-blue-600 font-semibold !text-white" : ""}`}
              >
                {p}
              </button>
            )
          )}

          <button className={btn} disabled={page === totalPages} onClick={() => setPage(page + 1)}><ChevronRight size={16} /></button>
          <button className={btn} disabled={page === totalPages} onClick={() => setPage(totalPages)}><ChevronsRight size={16} /></button>
        </div>
      )}
    </div>
  );
}