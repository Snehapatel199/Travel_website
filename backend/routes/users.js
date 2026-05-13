import express from "express";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { getAdminStats, getAllUsers } from "../controllers/userController.js";

const router = express.Router();

router.get("/", requireAuth, requireAdmin, getAllUsers);
router.get("/stats", requireAuth, requireAdmin, getAdminStats);

export default router;

