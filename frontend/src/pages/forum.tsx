import { useEffect, useState } from "react";
import { MoreVertical, Heart, MessageSquare, Trash2, Send } from "lucide-react";
import { Button } from "../components/ui/button";
import api from "../../api/api";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function ForumPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [newPost, setNewPost] = useState("");
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [comments, setComments] = useState<{ [key: string]: any[] }>({});
  const [newComment, setNewComment] = useState<{ [key: string]: string }>({});

  // Fetch user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`${backendURL}/api/auth/profile`, {
          withCredentials: true,
        });
        setUser(res.data);
      } catch {
        console.log("User not logged in");
      }
    };
    fetchUser();
  }, []);

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const res = await api.get(`${backendURL}/api/post/all`);
      setPosts(res.data.posts);
    } catch (err) {
      console.log("Error fetching posts", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Fetch comments for a post
  const fetchComments = async (postId: string) => {
    try {
      const res = await api.get(`${backendURL}/api/comment/${postId}`);
      setComments((prev) => ({ ...prev, [postId]: res.data.comments }));

      console.log(res.data.comments);
    } catch (err) {
      console.log("Error fetching comments", err);
    }
  };

  // Create post
  const handleCreatePost = async () => {
    if (!newPost.trim()) return;
    try {
      await api.post(
        `${backendURL}/api/post/`,
        { content: newPost },
        { withCredentials: true }
      );
      setNewPost("");
      fetchPosts();
    } catch (err) {
      console.log("Error creating post", err);
    }
  };

  // like unlike post
  const handleLike = async (postId: string) => {
    try {
      const targetPost = posts.find((p) => p._id === postId);
      if (!targetPost || !user) return;

      const isLiked = targetPost.likes.includes(user._id);
      const endpoint = isLiked
        ? `${backendURL}/api/post/${postId}/unlike`
        : `${backendURL}/api/post/${postId}/like`;

      setPosts((prev) =>
        prev.map((p) => {
          if (p._id === postId) {
            const updatedLikes = isLiked
              ? p.likes.filter((id: string) => id !== user._id)
              : [...p.likes, user._id];
            return { ...p, likes: updatedLikes };
          }
          return p;
        })
      );

      await api.post(endpoint, {}, { withCredentials: true });
    } catch (err) {
      console.log("Error liking/unliking post", err);
    }
  };

  // Delete post
  const handleDeletePost = async (postId: string) => {
    try {
      await api.delete(`${backendURL}/api/post/${postId}`, {
        withCredentials: true,
      });
      fetchPosts();
    } catch (err) {
      console.log("Error deleting post", err);
    }
  };

  // Add comment
  const handleAddComment = async (postId: string) => {
    if (!newComment[postId]?.trim()) return;
    try {
      const res = await api.post(
        `${backendURL}/api/comment/${postId}`,
        { content: newComment[postId] },
        { withCredentials: true }
      );

      setComments((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), res.data.comment],
      }));
      setNewComment((prev) => ({ ...prev, [postId]: "" }));
    } catch (err) {
      console.log("Error adding comment", err);
    }
  };

  // Delete comment
  const handleDeleteComment = async (postId: string, commentId: string) => {
    try {
      await api.delete(`${backendURL}/api/comment/${commentId}`, {
        withCredentials: true,
      });
      setComments((prev) => ({
        ...prev,
        [postId]: prev[postId].filter((c) => c._id !== commentId),
      }));
    } catch (err) {
      console.log("Error deleting comment", err);
    }
  };

  const toggleComments = async (postId: string) => {
    setShowComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
    if (!showComments[postId]) await fetchComments(postId);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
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
        const isLiked = post.likes?.includes(user?._id);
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
                <MessageSquare /> <span>{postComments.length}</span>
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
