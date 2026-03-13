import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

const Navbar = ({ onBookDemo }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="relative h-14 w-14 rounded-full bg-white border-4 border-[#1e3a8a] shadow-md flex items-center justify-center p-1">
              <div className="absolute inset-1 rounded-full border-2 border-[#1e3a8a]"></div>
              <img
                src="https://customer-assets.emergentagent.com/job_madhav-excellence/artifacts/kqbddvzo_Screenshot%202026-02-24%20at%2012.11.15%E2%80%AFPM.png"
                alt="Madhav Excellence"
                className="h-10 w-10 object-contain relative z-10"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-[#1e3a8a]">Madhav Excellence</h1>
              <p className="text-xs text-gray-600">Where Knowledge Meets Excellence</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('programs')}
              className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium"
            >
              Programs
            </button>
            <button
              onClick={() => scrollToSection('why-choose')}
              className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium"
            >
              Why Us
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium"
            >
              Success Stories
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium"
            >
              FAQ
            </button>
            <Button
              onClick={onBookDemo}
              className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold px-6 transition-colors"
            >
              Book Free Demo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('programs')}
                className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium text-left"
              >
                Programs
              </button>
              <button
                onClick={() => scrollToSection('why-choose')}
                className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium text-left"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium text-left"
              >
                Success Stories
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-gray-700 hover:text-[#1e3a8a] transition-colors font-medium text-left"
              >
                FAQ
              </button>
              <Button
                onClick={onBookDemo}
                className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold transition-colors w-full"
              >
                Book Free Demo
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
