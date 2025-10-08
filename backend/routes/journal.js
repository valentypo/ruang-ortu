import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  createNewEntry,
  deleteEntry,
  editEntry,
} from "../controller/journal.js";

const router = express.Router();

router.post("/", authMiddleware, createNewEntry);
router.patch("/:id", authMiddleware, editEntry);
router.delete("/:id", authMiddleware, deleteEntry);

export default router;
