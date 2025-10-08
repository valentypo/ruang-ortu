import { motion } from "framer-motion";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Pencil, Trash2 } from "lucide-react";

interface MilestoneCardProps {
  milestone: any;
  index: number;
  total: number;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export const MilestoneCard = ({
  milestone,
  index,
  total,
  onEdit,
  onDelete,
}: MilestoneCardProps) => (
  <Card className="rounded-xl border border-(--border) bg-gradient-to-br from-(--surface) to-(--brand)/5 shadow-sm hover:shadow-md transition">
    <CardContent className="pt-6">
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-(--brand) ring-2 ring-white shadow-md"></div>
          {index < total - 1 && (
            <div className="w-0.5 h-full bg-(--brand)/20 mt-2 mb-1"></div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-(--foreground)">
                  {milestone.age}
                </span>
                <Badge
                  variant="secondary"
                  className="text-xs bg-(--brand)/10 text-(--brand)"
                >
                  {milestone.status}
                </Badge>
              </div>
              <p className="text-sm text-(--muted)">
                {new Date(milestone.date).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-sm font-medium text-(--foreground)">
                  {milestone.height} cm • {milestone.weight} kg
                </p>
              </div>
              <div className="flex gap-1">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onEdit(milestone.id)}
                  className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-600 transition"
                >
                  <Pencil size={16} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onDelete(milestone.id)}
                  className="p-2 rounded-full bg-red-100 hover:bg-red-200 text-red-600 transition"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </div>
          </div>

          <p className="text-sm mt-2 text-(--foreground) leading-relaxed">
            {milestone.content}
          </p>
        </div>
      </div>
    </CardContent>
  </Card>
);