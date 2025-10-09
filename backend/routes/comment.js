import express from "express";
import {
  createComment,
  deleteComment,
  getCommentsByPost,
} from "../controller/comment.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/:id", authMiddleware, createComment);
router.get("/:id", authMiddleware, getCommentsByPost);
router.delete("/:id", authMiddleware, deleteComment);

export default router;
