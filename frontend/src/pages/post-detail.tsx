import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../api/api";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

  if (loading) return <p>Memuat...</p>;
  if (!post) return <p>Post tidak ditemukan</p>;

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-4">
      <h2 className="font-bold text-xl">{post.userId?.username}</h2>
      {post.images && (
        <img src={post.images} alt="post" className="w-full rounded-lg" />
      )}
      <p>{post.content}</p>

      <div className="mt-4">
        <h3 className="font-semibold text-lg">Comments</h3>
        {comments.length > 0 ? (
          comments.map((c: any) => (
            <div key={c._id} className="border-b py-2">
              <span className="font-bold">{c.userId?.username}: </span>
              {c.content}
            </div>
          ))
        ) : (
          <p className="text-(--text-3)">Belum ada komentar</p>
        )}
      </div>
    </div>
  );
}
