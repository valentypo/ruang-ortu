import express from "express";
import {
  getProfile,
  googleLogin,
  googleSignup,
  logout,
  refresh,
} from "../controller/auth.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/google/signup", googleSignup);
router.post("/google/login", googleLogin);
router.post("/logout", logout);
router.post("/refresh", refresh);
router.get("/profile", authMiddleware, getProfile);

export default router;
