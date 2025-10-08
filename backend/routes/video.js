import express from "express";
import { getVideos, getVideoById, createVideo } from "../controller/video.js";

const router = express.Router();

router.get("/", getVideos);
router.get("/:id", getVideoById);
router.post("/", createVideo);

export default router;