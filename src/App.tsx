import React from "react";
import { useOrdersSocket } from "./hooks/useOrdersSocket";
import OrderCard from "./components/OrderCard";
import OrderForm from "./components/OrderForm";
import { Header } from "./components/Header";

const App = () => {
  const {
    orders,
    connected,
    error,
    setError,
    loading,
    createOrder,
    updateOrderStatus,
  } = useOrdersSocket();
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-3xl space-y-6">
        <Header connected={connected} totalOrders={orders.length} />

        <OrderForm onSubmit={createOrder} onError={setError} />

        {error && (
          <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError(null)}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Loading orders from database...
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No active orders yet. Add one above to test real-time sync.
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onStatusChange={updateOrderStatus}
                onError={setError}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
