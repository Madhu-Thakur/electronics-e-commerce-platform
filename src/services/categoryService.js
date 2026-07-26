import { dbApi } from "./api";

const categoryService = {
  async list() {
    try {
      const response = await dbApi.get("/categories.json");

      if (!response.data) return [];

      return Object.entries(response.data).map(([id, category]) => ({
        $id: id,
        ...category,
      }));
    } catch (error) {
      throw new Error("Failed to fetch categories");
    }
  },

  async create(title, imageID) {
    try {
      const category = {
        title,
        imageID,
      };

      const response = await dbApi.post("/categories.json", category);

      return {
        $id: response.data.name,
        ...category,
      };
    } catch (error) {
      throw new Error("Failed to create category");
    }
  },

  async update(id, data) {
    try {
      await dbApi.patch(`/categories/${id}.json`, data);

      return {
        $id: id,
        ...data,
      };
    } catch (error) {
      throw new Error("Failed to update category");
    }
  },

  async delete(id) {
    try {
      await dbApi.delete(`/categories/${id}.json`);
      return true;
    } catch (error) {
      throw new Error("Failed to delete category");
    }
  },
};

export default categoryService;