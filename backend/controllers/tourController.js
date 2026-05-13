import Tour from "../models/Tour.js";
import { HttpError } from "../utils/httpError.js";

function isDuplicateKeyError(err) {
  return err?.code === 11000;
}

export async function createTour(req, res, next) {
  try {
    const tour = await Tour.create(req.body);
    res.status(201).json({ success: true, data: tour });
  } catch (err) {
    if (isDuplicateKeyError(err) && err.keyPattern?.title) {
      return next(
        new HttpError(
          409,
          "A tour with this title already exists. Each tour must have a unique title."
        )
      );
    }
    next(err);
  }
}

export async function updateTour(req, res, next) {
  try {
    const updated = await Tour.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) throw new HttpError(404, "Tour not found");
    res.json({ success: true, data: updated });
  } catch (err) {
    if (isDuplicateKeyError(err) && err.keyPattern?.title) {
      return next(
        new HttpError(
          409,
          "A tour with this title already exists. Each tour must have a unique title."
        )
      );
    }
    next(err);
  }
}

export async function deleteTour(req, res, next) {
  try {
    const deleted = await Tour.findByIdAndDelete(req.params.id);
    if (!deleted) throw new HttpError(404, "Tour not found");
    res.json({ success: true, message: "Tour deleted" });
  } catch (err) {
    next(err);
  }
}

export async function getSingleTour(req, res, next) {
  try {
    const tour = await Tour.findById(req.params.id).populate("reviews");
    if (!tour) throw new HttpError(404, "Tour not found");
    res.json({ success: true, data: tour });
  } catch (err) {
    next(err);
  }
}

export async function getAllTours(req, res, next) {
  try {
    const page = Math.max(1, Number(req.query.page || 1));
    // Cap avoids huge responses; raise this if you need full exports (see also pagination via `page`).
    const limit = Math.min(500, Math.max(1, Number(req.query.limit || 8)));
    const skip = (page - 1) * limit;

    const tours = await Tour.find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("reviews", "rating");

    res.json({ success: true, count: tours.length, data: tours });
  } catch (err) {
    next(err);
  }
}

export async function getFeaturedTours(req, res, next) {
  try {
    const tours = await Tour.find({ featured: true })
      .limit(8)
      .populate("reviews", "rating");
    res.json({ success: true, count: tours.length, data: tours });
  } catch (err) {
    next(err);
  }
}

export async function getToursCount(req, res, next) {
  try {
    const count = await Tour.countDocuments();
    res.json({ success: true, data: count });
  } catch (err) {
    next(err);
  }
}

export async function searchTours(req, res, next) {
  try {
    const city = (req.query.city || "").trim();
    const distance = Number(req.query.distance || 0);
    const maxGroupSize = Number(req.query.maxGroupSize || 0);

    const query = {};
    if (city) query.city = new RegExp(city, "i");
    if (distance) query.distance = { $gte: distance };
    if (maxGroupSize) query.maxGroupSize = { $gte: maxGroupSize };

    const tours = await Tour.find(query).limit(12).populate("reviews", "rating");
    res.json({ success: true, count: tours.length, data: tours });
  } catch (err) {
    next(err);
  }
}

