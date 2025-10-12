import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  MessageCircle,
  Image,
  Loader2,
  ArrowLeft,
  Clock,
  MoreVertical,
} from "lucide-react";
import api from "../../api/api";
import { formatDistanceToNow } from "date-fns";
import { id as localeID } from "date-fns/locale";
import { ConfirmDialog } from "../components/confirm-dialog";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMenuFor, setShowMenuFor] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedCommentId, setSelectedCommentId] = useState<string | null>(
    null
  );

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchData = async () => {
      try {
        const [userRes, postRes, commentsRes] = await Promise.all([
          api.get(`${backendURL}/api/auth/profile`, { withCredentials: true }),
          api.get(`${backendURL}/api/post/${id}`),
          api.get(`${backendURL}/api/comment/${id}`),
        ]);

        setUser(userRes.data.user);
        setPost(postRes.data.post);
        setComments(commentsRes.data.comments || []);
      } catch (err) {
        console.log("Error fetching data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleDeleteComment = async (commentId: string) => {
    try {
      await api.delete(`${backendURL}/api/comment/${commentId}`, {
        withCredentials: true,
      });
      const res = await api.get(`${backendURL}/api/comment/${id}`);
      setComments(res.data.comments || []);
    } catch (err) {
      console.log("Error deleting comment", err);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-(--bg)">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          >
            <Loader2 className="w-12 h-12 text-(--brand) mx-auto mb-4" />
          </motion.div>
          <p className="text-base font-medium text-(--text-2)">Memuat...</p>
        </motion.div>
      </div>
    );

  if (!post)
    return (
      <div className="flex justify-center items-center min-h-screen bg-(--bg)">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center bg-(--surface) border border-(--border) rounded-2xl p-8 shadow-lg"
        >
          <div className="w-16 h-16 rounded-full bg-(--brand-light) flex items-center justify-center mx-auto mb-4">
            <Image className="w-8 h-8 text-(--brand)" />
          </div>
          <p className="text-lg font-semibold text-(--text-1)">
            Post tidak ditemukan
          </p>
        </motion.div>
      </div>
    );

  return (
    <div className="min-h-screen bg-(--bg) pt-8 pb-20 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto space-y-6"
      >
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/forum")}
          className="flex items-center gap-2 bg-(--surface) hover:bg-(--hover-surface) text-(--text-1) border border-(--border) px-4 py-2.5 rounded-xl transition-all duration-200 font-medium shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={2} />
          Back to Forum
        </motion.button>

        {/* Post Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="bg-(--surface) border border-(--border) rounded-3xl overflow-hidden shadow-lg"
        >
          {/* Post Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="p-6 border-b border-(--border) flex items-center gap-4"
          >
            {post.userId?.picture ? (
              <img
                src={post.userId.picture}
                alt={post.userId.username}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border-2 border-(--border) flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-(--brand-light) flex items-center justify-center flex-shrink-0">
                <User className="w-6 h-6 text-(--brand)" strokeWidth={2} />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h2 className="font-bold text-xl text-(--text-1) truncate">
                {post.userId?.username}
              </h2>
              <p className="text-sm text-(--text-3)">Pembuat postingan</p>
            </div>
            {/* Time Ago */}
            <div className="flex items-center gap-1 text-(--text-3) text-sm">
              <Clock className="w-4 h-4" />
              <span>
                {formatDistanceToNow(new Date(post.createdAt), {
                  addSuffix: true,
                  locale: localeID,
                })}
              </span>
            </div>
          </motion.div>

          {/* Post Image */}
          {post.images && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden bg-(--surface-2)"
            >
              <img
                src={post.images}
                alt="post"
                className="w-full max-w-full max-h-[500px] object-contain transition-transform duration-300"
              />
            </motion.div>
          )}

          {/* Post Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-6"
          >
            <p className="text-base leading-relaxed text-(--text-1) whitespace-pre-wrap">
              {post.content}
            </p>
          </motion.div>
        </motion.div>

        {/* Comments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="bg-(--surface) border border-(--border) rounded-3xl p-6 shadow-lg"
        >
          {/* Comments Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-(--brand-light) flex items-center justify-center">
              <MessageCircle
                className="w-5 h-5 text-(--brand)"
                strokeWidth={2}
              />
            </div>
            <div>
              <h3 className="font-bold text-xl text-(--text-1)">Comments</h3>
              <p className="text-sm text-(--text-3)">
                {comments.length}{" "}
                {comments.length === 1 ? "comment" : "comments"}
              </p>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-5">
            {comments.length > 0 ? (
              comments.map((c: any, index: number) => (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.08, duration: 0.3 }}
                  whileHover={{ x: 4 }}
                  className="bg-(--surface-2) border border-(--border) rounded-2xl p-5 transition-all duration-300 relative"
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    {c.userId?.picture ? (
                      <img
                        src={c.userId.picture}
                        alt={c.userId.username}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-(--border) flex-shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-(--brand-light) flex items-center justify-center flex-shrink-0">
                        <User
                          className="w-4 h-4 text-(--brand)"
                          strokeWidth={2}
                        />
                      </div>
                    )}

                    {/* Comment Body */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-sm text-(--text-1)">
                            {c.userId?.username}
                          </p>
                          <p className="text-xs text-(--text-3) mb-2">
                            {new Date(c.createdAt).toLocaleDateString("id-ID", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}{" "}
                            {new Date(c.createdAt).toLocaleTimeString("id-ID", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}{" "}
                            WIB |{" "}
                            {formatDistanceToNow(new Date(c.createdAt), {
                              addSuffix: true,
                              locale: localeID,
                            })}
                          </p>
                        </div>

                        {user && user._id === c.userId?._id && (
                          <div className="relative">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() =>
                                setShowMenuFor(
                                  showMenuFor === c._id ? null : c._id
                                )
                              }
                              className="text-(--text-3) p-1 rounded-full hover:bg-(--hover-bg) transition-colors"
                            >
                              <MoreVertical size={16} />
                            </motion.button>

                            <AnimatePresence>
                              {showMenuFor === c._id && (
                                <motion.div
                                  initial={{ opacity: 0, y: -10, scale: 0.9 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute right-0 top-full mt-2 bg-white border border-(--border) rounded-xl shadow-lg z-50 w-36"
                                >
                                  <button
                                    onClick={() => {
                                      setSelectedCommentId(c._id);
                                      setShowDeleteDialog(true);
                                      setShowMenuFor(null);
                                    }}
                                    className="w-full px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl text-left font-semibold transition-colors text-sm"
                                  >
                                    Hapus komentar
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>

                      {/* Comment content */}
                      <p className="text-sm text-(--text-2) break-words leading-relaxed">
                        {c.content}
                      </p>
                    </div>
                  </div>
                  <ConfirmDialog
                    open={showDeleteDialog}
                    onCancel={() => setShowDeleteDialog(false)}
                    onConfirm={() => {
                      if (selectedCommentId)
                        handleDeleteComment(selectedCommentId);
                      setShowDeleteDialog(false);
                    }}
                    title="Hapus Komentar"
                    message="Apakah kamu yakin ingin menghapus komentar ini?"
                    confirmText="Hapus"
                    cancelText="Batal"
                  />
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-(--surface-2) border-2 border-(--border) flex items-center justify-center mx-auto mb-4">
                  <MessageCircle
                    className="w-8 h-8 text-(--muted)"
                    strokeWidth={1.5}
                  />
                </div>
                <p className="text-base text-(--text-3) font-medium">
                  Belum ada komentar
                </p>
                <p className="text-sm text-(--muted) mt-1">
                  Jadilah yang pertama berkomentar!
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
