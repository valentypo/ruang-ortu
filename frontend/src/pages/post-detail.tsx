import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, MessageCircle, Image, Loader2, ArrowLeft } from "lucide-react";
import api from "../../api/api";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);

    const fetchData = async () => {
      try {
        // Fetch user, post, and comments concurrently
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
          <p className="text-lg font-semibold text-(--text-1)">Post tidak ditemukan</p>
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
          onClick={() => navigate('/forum')}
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
              <p className="text-sm text-(--text-3)">Post author</p>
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
                className="w-full h-auto object-cover transition-transform duration-300"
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
              <MessageCircle className="w-5 h-5 text-(--brand)" strokeWidth={2} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-(--text-1)">Comments</h3>
              <p className="text-sm text-(--text-3)">
                {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
              </p>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.length > 0 ? (
              comments.map((c: any, index: number) => (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.08, duration: 0.3 }}
                  whileHover={{ x: 4 }}
                  className="bg-(--surface-2) border border-(--border) rounded-2xl p-5 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    {c.userId?.picture ? (
                      <img
                        src={c.userId.picture}
                        alt={c.userId.username}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border-2 border-(--border) flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-(--brand-light) flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-(--brand)" strokeWidth={2} />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-(--text-1) mb-1">
                        {c.userId?.username}
                      </p>
                      <p className="text-base text-(--text-2) break-words">
                        {c.content}
                      </p>
                    </div>
                  </div>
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
                  <MessageCircle className="w-8 h-8 text-(--muted)" strokeWidth={1.5} />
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