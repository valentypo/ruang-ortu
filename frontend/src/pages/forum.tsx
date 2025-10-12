import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { PageHeader } from "../components/page-header";
import api from "../../api/api";
import { CreatePostCard } from "../components/forum/create-post-card";
import { PostCard } from "../components/forum/post-card";
import { toast } from "react-toastify";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function ForumPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [comments, setComments] = useState<{ [key: string]: any[] }>({});
  const [newComment, setNewComment] = useState<{ [key: string]: string }>({});
  const [commentsCount, setCommentsCount] = useState<{ [key: string]: number }>(
    {}
  );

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

      // Fetch comments count for all posts
      const counts: { [key: string]: number } = {};
      for (const post of postRes.data.posts) {
        try {
          const res = await api.get(`${backendURL}/api/comment/${post._id}`);
          counts[post._id] = res.data.comments.length;
        } catch (err) {
          counts[post._id] = 0;
        }
      }
      setCommentsCount(counts);
    } catch (err) {
      console.log("Error fetching data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreatePost = async (content: string, image: File | null) => {
    try {
      const formData = new FormData();
      formData.append("content", content);
      if (image) {
        formData.append("image", image);
      }

      await api.post(`${backendURL}/api/post/`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Postingan berhasil dibuat!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
      await fetchData();
    } catch (err) {
      toast.error("Gagal membuat postingan. Coba lagi, ya!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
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
      prevPosts.map((p) => {
        if (p._id !== postId) return p;

        const updatedLikes = isLiked
          ? p.likes.filter(
              (like: any) => String(like._id || like) !== String(user._id)
            )
          : [...p.likes, { _id: user._id }];

        return { ...p, likes: updatedLikes };
      })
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
      toast.success("Postingan berhasil dihapus!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
      await fetchData();
    } catch (err) {
      toast.error("Gagal menghapus postingan. Silakan coba lagi.", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
    }
  };

  const fetchComments = async (postId: string) => {
    try {
      const res = await api.get(`${backendURL}/api/comment/${postId}`);
      // Sort comments by createdAt
      const sortedComments = res.data.comments.sort(
        (a: any, b: any) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
      setComments((prev) => ({ ...prev, [postId]: sortedComments }));
      setCommentsCount((prev) => ({
        ...prev,
        [postId]: sortedComments.length,
      }));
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

      toast.success("Komentar berhasil ditambahkan!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });

      await fetchComments(postId);
    } catch (err) {
      toast.error("Gagal menambahkan komentar. Coba lagi, ya!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
    }
  };

  const handleDeleteComment = async (postId: string, commentId: string) => {
    try {
      await api.delete(`${backendURL}/api/comment/${commentId}`, {
        withCredentials: true,
      });
      toast.success("Komentar berhasil dihapus!", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
      await fetchComments(postId);
    } catch (err) {
      toast.error("Gagal menghapus komentar. Silakan coba lagi.", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <PageHeader
        title="Forum Parenting"
        subtitle="Komunitas berbagi pengalaman dan tips seputar tumbuh kembang anak"
      />

      <CreatePostCard onCreatePost={handleCreatePost} />

      <AnimatePresence>
        {posts.map((post) => {
          const isLiked = likedPosts.includes(post._id);
          const postComments = comments[post._id] || [];
          // console.log(isLiked);

          return (
            <PostCard
              key={post._id}
              post={post}
              user={user}
              isLiked={isLiked}
              showComments={showComments[post._id] || false}
              comments={postComments}
              commentsCount={commentsCount[post._id] || 0}
              newComment={newComment[post._id] || ""}
              onLike={() => handleLike(post._id)}
              onDelete={() => handleDeletePost(post._id)}
              onToggleComments={() => toggleComments(post._id)}
              onCommentChange={(value) =>
                setNewComment((prev) => ({ ...prev, [post._id]: value }))
              }
              onAddComment={() => handleAddComment(post._id)}
              onDeleteComment={(commentId) =>
                handleDeleteComment(post._id, commentId)
              }
            />
          );
        })}
      </AnimatePresence>
    </main>
  );
}
