import { api } from "../api/api";
import { tokenStorage } from "../storage/tokenStorage";

export const authService = {
  async register(
    first_name: string,
    last_name: string,
    email: string,
    password: string
  ) {
    const response = await api.post("/auth/register", {
      first_name,
      last_name,
      email,
      password,
    });

    return response.data;
  },

  async login(email: string, password: string) {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const token = response.data.access_token;

    await tokenStorage.save(token);

    return response.data;
  }, 

  async getCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data;
},

  async logout() {
    await tokenStorage.remove();
  },

  async getToken() {
    return tokenStorage.get();
  },
};