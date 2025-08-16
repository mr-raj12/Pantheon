'use client';

import React from 'react';

const Footer = () => {
  return (
    <footer id='contact' className=" min-h-80 bg-[#14131c] bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] text-gray-300 py-12 px-6 border-t border-gray-800/30 flex justify-center "
    
    >
      <div className="w-10/12 max-w-7xl mx-auto flex flex-col justify-evenly ">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 my-auto ">
          
          {/* Left Section - Logo & Description */}
          <div className="flex flex-col col-span-2 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#ff6b35] to-[#f7931e] rounded-lg flex items-center justify-center">
                <svg 
                  viewBox="0 0 24 24" 
                  className="w-8 h-8 text-white fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2L3 7L12 12L21 7L12 2Z"/>
                  <path d="M3 17L12 22L21 17"/>
                  <path d="M3 12L12 17L21 12"/>
                </svg>
              </div>
              <div>
                <h3 className="text-[#ffb0c4] font-bold text-xl">
                  Birla Institute of Technology, Mesra
                </h3>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Bitorav is a grand celebration of India's rich cultural heritage, bringing 
              together students from all walks of life to revel in the vibrant essence 
              of tradition and creativity.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {/* Replace '#' with actual links */}
              <a href="#" className="w-10 h-10 bg-gray-800/50 hover:bg-[#ffb0c4]/20 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                <svg className="w-5 h-5 text-gray-400 group-hover:text-[#ffb0c4] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* Add other social SVG links similarly */}
              {/* GitHub */}
              <a href="#" className="w-10 h-10 bg-gray-800/50 hover:bg-[#ffb0c4]/20 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                <svg className="w-5 h-5 text-gray-400 group-hover:text-[#ffb0c4] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.749.1.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.986C24.007 5.367 18.641.001.012.001z"/>
                </svg>
              </a>
              {/* Add other social icons similarly */}
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="flex flex-col col-span-1 gap-4">
            <h4 className="text-[#ffb0c4] font-semibold text-lg mb-2">Quick Links</h4>
            <div className="space-y-3">
              <a href="#" className="text-gray-400 hover:text-[#ffb0c4] transition-colors duration-300 block">About Pantheon</a>
              <a href="#" className="text-gray-400 hover:text-[#ffb0c4] transition-colors duration-300 block">Events & Competitions</a>
              <a href="#" className="text-gray-400 hover:text-[#ffb0c4] transition-colors duration-300 block">Workshops</a>
              <a href="#" className="text-gray-400 hover:text-[#ffb0c4] transition-colors duration-300 block">Schedule</a>
              <a href="#" className="text-gray-400 hover:text-[#ffb0c4] transition-colors duration-300 block">Gallery</a>
              <a href="#" className="text-gray-400 hover:text-[#ffb0c4] transition-colors duration-300 block">Contact Us</a>
            </div>
          </div>

          {/* Right Section - Contact & Support */}
          <div className="flex flex-col col-span-1 gap-6">
            <div>
              <h4 className="text-[#ffb0c4] font-semibold text-lg mb-4">Need Assistance?</h4>
              <p className="text-gray-400 mb-4">Get in touch with our team</p>
              
              <button className="bg-gradient-to-r from-[#ffb0c4] to-[#ff6b96] hover:from-[#ff9bb3] hover:to-[#ff5a85] text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                Virtual Helpdesk
              </button>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm mb-2">Contact Developer:</p>
              <p className="text-[#ffb0c4] font-medium">Mrityunjay Raj</p>
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="border-t border-gray-800/30 pt-8 ">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} BIT Mesra. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-[#ffb0c4] transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-[#ffb0c4] transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-[#ffb0c4] transition-colors duration-300">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
