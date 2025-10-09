import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SmartPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const SmartPagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: SmartPaginationProps) => {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, "...", totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
    }
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap justify-center items-center gap-2 mt-10"
    >
      <motion.button
        whileHover={{ scale: currentPage > 1 ? 1.05 : 1 }}
        whileTap={{ scale: 0.9 }}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border border-(--border)
          transition-all duration-200 bg-(--surface-1) text-(--text-2)
          ${
            currentPage === 1
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-(--hover-bg) hover:text-(--hover-brand) hover:shadow-sm"
          }`}
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Prev</span>
      </motion.button>

      {/* Page Numbers */}
      {pages.map((page, idx) =>
        page === "..." ? (
          <span key={idx} className="px-2 text-(--muted) select-none">...</span>
        ) : (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onPageChange(page as number)}
            className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg text-sm font-medium
              transition-all duration-200 border border-(--border)
              ${
                currentPage === page
                  ? "bg-(--brand) text-(--brand-contrast) shadow-sm"
                  : "bg-(--surface-2) text-(--text-2) hover:bg-(--hover-brand) hover:text-white hover:shadow-md"
              }`}
          >
            {page}
          </motion.button>
        )
      )}

      <motion.button
        whileHover={{ scale: currentPage < totalPages ? 1.05 : 1 }}
        whileTap={{ scale: 0.9 }}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border border-(--border)
          transition-all duration-200 bg-(--surface-1) text-(--text-2)
          ${
            currentPage === totalPages
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-(--hover-bg) hover:text-(--hover-brand) hover:shadow-sm"
          }`}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};