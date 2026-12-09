import { APP_URL } from "../services/socket";
import type { Order } from "../types/orders.types";

export const ordersApi = {
  async getAllOrders(): Promise<Order[]> {
    const response = await fetch(`${APP_URL}/orders`);
    if (!response.ok) {
      throw new Error("Failed to fetch orders");
    }
    return response.json();
  },

  async getOrderById(orderId: string): Promise<Order> {
    const response = await fetch(`${APP_URL}/orders/${orderId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch order with ID: ${orderId}`);
    }
    return response.json();
  },

  async createOrder(items: string): Promise<Order> {
    const response = await fetch(`${APP_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ items }),
    });
    if (!response.ok) {
      throw new Error("Failed to create order");
    }
    return response.json();
  },

  async updateOrderStatus(orderId: string, status: string): Promise<Order> {
    const response = await fetch(`${APP_URL}/orders/${orderId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      throw new Error(`Failed to update order with ID: ${orderId}`);
    }
    return response.json();
  },
};
