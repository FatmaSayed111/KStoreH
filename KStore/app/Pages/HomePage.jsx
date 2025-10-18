import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Categories from '../components/Categories';
import BrandsCarousel from '../components/BrandsCarousel';
import FeaturedProducts from '../components/FeaturedProducts';
import RecentOrders from '../components/RecentOrders';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Custom CSS for animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .animate-fade-in-left {
          animation: fadeInLeft 0.6s ease-out;
        }
        
        .animate-fade-in-right {
          animation: fadeInRight 0.6s ease-out;
        }
        
        .animate-delay-100 {
          animation-delay: 0.1s;
        }
        
        .animate-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animate-delay-300 {
          animation-delay: 0.3s;
        }
        
        .animate-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animate-delay-500 {
          animation-delay: 0.5s;
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #ff914d;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #e67e22;
        }
      `}</style>
      
      <Header />
      <main>
        <HeroSection />
        <div className="animate-fade-in-up animate-delay-100">
          <Categories />
        </div>
        <div className="animate-fade-in-up animate-delay-200">
          <BrandsCarousel />
        </div>
        <div className="animate-fade-in-up animate-delay-300">
          <FeaturedProducts />
        </div>
        <div className="animate-fade-in-up animate-delay-400">
          <RecentOrders />
        </div>
      </main>
      <div className="animate-fade-in-up animate-delay-500">
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
