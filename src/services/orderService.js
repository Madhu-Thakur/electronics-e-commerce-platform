import { dbApi } from "./api";

const orderService = {
 
  async create(orderDetails, items) {
    try {
      const order = {
        ...orderDetails,
        items,
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

      const response = await dbApi.post("/orders.json", order);

      return {
        $id: response.data.name,
        ...order,
      };
    } catch (error) {
      throw new Error("Failed to create order");
    }
  },

 
  async listUserOrders(userID) {
    try {
      const response = await dbApi.get("/orders.json");

      if (!response.data) return [];

      let orders = Object.entries(response.data).map(([id, order]) => ({
        $id: id,
        ...order,
      }));

      return orders.filter((order) => order.userID === userID);
    } catch (error) {
      throw new Error("Failed to fetch user orders");
    }
  },

 
  async listAll() {
    try {
      const response = await dbApi.get("/orders.json");

      if (!response.data) return [];

      return Object.entries(response.data).map(([id, order]) => ({
        $id: id,
        ...order,
      }));
    } catch (error) {
      throw new Error("Failed to fetch orders");
    }
  },

  
  async updateStatus(orderID, status) {
    try {
      await dbApi.patch(`/orders/${orderID}.json`, {
        status,
      });

      return {
        $id: orderID,
        status,
      };
    } catch (error) {
      throw new Error("Failed to update order");
    }
  },
};

export default orderService;