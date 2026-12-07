import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

export function errorMiddleware(error, req, res, next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error";
  let errors = error.errors || [];

  if (error instanceof AppError) {
    statusCode = error.statusCode;
  } else if (error?.code === 11000) {
    statusCode = 409;
    message = "Resource already exists";
    errors = [{ field: Object.keys(error.keyValue || {})[0] || "field", message: "Already exists" }];
  } else if (error?.name === "CastError") {
    statusCode = 400;
    message = "Invalid identifier";
    errors = [{ field: error.path || "field", message: "Invalid value" }];
  } else if (error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Unauthorized";
  } else {
    console.error(error);
    statusCode = 500;
    message = "Internal server error";
    errors = [];
  }

  const body = { success: false, message, errors };
  if (env.nodeEnv !== "production") body.stack = error.stack;
  res.status(statusCode).json(body);
}
