import Post from "../models/Post.js";
import Comment from "../models/Comment.js";

export const createComment = async (req, res) => {
  try {
    const postId = req.params.id;
    const { content } = req.body;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const newComment = new Comment({
      userId,
      postId,
      content,
    });

    await newComment.save();

    post.comments.push(newComment._id);
    await post.save();

    res.status(201).json({
      message: "Comment added successfully",
      comment: newComment,
    });
  } catch (error) {
    console.error("Error creating comment:", error.message);
    res
      .status(500)
      .json({ message: "Error creating comment", error: error.message });
  }
};

export const getCommentsByPost = async (req, res) => {
  try {
    const postId = req.params.id;

    const comments = await Comment.find({ postId })
      .populate("userId", "username email picture")
      .sort({ createdAt: -1 });

    res.status(200).json({ comments: comments });
  } catch (error) {
    console.error("Error fetching comments:", error.message);
    res
      .status(500)
      .json({ message: "Error fetching comments", error: error.message });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const commentId = req.params.id;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.userId.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this comment" });
    }

    await Comment.findByIdAndDelete(commentId);

    await Post.findByIdAndUpdate(comment.postId, {
      $pull: { comments: commentId },
    });

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Error deleting comment:", error.message);
    res
      .status(500)
      .json({ message: "Error deleting comment", error: error.message });
  }
};
