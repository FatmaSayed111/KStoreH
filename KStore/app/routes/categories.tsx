import type { Route } from "./+types/categories";
import React from "react";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "All Categories - KStore" },
    { name: "description", content: "Browse product categories on KStore" },
  ];
}

export default function CategoriesPage() {
  const [categories, setCategories] = React.useState<any[]>([]);
  React.useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((r) => r.json())
      .then((data) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  return (
    <main className="pt-16 p-4 container mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-orange-600">All Categories</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((c: any) => (
          <div key={c.id} className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
            <img src={c.image} alt={c.name} className="w-full h-40 object-cover rounded" />
            <h3 className="mt-3 font-semibold text-gray-800">{c.name}</h3>
            <Link
              to={`/product?category=${encodeURIComponent(c.id)}`}
              className="inline-block mt-3 px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600"
            >
              View Products
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}



