import User from "../models/User.js";
import Tour from "../models/Tour.js";
import Booking from "../models/Booking.js";

export async function getAllUsers(req, res, next) {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, data: users });
  } catch (err) {
    next(err);
  }
}

export async function getAdminStats(req, res, next) {
  try {
    const [users, tours, bookings] = await Promise.all([
      User.countDocuments(),
      Tour.countDocuments(),
      Booking.countDocuments(),
    ]);
    res.json({
      success: true,
      data: { users, tours, bookings },
    });
  } catch (err) {
    next(err);
  }
}

