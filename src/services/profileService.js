import { dbApi } from "./api";

const profileService = {
 
  async get(userId) {
    try {
      const response = await dbApi.get(`/users/${userId}.json`);

      if (!response.data) {
        return {
          phone: "",
          address: "",
          fullName: "",
        };
      }

      return {
        $id: userId,
        ...response.data,
      };
    } catch (error) {
      throw new Error("Failed to fetch profile");
    }
  },

  async update(userId, data) {
    try {
      await dbApi.patch(`/users/${userId}.json`, data);

      return {
        $id: userId,
        ...data,
      };
    } catch (error) {
      throw new Error("Failed to update profile");
    }
  },

  async create(userId, profileData) {
    try {
      await dbApi.put(`/users/${userId}.json`, profileData);

      return {
        $id: userId,
        ...profileData,
      };
    } catch (error) {
      throw new Error("Failed to create profile");
    }
  },
};

export default profileService;