import express from "express";
import {
  createBooking,
  getMyBookings,
  getAllBookings,
} from "../controllers/bookingController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", requireAuth, createBooking);
router.get("/me", requireAuth, getMyBookings);
router.get("/", requireAuth, requireAdmin, getAllBookings);

export default router;

