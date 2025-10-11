import { Heart, MessageSquare, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CommentSection } from "./comment-section";

interface PostCardProps {
  post: any;
  user: any;
  isLiked: boolean;
  showComments: boolean;
  comments: any[];
  commentsCount: number;
  newComment: string;
  onLike: () => void;
  onDelete: () => void;
  onToggleComments: () => void;
  onCommentChange: (value: string) => void;
  onAddComment: () => void;
  onDeleteComment: (commentId: string) => void;
}

export const PostCard = ({
  post,
  user,
  isLiked,
  showComments,
  comments,
  commentsCount,
  newComment,
  onLike,
  onDelete,
  onToggleComments,
  onCommentChange,
  onAddComment,
  onDeleteComment,
}: PostCardProps) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="relative bg-(--surface-1) border-2 border-(--border) rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-md hover:shadow-xl hover:border-(--brand-light) transition-all space-y-4 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-20 md:w-24 h-20 md:h-24 bg-(--brand-light) opacity-20 blur-2xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 md:w-32 h-24 md:h-32 bg-(--accent-2) opacity-10 blur-3xl rounded-full pointer-events-none" />

      {/* User Info + Delete */}
      <div className="flex justify-between items-start relative z-10 gap-3">
        <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-(--brand) flex items-center justify-center text-(--brand-contrast) font-bold text-xs md:text-sm shadow-lg flex-shrink-0">
            {(post.userId?.username || "U").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-(--text-1) text-base md:text-lg truncate">
              {post.userId?.username || "Unknown"}
            </p>
            <p className="text-xs text-(--text-3)">Berbagi pengalaman</p>
          </div>
        </div>
        {user && user._id === post.userId?._id && (
          <motion.button
            whileHover={{ rotate: 10, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onDelete}
            className="text-(--text-3) hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full flex-shrink-0"
            aria-label="Hapus postingan"
          >
            <Trash2 size={16} className="md:w-[18px] md:h-[18px]" />
          </motion.button>
        )}
      </div>

      {/* Post Content */}
      {post.images && (
        <div className="relative z-10 mt-2 rounded-xl overflow-hidden border border-(--border)">
          <img
            src={post.images}
            alt="Post image"
            className="w-full max-w-full max-h-[500px] object-contain rounded-xl"
          />
        </div>
      )}
      <div className="relative z-10">
        <p className="text-(--text-2) leading-relaxed text-sm md:text-base break-words">
          {post.content}
        </p>
      </div>

      {/* Like + Comment Buttons */}
      <div className="flex flex-wrap items-center gap-3 md:gap-6 border-t-2 border-(--border) pt-4 text-xs md:text-sm relative z-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={onLike}
          className={`flex items-center gap-2 transition font-semibold px-3 md:px-4 py-2 rounded-full ${
            isLiked
              ? "bg-red-50 text-red-500"
              : "bg-(--surface-2) text-(--text-2) hover:bg-red-50 hover:text-red-500"
          }`}
        >
          <Heart
            size={18}
            className="md:w-5 md:h-5"
            fill={isLiked ? "currentColor" : "none"}
          />
          <span>{post.likes?.length || 0} Suka</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={onToggleComments}
          className="flex items-center gap-2 text-(--text-2) hover:text-(--brand) hover:bg-(--hover-bg) transition px-3 md:px-4 py-2 rounded-full bg-(--surface-2) font-semibold"
        >
          <MessageSquare size={18} className="md:w-5 md:h-5" />
          <span>{commentsCount} Komentar</span>
        </motion.button>
      </div>

      {/* Comments Section */}
      <AnimatePresence initial={false}>
        {showComments && (
          <CommentSection
            comments={comments}
            user={user}
            newComment={newComment}
            onCommentChange={onCommentChange}
            onAddComment={onAddComment}
            onDeleteComment={onDeleteComment}
          />
        )}
      </AnimatePresence>
    </motion.article>
  );
};
