import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 2))) // عرض أول 2 فقط
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
        <Link
          to="/product"
          className="text-orange-500 font-semibold hover:text-orange-600 transition"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden"
          >
            <img
              src={product.images?.[0] || "https://placehold.co/600x400"}
              alt={product.title}
              className="w-full h-64 object-cover rounded-xl"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
              <p className="text-gray-600 mb-3">${product.price}</p>
              <Link
                to={`/product/${product.id}`}
                className="inline-block bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
