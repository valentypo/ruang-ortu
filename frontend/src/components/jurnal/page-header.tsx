import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { BookOpen, Plus } from "lucide-react";

type PageHeaderProps = {
  showForm: boolean;
  editingId: string | null;
  onAddNew: () => void;
};

export function PageHeader({ showForm, editingId, onAddNew }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl bg-(--surface) border-2 border-(--border) p-6 shadow-lg"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 text-2xl sm:text-3xl font-bold text-(--text-1)">
            <BookOpen className="text-(--brand)" size={28} />
            Jurnal Tumbuh Kembang
          </h1>
          <p className="mt-2 text-sm sm:text-base text-(--text-3)">
            Catat perkembangan anak dan pantau milestone penting
          </p>
        </div>
        <Button
          onClick={onAddNew}
          className="gap-2 bg-(--brand) text-(--brand-contrast) hover:bg-(--hover-brand) shadow-md px-6 py-3 rounded-xl font-semibold"
        >
          <Plus className="w-5 h-5" />
          <span>
            {showForm && editingId === null ? "Tutup" : "Tambah"}
          </span>
        </Button>
      </div>
    </motion.div>
  );
}