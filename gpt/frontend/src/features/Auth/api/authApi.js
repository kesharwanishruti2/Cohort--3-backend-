import axios from "axios";

export const authApi = axios.create({
  baseURL: "/api/v1/auth",
  withCredentials: true,
});

export async function registerRequest(payload) {
  const { data } = await authApi.post("/register", payload);
  return data;
}

export async function loginRequest(payload) {
  const { data } = await authApi.post("/login", payload);
  return data;
}

export async function meRequest(accessToken) {
  const { data } = await authApi.get("/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return data;
}

export async function refreshRequest() {
  const { data } = await authApi.post("/refresh");
  return data;
}

export async function logoutRequest() {
  const { data } = await authApi.post("/logout");
  return data;
}
