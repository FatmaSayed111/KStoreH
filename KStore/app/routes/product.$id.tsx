import type { Route } from "./+types/product.$id";
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
// @ts-expect-error using JSX module without types
import { useCart } from "../context/CartContext.jsx";
// @ts-expect-error using JSX module without types
import { useLikes } from "../context/LikesContext.jsx";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product Details - KStore" },
    { name: "description", content: "View product details on KStore" },
  ];
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toggleLike, isLiked } = useLikes();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.statusText)))
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((e) => {
        setError(String(e));
        setLoading(false);
      });
  }, [id]);

  const colors = useMemo(() => {
    // Derive a palette from title hash as API doesn't provide colors
    if (!product) return [];
    const seeds = ["#111827", "#4B5563", "#9CA3AF", "#F59E0B"];
    return seeds;
  }, [product]);

  const sizes = ["14.5 inch", "15 inch", "16.5 inch"];

  const handleAddToCart = () => {
    if (!product) return;
    const chosenColor = selectedColor || colors[0] || "default";
    const chosenSize = selectedSize || sizes[1];
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images?.[0],
      selectedColor: chosenColor,
      selectedSize: chosenSize,
      quantity,
    });
    navigate("/cart");
  };

  if (loading) {
    return (
      <main className="pt-16 p-4 container mx-auto">
        <p className="text-gray-600">Loading...</p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="pt-16 p-4 container mx-auto">
        <p className="text-red-600">Failed to load product.</p>
      </main>
    );
  }

  return (
    <main className="pt-10 p-4 container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <img
            src={product.images?.[0] || "https://placehold.co/600x600"}
            alt={product.title}
            className="w-full h-auto rounded-xl shadow"
          />

          {product.images?.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.slice(0, 4).map((img: any, idx: number) => (
                <img key={idx} src={img} alt="thumb" className="w-20 h-20 object-cover rounded-lg border" />
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{product.title}</h1>
          <p className="text-sm text-gray-500 mt-1">{product.category?.name}</p>
          <p className="mt-4 text-2xl font-bold text-orange-600">${product.price}</p>
          <p className="mt-4 text-gray-700 leading-relaxed">{product.description}</p>

          <button
            onClick={() => toggleLike({ id: product.id, title: product.title, price: product.price, image: product.images?.[0] })}
            className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition ${
              isLiked(product.id) ? "bg-red-500 text-white border-red-500" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {isLiked(product.id) ? "❤️ Liked" : "🤍 Like"}
          </button>

          <div className="mt-6">
            <p className="font-medium text-gray-800">Color:</p>
            <div className="mt-2 flex gap-3">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`w-8 h-8 rounded-full border-2 ${selectedColor === c ? "border-orange-500" : "border-gray-300"}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="font-medium text-gray-800">Size:</p>
            <div className="mt-2 flex gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-3 py-1 rounded-full border ${selectedSize === s ? "border-orange-500 text-orange-600" : "border-gray-300 text-gray-700"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center border rounded-lg">
              <button className="px-3 py-2" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
              <span className="px-4 py-2 min-w-10 text-center">{quantity}</span>
              <button className="px-3 py-2" onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}


