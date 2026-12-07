import { AppError } from "../utils/AppError.js";

export function notFound(req, res, next) {
  throw new AppError(404, "Route not found");
}
