import express from "express";
import {
  createNewPost,
  deletePost,
  getAllPost,
  likePost,
  unlikePost,
} from "../controller/post.js";
import { authMiddleware } from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const router = express.Router();

router.get("/all", authMiddleware, getAllPost);
router.post("/", authMiddleware, upload.single("image"), createNewPost);
router.post("/:id/like", authMiddleware, likePost);
router.post("/:id/unlike", authMiddleware, unlikePost);
router.delete("/:id", authMiddleware, deletePost);

export default router;
