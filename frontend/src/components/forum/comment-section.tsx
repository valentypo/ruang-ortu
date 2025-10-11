import { Send, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

interface CommentSectionProps {
  comments: any[];
  user: any;
  newComment: string;
  onCommentChange: (value: string) => void;
  onAddComment: () => void;
  onDeleteComment: (commentId: string) => void;
}

export const CommentSection = ({
  comments,
  user,
  newComment,
  onCommentChange,
  onAddComment,
  onDeleteComment,
}: CommentSectionProps) => {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-3 border-t-2 border-(--border) pt-4 relative z-10"
    >
      {comments.map((c: any) => (
        <motion.div
          key={c._id}
          layout
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="flex gap-2 md:gap-3 items-start bg-(--surface-1) rounded-xl md:rounded-2xl p-3 md:p-4 border border-(--border) shadow-sm"
        >
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-(--accent-2) flex items-center justify-center text-(--brand-contrast) font-bold text-xs flex-shrink-0">
            {(c.userId?.username || "U").charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs md:text-sm break-words">
              <span className="font-bold text-(--text-1)">
                {c.userId?.username || "User"}
              </span>
              <span className="text-(--text-2) ml-2">{c.content}</span>
            </p>
          </div>
          {user && user._id === c.userId?._id && (
            <motion.button
              whileHover={{ rotate: 15, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDeleteComment(c._id)}
              className="text-(--text-3) hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-full flex-shrink-0"
            >
              <Trash2 size={12} className="md:w-[14px] md:h-[14px]" />
            </motion.button>
          )}
        </motion.div>
      ))}

      {/* Add Comment */}
      <div className="flex items-center gap-2 mt-3">
        <input
          type="text"
          placeholder="Tulis komentar Anda..."
          value={newComment}
          onChange={(e) => onCommentChange(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              onAddComment();
            }
          }}
          className="border-2 border-(--border) rounded-xl p-2.5 md:p-3 w-full text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-(--brand) focus:border-(--brand) transition-all bg-(--surface-1)"
        />
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={onAddComment}
          className="p-2.5 md:p-3 bg-(--brand) text-(--brand-contrast) rounded-xl hover:bg-(--hover-brand) shadow-lg flex-shrink-0"
          aria-label="Kirim komentar"
        >
          <Send size={16} className="md:w-[18px] md:h-[18px]" />
        </motion.button>
      </div>
    </motion.div>
  );
};