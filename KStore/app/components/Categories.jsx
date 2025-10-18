import React, { useEffect, useState } from "react";

const Categories = () => {
  const [categories, setCategories] = useState([]);

  // 🔹 Fetch categories from API
  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data.slice(0, 4))) // نعرض أول 4 كاتيجوري فقط
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <a
            href="/categories"
            className="text-orange-500 hover:text-orange-600 font-medium transition-colors duration-200"
          >
            View All Categories →
          </a>
        </div>

        {/* 🧩 شبكة الكاتيجوري */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
            >
              <a href={`/category/${category.id}`} className="block">
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  {/* ✅ صورة من الـ API */}
                  <div className="aspect-square flex items-center justify-center overflow-hidden bg-gray-100">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {}
                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900 group-hover:text-orange-500 transition-colors duration-300">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
