import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#F97316] text-white">
      {/* Upper Section - Orange Background */}
      <div className="bg-[#F97316] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Information */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-4xl font-bold text-white mb-2">KStore</h3>
                <p className="text-orange-100 text-sm leading-relaxed mb-6">
                  A Better Way to Shop Online.
                </p>
                
                {/* Follow Us Section */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-4">Follow Us</h4>
                  <div className="flex space-x-3">
                    <a href="#" className="w-10 h-10 border border-white bg-transparent rounded-full flex items-center justify-center hover:bg-white hover:text-orange-500 transition-colors duration-300">
                      <span className="text-white font-bold text-sm">in</span>
                    </a>
                    <a href="#" className="w-10 h-10 border border-white bg-transparent rounded-full flex items-center justify-center hover:bg-white hover:text-orange-500 transition-colors duration-300">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-10 h-10 border border-white bg-transparent rounded-full flex items-center justify-center hover:bg-white hover:text-orange-500 transition-colors duration-300">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-10 h-10 border border-white bg-transparent rounded-full flex items-center justify-center hover:bg-white hover:text-orange-500 transition-colors duration-300">
                      <span className="text-white font-bold text-sm">f</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Resources */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/" className="text-orange-100 hover:text-white transition-colors duration-200">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-orange-100 hover:text-white transition-colors duration-200">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/faqs" className="text-orange-100 hover:text-white transition-colors duration-200">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="/terms" className="text-orange-100 hover:text-white transition-colors duration-200">
                    Terms and Conditions
                  </a>
                </li>
                <li>
                  <a href="/download" className="text-orange-100 hover:text-white transition-colors duration-200">
                    Link to download the store
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Contact Us */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-orange-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-orange-100">01012488756</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-orange-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-orange-100">01147317504</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-orange-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-orange-100">Kstore@gmail.com</span>
                </li>
              </ul>
            </div>
            
            {/* Stay Updated */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Stay Updated</h4>
              <p className="text-orange-100 text-sm mb-4">
                Subscribe now and get 10% off your first order!
              </p>
              
              {/* Subscription Form */}
              <div className="flex gap-0">
                <div className="relative flex-1">
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-12 py-3 border border-white bg-transparent text-white placeholder-orange-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent rounded-l-lg"
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-orange-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <button className="bg-white text-orange-500 px-6 py-3 hover:bg-gray-100 transition-colors duration-300 font-medium rounded-r-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Section - Darker Orange Background */}
      <div className="bg-orange-600 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-orange-100 text-sm mb-4 md:mb-0">
              © 2025 All rights reserved. Terms of Use and Privacy Policy
            </p>
            <div className="flex space-x-4 text-orange-100 text-sm">
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy</a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms</a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors duration-200">Sitemap</a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors duration-200">Purchase</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

