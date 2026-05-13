import Review from "../models/Review.js";
import Tour from "../models/Tour.js";
import { HttpError } from "../utils/httpError.js";

export async function createReview(req, res, next) {
  try {
    const tourId = req.params.tourId;
    const { reviewText, rating } = req.body || {};
    if (!reviewText || rating === undefined) throw new HttpError(400, "Missing fields");

    const tour = await Tour.findById(tourId);
    if (!tour) throw new HttpError(404, "Tour not found");

    const review = await Review.create({
      productId: tourId,
      username: req.user?.username || "user",
      reviewText,
      rating,
    });

    tour.reviews.push(review._id);
    await tour.save();

    res.status(201).json({ success: true, data: review });
  } catch (err) {
    next(err);
  }
}

