import {
  clearRefreshToken,
  createUser,
  findUserByEmail,
  findUserByIdWithRefreshToken,
  updateRefreshToken,
} from "../DAO/user.dao.js";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt.js";

const cookieOptions = () => ({
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/api/v1/auth",
});

function toPublicUser(user) {
  return { id: user._id.toString(), name: user.name, email: user.email, createdAt: user.createdAt, updatedAt: user.updatedAt };
}

async function issueTokenPair(res, user) {
  const payload = { id: user._id.toString(), email: user.email };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  await updateRefreshToken(user._id, refreshToken);
  res.cookie("refreshToken", refreshToken, cookieOptions());
  return accessToken;
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const user = await createUser({ name, email, password });
  const accessToken = await issueTokenPair(res, user);
  sendSuccess(res, 201, "Registration successful", { accessToken, user: toPublicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await findUserByEmail(email, true);
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError(401, "Invalid credentials");
  }
  const accessToken = await issueTokenPair(res, user);
  sendSuccess(res, 200, "Login successful", { accessToken, user: toPublicUser(user) });
});

export const refresh = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) throw new AppError(401, "Unauthorized");

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new AppError(401, "Unauthorized");
  }

  const user = await findUserByIdWithRefreshToken(payload.id);
  if (!user || user.refreshToken !== refreshToken) throw new AppError(401, "Unauthorized");

  const accessToken = await issueTokenPair(res, user);
  sendSuccess(res, 200, "Token refreshed", { accessToken, user: toPublicUser(user) });
});

export const logout = asyncHandler(async (req, res) => {
  let userId = null;
  const refreshToken = req.cookies.refreshToken;
  if (refreshToken) {
    try {
      userId = verifyRefreshToken(refreshToken).id;
    } catch {
      userId = null;
    }
  }
  if (userId) await clearRefreshToken(userId);
  res.clearCookie("refreshToken", cookieOptions());
  sendSuccess(res, 200, "Logout successful", {});
});

export const me = asyncHandler(async (req, res) => {
  sendSuccess(res, 200, "Profile retrieved", { user: toPublicUser(req.user) });
});
