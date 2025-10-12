import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-(--surface) border-2 border-dashed border-(--border) rounded-2xl p-12 text-center"
    >
      <BookOpen className="w-16 h-16 text-(--muted) mx-auto mb-4" />
      <p className="text-lg font-semibold text-(--text-2) mb-2">
        Belum ada catatan
      </p>
      <p className="text-sm text-(--text-3)">
        Mulai catat perkembangan anak Anda dengan menambahkan entri pertama
      </p>
    </motion.div>
  );
}