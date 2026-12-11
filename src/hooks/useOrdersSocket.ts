import { useCallback, useEffect, useState } from "react";
import type { Order } from "../types/orders.types";
import { socket } from "../services/socket";
import { ordersApi } from "../api/ordersApi";

export function useOrdersSocket() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [connected, setConnected] = useState(socket.connected);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const loadOrders = useCallback(async () => {
        try {
            const response = await ordersApi.getAllOrders();
            setOrders(response);
            setError(null);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadOrders();
        const onConnect = () => {   
            setConnected(true);
            loadOrders();
        }
        const onDisconnect = () => setConnected(false);
        const onInitialOrders = (initialOrders: Order[]) => {
            setOrders(initialOrders)
            setLoading(false);
        };
        
        const onOrderCreated = (newOrder: Order) => {
            setOrders((prev) =>
        prev.some((o) => o.id === newOrder.id) ? prev : [...prev, newOrder],
      );
    }
      const onOrderStatusUpdated = (updatedOrder: Order) => {
        setOrders((prev) =>
          prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o)),
        );
      };

      const onOrderError = (errorMessage: string) => {
        setError(errorMessage);
      };
//testing
      socket.on("connect", onConnect);
        socket.on("disconnect", onDisconnect);
        socket.on("initialOrders", onInitialOrders);
        socket.on("orderCreated", onOrderCreated);
        socket.on("orderStatusUpdated", onOrderStatusUpdated);
        socket.on("orderError", onOrderError);

        return () => {
            socket.off("connect", onConnect);
            socket.off("disconnect", onDisconnect);
            socket.off("initialOrders", onInitialOrders);
            socket.off("orderCreated", onOrderCreated);
            socket.off("orderStatusUpdated", onOrderStatusUpdated);
            socket.off("orderError", onOrderError);
        };
    }, [loadOrders]);
    const createOrder = async (items: string) => {
        setError(null);
        await ordersApi.createOrder(items);
    }

    const updateOrderStatus = async (orderId: string, status: string) => {
        setError(null);
        const updated = await ordersApi.updateOrderStatus(orderId, status);
        setOrders((prev) =>
            prev.map((o) => (o.id === updated.id ? updated : o)),
        );
    }

    return { orders, connected, error, setError, loading, createOrder, updateOrderStatus };
}   