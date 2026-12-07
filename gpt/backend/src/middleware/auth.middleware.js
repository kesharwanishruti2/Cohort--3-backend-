import { findUserById } from "../DAO/user.dao.js";
import { AppError } from "../utils/AppError.js";
import { verifyAccessToken } from "../utils/jwt.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const requireAuth = asyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith("Bearer ")) throw new AppError(401, "Unauthorized");

  let payload;
  try {
    payload = verifyAccessToken(authorization.slice(7));
  } catch {
    throw new AppError(401, "Unauthorized");
  }

  const user = await findUserById(payload.id);
  if (!user) throw new AppError(401, "Unauthorized");
  req.user = user;
  next();
});
