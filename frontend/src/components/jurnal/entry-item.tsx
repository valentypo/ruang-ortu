import { motion } from "framer-motion";
import { Pencil, Trash2, Clock } from "lucide-react";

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
  const formatDateTime = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleString("id-ID", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      key={entry._id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="relative group"
    >
      <div className="border-b border-(--border) py-4 sm:py-6 px-4 sm:px-6 rounded-lg hover:bg-(--surface-2)/40 transition-colors duration-200 bg-[repeating-linear-gradient(0deg,transparent,transparent_22px,rgba(0,0,0,0.03)_23px)]">
        {/* Date Header */}
        <div className="flex flex-col items-center mb-4">
          <div className="flex items-center w-full gap-2 text-(--text-2)">
            <div className="flex-1 h-[1px] bg-(--text-3)/30" />
            <div className="px-3 py-1 rounded-full bg-(--surface-3) text-(--text-1) font-semibold text-xs sm:text-sm shadow-sm border border-(--border) text-center whitespace-normal leading-snug">
              <Clock size={14} className="inline-block mr-1 text-(--brand)" />
              {formatDateTime(entry.date)}
            </div>
            <div className="flex-1 h-[1px] bg-(--text-3)/30" />
          </div>
        </div>

        {/* Entry Details */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
          <div className="flex-1 space-y-3">
            {/* Age */}
            <h3 className="text-sm sm:text-lg font-semibold font-mono text-(--brand)">
              Usia: {entry.age}
            </h3>

            {/* Height & Weight */}
            <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-mono text-(--text-2)">
              <span>
                <span className="text-(--text-3)">Tinggi:</span>{" "}
                <span className="font-bold text-(--brand)">
                  {entry.height.toString()} cm
                </span>
              </span>
              <span>
                <span className="text-(--text-3)">Berat:</span>{" "}
                <span className="font-bold text-(--brand)">
                  {entry.weight.toString()} kg
                </span>
              </span>
            </div>

            {/* Content */}
            <p className="text-xs sm:text-base text-(--text-2) leading-relaxed bg-(--surface-3)/70 px-3 sm:px-4 py-2 border-l-4 border-(--brand-light) rounded-md whitespace-pre-line shadow-sm">
              {entry.content}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-row sm:flex-col justify-end gap-2 pt-2 sm:pt-0 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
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
