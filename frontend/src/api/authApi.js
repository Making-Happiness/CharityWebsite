import { api } from "./axios";

export const authApi = {
  login: (payload) => api.post("/auth/login", payload),
  registerAdmin: (payload) => api.post("/auth/register-admin", payload),
  registerVolunteer: (payload) => api.post("/auth/register-volunteer", payload)
};
