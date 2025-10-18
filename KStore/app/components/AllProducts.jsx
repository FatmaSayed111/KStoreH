import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
// @ts-expect-error JSX modules
import { useLikes } from "../context/LikesContext.jsx";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const { toggleLike, isLiked } = useLikes();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category");
    const url = category
      ? `https://api.escuelajs.co/api/v1/products/?categoryId=${category}`
      : "https://api.escuelajs.co/api/v1/products";
    fetch(url)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, [location.search]);

  const [query, setQuery] = useState("");
  
  // Get search param from URL
  const searchParam = new URLSearchParams(location.search).get('search');
  const effectiveQuery = searchParam || query;
  
  const filtered = products.filter((p) =>
    [p.title, p.category?.name].filter(Boolean).join(" ").toLowerCase().includes(effectiveQuery.toLowerCase())
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        All Products
      </h2>

      <div className="max-w-3xl mx-auto mb-10">
        <div className="relative">
          <input
            value={effectiveQuery}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search products…"
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 overflow-hidden"
          >
            <img
              src={product.images?.[0] || "https://placehold.co/600x400"}
              alt={product.title}
              className="w-full h-64 object-cover rounded-t-xl"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
              <p className="text-gray-600 mb-3">${product.price}</p>
              <button
                onClick={() => toggleLike({ id: product.id, title: product.title, price: product.price, image: product.images?.[0] })}
                className={`mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm ${
                  isLiked(product.id) ? "bg-red-500 text-white border-red-500" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {isLiked(product.id) ? "❤️ Liked" : "🤍 Like"}
              </button>
              <div className="flex gap-3">
                <Link
                  to={`/product/${product.id}`}
                  className="inline-block bg-gray-100 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-200 transition"
                >
                  View Details
                </Link>
                <Link
                  to={`/product/${product.id}`}
                  className="inline-block bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition"
                >
                  Add to cart
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllProducts;
