import type { Route } from "./+types/likes";
import React from "react";
// @ts-expect-error JSX modules
import { useLikes } from "../context/LikesContext.jsx";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Likes - KStore" },
    { name: "description", content: "Your liked products on KStore" },
  ];
}

export default function Likes() {
  const { items, removeLike } = useLikes();
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-orange-600">Favorites</h1>
      {items.length === 0 ? (
        <p className="text-gray-600">You haven't liked any products yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p: any) => (
            <div key={p.id} className="bg-white rounded-xl shadow p-4">
              <img src={p.image} alt={p.title} className="w-full h-48 object-cover rounded" />
              <h3 className="mt-3 font-semibold text-gray-800">{p.title}</h3>
              <p className="text-orange-600 font-bold">${p.price}</p>
              <div className="mt-3 flex gap-3">
                <Link to={`/product/${p.id}`} className="px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100">View</Link>
                <button onClick={() => removeLike(p.id)} className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}


