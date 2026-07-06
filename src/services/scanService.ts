import { api } from "../api/api";

export const scanService = {
  async scan(url: string) {
    try {
      const response = await api.post("/scans/", {
        url,
      });

      return response.data;
    } catch (error) {
      console.error("Scan failed:", error);
      throw error;
    }
  },
};