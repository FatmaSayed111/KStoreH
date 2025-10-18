import React from 'react';

const ProfileHeader = () => {
  return (
    <header className="bg-white">
      {/* Top Banner */}
      <div className="bg-orange-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-sm font-medium">
            Sign up and get 20% off to your first order.{' '}
            <a href="#" className="underline hover:text-orange-200 transition-colors duration-200">
              Sign Up Now
            </a>
          </p>
          <button className="text-white hover:text-orange-200 transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Main Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition-colors duration-200">
                KStore
              </a>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="/" className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium">
                Home
              </a>
              <a href="/products" className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium">
                Products
              </a>
              <a href="/orders" className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium">
                Orders
              </a>
              <a href="/stories" className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium">
                Stories
              </a>
            </nav>
            
            {/* Search Bar */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden sm:block">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-black placeholder-gray-500"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              
              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-gray-100 transition-colors duration-200">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ProfileHeader;
