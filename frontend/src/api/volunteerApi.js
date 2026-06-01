import { api } from "./axios";

export const volunteerApi = { apply: (payload) => api.post("/volunteers/applications", payload) };
