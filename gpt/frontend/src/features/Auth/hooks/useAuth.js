import { useDispatch, useSelector } from "react-redux";
import { loginRequest, logoutRequest, refreshRequest, registerRequest } from "../api/authApi";
import { authCleared, authFailed, authStarted, authSucceeded } from "../state/authSlice";

export function useAuth() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  async function register(payload) {
    dispatch(authStarted());
    try {
      const response = await registerRequest(payload);
      dispatch(authSucceeded(response.data));
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Unable to create account";
      dispatch(authFailed(message));
      throw error;
    }
  }

  async function login(payload) {
    dispatch(authStarted());
    try {
      const response = await loginRequest(payload);
      dispatch(authSucceeded(response.data));
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Unable to sign in";
      dispatch(authFailed(message));
      throw error;
    }
  }

  async function logout() {
    try {
      await logoutRequest();
    } finally {
      dispatch(authCleared());
    }
  }

  async function refreshSession() {
    try {
      const response = await refreshRequest();
      dispatch(authSucceeded(response.data));
      return response.data;
    } catch {
      dispatch(authCleared());
      return null;
    }
  }

  return { ...auth, register, login, logout, refreshSession };
}
