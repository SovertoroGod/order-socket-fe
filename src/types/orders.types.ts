export type OrderStatus = 'pending' | 'cooking' | 'completed' | 'cancelled';

export interface Order {
    id: string;
    item: string;
    totalAmount: number;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
}