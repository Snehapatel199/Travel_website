import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { HttpError } from "../utils/httpError.js";

function signToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

export async function register(req, res, next) {
  try {
    const { username, email, password, role, adminSecret } = req.body || {};
    if (!username || !email || !password) throw new HttpError(400, "Missing fields");

    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) throw new HttpError(409, "User already exists");

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const requestedRole = role === "admin" ? "admin" : "user";
    const normalizedEnvAdminSecret = String(process.env.ADMIN_SECRET || "").trim();
    const normalizedRequestAdminSecret = String(adminSecret || "").trim();

    if (requestedRole === "admin" && normalizedRequestAdminSecret !== normalizedEnvAdminSecret) {
      throw new HttpError(403, "Invalid admin secret");
    }

    const finalRole = requestedRole === "admin" ? "admin" : "user";

    const user = await User.create({
      username,
      email,
      password: hashed,
      role: finalRole,
    });
    const token = signToken(user);

    res.status(201).json({
      success: true,
      token,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        photo: user.photo,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) throw new HttpError(400, "Missing fields");

    const user = await User.findOne({ email });
    if (!user) throw new HttpError(404, "User not found");

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new HttpError(401, "Invalid credentials");

    const token = signToken(user);
    res.json({
      success: true,
      token,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        photo: user.photo,
      },
    });
  } catch (err) {
    next(err);
  }
}

