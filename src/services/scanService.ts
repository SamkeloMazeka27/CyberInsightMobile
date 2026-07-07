import { api } from "../api/api";

export const scanService = {
  async scan(url: string) {
    const response = await api.post("/scans/", {
      url,
    });

    return response.data;
  },

  async getHistory() {
    const response = await api.get("/scans/");

    return response.data;
  },
};