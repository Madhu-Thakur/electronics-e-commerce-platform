import { dbApi } from "./api";

const productService = {
  
  async list(search = "", categoryID = "") {
    try {
      const response = await dbApi.get("/products.json");

      if (!response.data) return [];

      let products = Object.entries(response.data).map(([id, product]) => ({
        $id: id,
        ...product,
      }));

      if (categoryID) {
        products = products.filter(
          (product) => product.categoryID === categoryID
        );
      }

      if (search) {
        products = products.filter((product) =>
          product.name.toLowerCase().includes(search.toLowerCase())
        );
      }

      return products;
    } catch (error) {
      throw new Error("Failed to fetch products");
    }
  },
 
  async get(id) {
    try {
      const response = await dbApi.get(`/products/${id}.json`);

      if (!response.data) {
        throw new Error("Product not found");
      }

      return {
        $id: id,
        ...response.data,
      };
    } catch (error) {
      throw new Error("Failed to fetch product");
    }
  },

 
  async create(data) {
    try {
      const response = await dbApi.post("/products.json", data);

      return {
        $id: response.data.name,
        ...data,
      };
    } catch (error) {
      throw new Error("Failed to create product");
    }
  },
 
  async update(id, data) {
    try {
      await dbApi.patch(`/products/${id}.json`, data);

      return {
        $id: id,
        ...data,
      };
    } catch (error) {
      throw new Error("Failed to update product");
    }
  },

 
  async delete(id) {
    try {
      await dbApi.delete(`/products/${id}.json`);
      return true;
    } catch (error) {
      throw new Error("Failed to delete product");
    }
  },
};

export default productService;