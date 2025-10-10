import express from "express";
import {
  getVideos,
  getVideoById,
  createVideo,
  editVideo,
  deleteVideo,
} from "../controller/video.js";

const router = express.Router();

router.get("/", getVideos);
router.get("/:id", getVideoById);
router.post("/", createVideo);
router.patch("/:id", editVideo);
router.delete("/:id", deleteVideo);

export default router;
