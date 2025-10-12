import { Heart, MessageSquare, MoreVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CommentSection } from "./comment-section";
import { ConfirmDialog } from "../confirm-dialog";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";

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
  //comments,
  commentsCount,
  newComment,
  onLike,
  onDelete,
  onToggleComments,
  onCommentChange,
  onAddComment,
}: //onDeleteComment,
PostCardProps) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="relative bg-(--surface-1) border-2 border-(--border) rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-md hover:shadow-xl hover:border-(--brand-light) transition-all space-y-4 overflow-visible"
    >
      <Link to={`/post/${post._id}`} className="absolute inset-0 z-10" />
      {/* User Info + Menu */}
      <div className="flex justify-between items-start relative z-15 gap-3">
        <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-(--brand) overflow-hidden relative flex-shrink-0">
            {!imgError && post.userId?.picture ? (
              <img
                src={post.userId?.picture}
                alt={post.userId?.username}
                className="absolute inset-0 w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="flex items-center justify-center w-full h-full text-(--brand-contrast) font-bold text-xs md:text-sm">
                {(post.userId?.username || "U").charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-bold text-(--text-1) text-base md:text-lg truncate">
              {post.userId?.username || "Unknown"}
            </p>
            {post.createdAt && (
              <p className="text-xs text-(--text-3)">
                {new Date(post.createdAt).toLocaleString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })}
                {"  "}
                WIB |{"  "}
                {formatDistanceToNow(new Date(post.createdAt), {
                  addSuffix: true,
                  locale: id,
                })}
              </p>
            )}
          </div>
        </div>

        {user && user._id === post.userId?._id && (
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowMenu(!showMenu)}
              className="text-(--text-3) p-2 rounded-full hover:bg-(--hover-bg) transition-colors"
            >
              <MoreVertical size={16} />
            </motion.button>

            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 bg-white border border-(--border) rounded-xl shadow-lg z-50
                     w-32 sm:w-36"
                >
                  <button
                    onClick={() => {
                      setShowDeleteDialog(true);
                      setShowMenu(false);
                    }}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-(--text-1) hover:bg-red-50 hover:text-red-500 rounded-xl text-left font-semibold transition-colors whitespace-nowrap text-sm sm:text-base"
                  >
                    Hapus Post
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Post Image */}
      {post.images && (
        <div className="relative mt-2 rounded-xl overflow-hidden border border-(--border)">
          <img
            src={post.images}
            alt="Post image"
            className="w-full max-w-full max-h-[500px] object-contain rounded-xl"
          />
        </div>
      )}

      {/* Post Content */}
      <div className="relative z-9">
        <p className="text-(--text-2) leading-relaxed text-sm md:text-base break-words whitespace-pre-line">
          {post.content}
        </p>
      </div>

      {/* Like + Comment Buttons */}
      <div className="flex flex-wrap items-center gap-3 md:gap-6 border-t-2 border-(--border) pt-4 text-xs md:text-sm relative z-20">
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
            // comments={comments}
            // user={user}
            newComment={newComment}
            onCommentChange={onCommentChange}
            onAddComment={onAddComment}
            //onDeleteComment={onDeleteComment}
          />
        )}
      </AnimatePresence>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={showDeleteDialog}
        onCancel={() => setShowDeleteDialog(false)}
        onConfirm={() => {
          onDelete();
          setShowDeleteDialog(false);
        }}
        title="Hapus Post"
        message="Apakah kamu yakin ingin menghapus post ini?"
      />
    </motion.article>
  );
};
