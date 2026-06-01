import { api } from "./axios";

export const donationApi = {
  list: () => api.get("/donations/"),
  checkout: (payload) => api.post("/donations/checkout", payload)
};
