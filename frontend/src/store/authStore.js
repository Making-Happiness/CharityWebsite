import { create } from "zustand";

const savedToken = window.localStorage.getItem("charity_access_token");
const savedUser = window.localStorage.getItem("charity_user");

export const useAuthStore = create((set) => ({
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken,
  setSession: ({ user, token }) => {
    window.localStorage.setItem("charity_access_token", token);
    window.localStorage.setItem("charity_user", JSON.stringify(user));
    set({ user, token });
  },
  clear: () => {
    window.localStorage.removeItem("charity_access_token");
    window.localStorage.removeItem("charity_user");
    set({ user: null, token: null });
  }
}));
