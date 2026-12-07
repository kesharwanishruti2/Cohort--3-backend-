import { User } from "../models/user.model.js";

export async function createUser({ name, email, password }) {
  return User.create({ name, email, password });
}

export async function findUserByEmail(email, includeSecrets = false) {
  const query = User.findOne({ email });
  if (includeSecrets) query.select("+password");
  return query.exec();
}

export async function findUserById(id) {
  return User.findById(id).exec();
}

export async function findUserByIdWithRefreshToken(id) {
  return User.findById(id).select("+refreshToken").exec();
}

export async function updateRefreshToken(id, refreshToken) {
  return User.findByIdAndUpdate(id, { refreshToken }, { new: true }).exec();
}

export async function clearRefreshToken(id) {
  return User.findByIdAndUpdate(id, { refreshToken: null }, { new: true }).exec();
}
