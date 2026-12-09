interface HeaderProps {
  connected: boolean;
  totalOrders: number;
}

export function Header({ connected, totalOrders }: HeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Kitchen Order Display
        </h1>
        <p className="text-sm text-slate-500">
          {totalOrders} active {totalOrders === 1 ? "order" : "orders"} synced
          in real time
        </p>
      </div>

      <span
        className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
          connected
            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
            : "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            connected ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
          }`}
        />
        {connected ? "Live Connected" : "Disconnected"}
      </span>
    </header>
  );
}
