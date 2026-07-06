import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "access_token";

export const tokenStorage = {
  async save(token: string) {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  },

  async get() {
    return await AsyncStorage.getItem(TOKEN_KEY);
  },

  async remove() {
    await AsyncStorage.removeItem(TOKEN_KEY);
  },

  async hasToken() {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    return !!token;
  },
};