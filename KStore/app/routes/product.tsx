import React from "react";
// @ts-expect-error JSX module without types
import AllProducts from "../components/AllProducts";

export function meta() {
  return [
    { title: "Products - KStore" },
    { name: "description", content: "Browse all products available on KStore" },
  ];
}

export default function ProductsRoute() {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-orange-600">Products</h1>
      <AllProducts />
    </main>
  );
}
