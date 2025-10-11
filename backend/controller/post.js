import Post from "../models/Post.js";
import cloudinary from "../config/cloudinary.js";
import User from "../models/User.js";
import Comment from "../models/Comment.js";

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "forum_posts" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};

export const createNewPost = async (req, res) => {
  try {
    let imageUrl = "";

    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.buffer);
    }

    const post = new Post({
      userId: req.user._id,
      content: req.body.content,
      images: imageUrl,
      likes: [],
      createdAt: new Date(),
      comment: [],
    });

    await post.save();

    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    console.error("Error creating new post:", error);
    res
      .status(500)
      .json({ message: "Error in creating post", error: error.message });
  }
};

export const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("userId", "username picture")
      .populate({
        path: "comments",
        populate: { path: "userId", select: "username picture" },
      })
      .populate("likes", "_id");

    res.status(200).json({
      message: "Fetching all posts successful",
      posts,
    });
  } catch (error) {
    console.log("Error in fetching all posts", error);
    res.status(500).json({ message: "Error in getting all posts" });
  }
};

export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("userId", "username picture")
      .populate({
        path: "comments",
        populate: { path: "userId", select: "username picture" },
      })
      .populate("likes", "_id");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({
      message: "Fetching post successful",
      post,
    });
  } catch (error) {
    console.log("Error in getting post by id", error);
    res.status(500).json({ message: "Error in getting post by id" });
  }
};

export const deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    await Comment.deleteMany({ postId: req.params.id });
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.log("error in deleting post");
    res.status(401).json({ message: "Error in deleting post" });
  }
};

export const likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.likes.includes(userId)) {
      return res.status(400).json({ message: "You already liked this post" });
    }

    await Post.findByIdAndUpdate(postId, { $addToSet: { likes: userId } });
    await User.findByIdAndUpdate(userId, { $addToSet: { likedPosts: postId } });

    res.status(200).json({ message: "Post liked successfully" });
  } catch (error) {
    console.error("Error liking post:", error);
    res.status(500).json({ message: "Error liking post" });
  }
};

export const unlikePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (!post.likes.includes(userId)) {
      return res.status(400).json({ message: "You haven't liked this post" });
    }

    await Post.findByIdAndUpdate(postId, { $pull: { likes: userId } });
    await User.findByIdAndUpdate(userId, { $pull: { likedPosts: postId } });

    res.status(200).json({ message: "Post unliked successfully" });
  } catch (error) {
    console.error("Error unliking post:", error);
    res.status(500).json({ message: "Error unliking post" });
  }
};
