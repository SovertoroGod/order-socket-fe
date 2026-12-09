import React, { useState } from "react";
import type { Order, OrderStatus } from "../types/orders.types";

interface OrderCardProp {
  order: Order;
  onStatusChange: (id: string, status: OrderStatus) => Promise<void>;
  onError: (message: string) => void;
}

const STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "cooking",
  "completed",
  "cancelled",
];

const STATUS_BADGE: Record<OrderStatus, string> = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  cooking: "bg-sky-50 text-sky-700 ring-sky-200",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  cancelled: "bg-red-50 text-red-700 ring-red-200",
};
const OrderCard = ({ order, onStatusChange, onError }: OrderCardProp) => {
  const [updating, setUpdating] = useState(false);
  const handleSelect = async (nextStatus: OrderStatus) => {
    if (order.status === nextStatus || updating) return;
    setUpdating(true);
    try {
      await onStatusChange(order.id, nextStatus);
    } catch (error) {
      onError((error as Error).message);
    } finally {
      setUpdating(false);
    }
  };
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <h3 className="text-base font-semibold text-slate-900">
            {order.item}
          </h3>
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-medium capitalize ring-1 ${STATUS_BADGE[order.status]}`}
          >
            {order.status}
          </span>
        </div>
        <p className="font-mono text-xs text-slate-400">
          #{order.id.slice(0, 8)} ·{" "}
          {new Date(order.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((status) => {
          const isCurrent = order.status === status;
          return (
            <button
              key={status}
              type="button"
              disabled={isCurrent || updating}
              onClick={() => handleSelect(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
                isCurrent
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-50"
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OrderCard;
