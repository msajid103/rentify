import React, { useState } from 'react';
import { Home,Menu, X, ArrowRight} from 'lucide-react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-2 rounded-lg">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Rentify
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-12">
            <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">
              Features
            </a>
            <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">
              About Us
            </a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">
              Contact
            </a>
            <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors">
              FAQ's
            </a>
            <Link to="/signin" className="text-gray-600 hover:text-blue-600 transition-colors">
              Sign In
            </Link>
            <Link to="/signup" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" className="block text-gray-600 hover:text-blue-600 transition-colors">Features</a>
            <a href="#about" className="block text-gray-600 hover:text-blue-600 transition-colors">About Us</a>
            <a href="#contact" className="block text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
            <a href="#faq" className="block text-gray-600 hover:text-blue-600 transition-colors">FAQ's</a>
            <a href="#signin" className="block text-gray-600 hover:text-blue-600 transition-colors">Sign In</a>
            <button className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};


export default NavBar;
