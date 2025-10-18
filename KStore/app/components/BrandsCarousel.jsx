import React from 'react';
import { Link } from 'react-router';

const BrandsCarousel = () => {
  const brands = [
    { name: "Nike", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
    { name: "Zara", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg" },
    { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
    { name: "Chanel", logo: "https://upload.wikimedia.org/wikipedia/commons/8/84/Chanel_logo_interlocking_cs.svg" },
    { name: "Bershka", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Bershka_logo.svg" },
    { name: "H&M", logo: "https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted Brands
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Shop from the world's most trusted and popular brands
          </p>
        </div>
        
        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {brands.map((brand, index) => (
            <Link
              key={index}
              to={`/product?search=${encodeURIComponent(brand.name)}`}
              className="bg-gray-50 rounded-xl p-6 flex items-center justify-center hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="max-h-10 w-auto object-contain transition-transform duration-200 hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = "https://placehold.co/200x80?text=" + encodeURIComponent(brand.name);
                }}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsCarousel;
