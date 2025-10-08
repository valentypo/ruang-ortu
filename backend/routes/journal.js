import express from "express";
import { authMiddleware } from "../middleware/auth";
import { createNewEntry } from "../controller/journal";

const router = express.Router();

router.post("/journal/add", authMiddleware, createNewEntry);
