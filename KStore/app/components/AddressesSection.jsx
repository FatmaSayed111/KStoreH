import React from 'react';

const AddressesSection = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Addresses</h3>
      
      {/* Existing Address */}
      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 mb-1">Obour City</h4>
            <p className="text-gray-600 text-sm">
              oooo, obouuuse, obbmm, 11828, oboo022
            </p>
          </div>
        </div>
      </div>
      
      {/* Add Address Button */}
      <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-300 font-medium flex items-center space-x-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span>Add Address</span>
      </button>
    </div>
  );
};

export default AddressesSection;
