import type { Route } from "./+types/orders";
import React from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Orders - KStore" },
    { name: "description", content: "View your past orders on KStore" },
  ];
}

export default function Orders() {
  const orders = React.useMemo(() => {
    try {
      const raw = typeof window !== 'undefined' ? window.localStorage.getItem('recentOrders') : null;
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);

  return (
    <main className="pt-16 p-4 container mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-orange-600">Your Orders</h1>
      </div>
      {orders.length === 0 ? (
        <p className="text-gray-600">No orders yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order: any, idx: number) => (
            <div key={idx} className="bg-white rounded-xl shadow p-5">
              <div className="flex items-center gap-4">
                <img src={order.items?.[0]?.image} alt={order.items?.[0]?.title} className="w-20 h-20 object-cover rounded" />
                <div>
                  <h3 className="font-semibold text-gray-800">Order #{order.id || idx + 1}</h3>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>
              <div className="mt-3 text-gray-700">
                <p>{order.items?.length} item(s)</p>
                <p className="font-bold text-orange-600">${order.total.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}


