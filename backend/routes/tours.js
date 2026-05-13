import express from "express";
import {
  createTour,
  updateTour,
  deleteTour,
  getSingleTour,
  getAllTours,
  getFeaturedTours,
  getToursCount,
  searchTours,
} from "../controllers/tourController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/search", searchTours);
router.get("/featured", getFeaturedTours);
router.get("/count", getToursCount);

router.get("/", getAllTours);
router.get("/:id", getSingleTour);

router.post("/", requireAuth, requireAdmin, createTour);
router.put("/:id", requireAuth, requireAdmin, updateTour);
router.delete("/:id", requireAuth, requireAdmin, deleteTour);

export default router;

