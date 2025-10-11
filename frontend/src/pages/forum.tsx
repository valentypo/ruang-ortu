import { useEffect, useState } from "react";
import { MoreVertical, Heart, MessageSquare, Trash2, Send } from "lucide-react";
import { Button } from "../components/ui/button";
import api from "../../api/api";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function ForumPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [newPost, setNewPost] = useState("");
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [comments, setComments] = useState<{ [key: string]: any[] }>({});
  const [newComment, setNewComment] = useState<{ [key: string]: string }>({});

  // Fetch both user n posts
  const fetchData = async () => {
    try {
      const [userRes, postRes] = await Promise.all([
        api.get(`${backendURL}/api/auth/profile`, { withCredentials: true }),
        api.get(`${backendURL}/api/post/all`),
      ]);

      const fetchedUser = userRes.data.user;
      setUser(fetchedUser);
      setPosts(postRes.data.posts);
      setLikedPosts(fetchedUser.likedPosts || []);
    } catch (err) {
      console.log("Error fetching data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreatePost = async () => {
    if (!newPost.trim()) return;
    try {
      await api.post(
        `${backendURL}/api/post/`,
        { content: newPost },
        { withCredentials: true }
      );
      setNewPost("");
      await fetchData();
    } catch (err) {
      console.log("Error creating post", err);
    }
  };

  const handleLike = async (postId: string) => {
    if (!user) return;

    const isLiked = likedPosts.includes(postId);
    const endpoint = isLiked
      ? `${backendURL}/api/post/${postId}/unlike`
      : `${backendURL}/api/post/${postId}/like`;

    setLikedPosts((prev) =>
      isLiked ? prev.filter((id) => id !== postId) : [...prev, postId]
    );

    setPosts((prevPosts) =>
      prevPosts.map((p) =>
        p._id === postId
          ? {
              ...p,
              likes: isLiked
                ? p.likes.filter(
                    (id: string) => String(id) !== String(user._id)
                  )
                : [...p.likes, user._id],
            }
          : p
      )
    );

    try {
      await api.post(endpoint, {}, { withCredentials: true });
    } catch (err) {
      console.log("Error liking/unliking post", err);
      await fetchData();
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await api.delete(`${backendURL}/api/post/${postId}`, {
        withCredentials: true,
      });
      await fetchData();
    } catch (err) {
      console.log("Error deleting post", err);
    }
  };

  const fetchComments = async (postId: string) => {
    try {
      const res = await api.get(`${backendURL}/api/comment/${postId}`);
      setComments((prev) => ({ ...prev, [postId]: res.data.comments }));
    } catch (err) {
      console.log("Error fetching comments", err);
    }
  };

  const toggleComments = async (postId: string) => {
    setShowComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
    if (!showComments[postId]) await fetchComments(postId);
  };

  const handleAddComment = async (postId: string) => {
    if (!newComment[postId]?.trim()) return;
    try {
      await api.post(
        `${backendURL}/api/comment/${postId}`,
        { content: newComment[postId] },
        { withCredentials: true }
      );
      setNewComment((prev) => ({ ...prev, [postId]: "" }));
      await fetchComments(postId);
    } catch (err) {
      console.log("Error adding comment", err);
    }
  };

  const handleDeleteComment = async (postId: string, commentId: string) => {
    try {
      await api.delete(`${backendURL}/api/comment/${commentId}`, {
        withCredentials: true,
      });
      await fetchComments(postId);
    } catch (err) {
      console.log("Error deleting comment", err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      {/* Create Post */}
      <div className="bg-white p-4 rounded-xl shadow">
        <textarea
          className="w-full border rounded p-2 resize-none"
          placeholder="Share something..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <Button onClick={handleCreatePost} className="mt-2 w-full">
          Post
        </Button>
      </div>

      {/* Posts */}
      {posts.map((post) => {
        const isLiked = likedPosts.includes(post._id);
        const postComments = comments[post._id] || [];

        return (
          <div
            key={post._id}
            className="bg-white p-4 rounded-xl shadow space-y-2"
          >
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">
                  {post.userId?.username || "Unknown"}
                </p>
                <p className="text-gray-700">{post.content}</p>
              </div>
              {user && user._id === post.userId?._id && (
                <button onClick={() => handleDeletePost(post._id)}>
                  <MoreVertical />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={() => handleLike(post._id)}
                className="flex items-center gap-1 text-red-500"
              >
                <Heart fill={isLiked ? "red" : "none"} />
                <span>{post.likes?.length || 0}</span>
              </button>
              <button
                onClick={() => toggleComments(post._id)}
                className="flex items-center gap-1"
              >
                <MessageSquare />
                <span>{postComments.length}</span>
              </button>
            </div>

            {showComments[post._id] && (
              <div className="mt-3 space-y-2">
                {postComments.map((c: any) => (
                  <div
                    key={c._id}
                    className="flex justify-between items-center"
                  >
                    <p>
                      <span className="font-semibold">
                        {c.userId?.username || "User"}
                      </span>{" "}
                      {c.content}
                    </p>
                    {user && user._id === c.userId?._id && (
                      <button
                        onClick={() => handleDeleteComment(post._id, c._id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}

                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={newComment[post._id] || ""}
                    onChange={(e) =>
                      setNewComment((prev) => ({
                        ...prev,
                        [post._id]: e.target.value,
                      }))
                    }
                    className="border p-2 rounded w-full"
                  />
                  <button onClick={() => handleAddComment(post._id)}>
                    <Send size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
