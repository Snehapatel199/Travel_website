import jwt from "jsonwebtoken";
import { HttpError } from "../utils/httpError.js";

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

  if (!token) return next(new HttpError(401, "Unauthorized"));

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    next(new HttpError(401, "Invalid token"));
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user) return next(new HttpError(401, "Unauthorized"));
  if (req.user.role !== "admin") return next(new HttpError(403, "Forbidden"));
  next();
}

