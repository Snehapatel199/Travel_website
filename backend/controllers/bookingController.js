import Booking from "../models/Booking.js";
import Tour from "../models/Tour.js";
import { HttpError } from "../utils/httpError.js";

export async function createBooking(req, res, next) {
  try {
    const { tourId, fullName, phone, guestSize, bookAt } = req.body || {};
    if (!tourId || !fullName || !phone || !guestSize || !bookAt) {
      throw new HttpError(400, "Missing fields");
    }

    const tour = await Tour.findById(tourId);
    if (!tour) throw new HttpError(404, "Tour not found");

    const booking = await Booking.create({
      tourId,
      fullName,
      phone,
      guestSize,
      bookAt,
      userId: req.user.id,
      userEmail: req.user.email,
    });

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

export async function getMyBookings(req, res, next) {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate("tourId")
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    next(err);
  }
}

export async function getAllBookings(req, res, next) {
  try {
    const bookings = await Booking.find({})
      .populate("tourId")
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    next(err);
  }
}

