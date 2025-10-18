import React from 'react';
import { Link } from "react-router";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
// @ts-expect-error JSX modules
import { useCart } from "../context/CartContext.jsx";
// @ts-expect-error JSX modules
import { useLikes } from "../context/LikesContext.jsx";

const Header = () => {
  const { items: cartItems } = useCart();
  const { items: likeItems } = useLikes();
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-orange-500 text-white text-center py-2 text-sm font-medium">
        Sign up and get 20% off your first order.{" "}
        <Link to="/signup" className="underline font-semibold hover:text-gray-100">
          Sign up now
        </Link>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition-colors duration-200"
            >
              KStore
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Home
            </Link>
            <Link
              to="/categories"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Categories
            </Link>
            <Link
              to="/product"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Product
            </Link>
            <Link
              to="/orders"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Orders
            </Link>
            <Link
              to="/stories"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Stories
            </Link>
          </nav>

          {/* Right Section (Search + Icons) */}
          <div className="flex items-center space-x-6">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-black placeholder-gray-500"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-8 text-orange-500">
              {/* Login */}
              <Link to="/login" className="flex items-center gap-2 font-bold hover:text-orange-600 transition">
                <FaUser size={24} />
                <span>Login</span>
              </Link>

              {/* Cart */}
              <Link to="/cart" className="relative flex items-center gap-2 hover:text-orange-600 transition">
                <FaShoppingCart size={24} />
                <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {cartItems.length}
                </span>
              </Link>

              {/* Favorites */}
              <Link to="/likes" className="relative flex items-center gap-2 hover:text-orange-600 transition">
                <FaHeart size={24} />
                <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {likeItems.length}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
