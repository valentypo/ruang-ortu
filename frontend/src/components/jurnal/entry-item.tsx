import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

type Entry = {
  _id: string;
  date: Date;
  age: string;
  height: Number;
  weight: Number;
  content: string;
};

type EntryItemProps = {
  entry: Entry;
  index: number;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export function EntryItem({ entry, index, onEdit, onDelete }: EntryItemProps) {
  return (
    <motion.div
      key={entry._id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="relative group"
    >
      {/* Horizontal Line Guide */}
      <div className="border-b border-(--border) py-6 hover:bg-(--surface-2)/30 transition-colors duration-200 rounded-lg px-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            {/* Date Header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-(--brand) text-(--brand-contrast) px-3 py-1 rounded-md text-xs font-bold">
                {new Date(entry.date).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </div>
              <h3 className="text-lg font-bold text-(--text-1) font-mono">
                {entry.age}
              </h3>
            </div>

            {/* Stats in inline format */}
            <div className="flex gap-4 text-sm">
              <span className="text-(--text-2) font-mono">
                <span className="text-(--text-3)">Tinggi:</span>{" "}
                <span className="font-bold text-(--brand)">{entry.height.toString()} cm</span>
              </span>
              <span className="text-(--text-2) font-mono">
                <span className="text-(--text-3)">Berat:</span>{" "}
                <span className="font-bold text-(--brand)">{entry.weight.toString()} kg</span>
              </span>
            </div>

            {/* Content */}
            <p className="text-sm text-(--text-2) bg-(--surface-3) leading-relaxed font-mono pl-2 border-l-2 border-(--brand-light)">
              {entry.content}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex sm:flex-row flex-col gap-2 flex-shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(entry._id)}
              className="p-2 rounded-lg bg-(--brand-light) text-(--brand) hover:bg-(--brand) hover:text-(--brand-contrast) transition-colors"
            >
              <Pencil size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(entry._id)}
              className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition-colors"
            >
              <Trash2 size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}