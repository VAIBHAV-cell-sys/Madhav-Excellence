import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ChevronRight, Star, GraduationCap } from 'lucide-react';
import { heroImages } from '../mockData';

const Hero = ({ onBookDemo, onExplorePrograms }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative pt-20 min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-blue-100">
              <Star className="w-4 h-4 text-[#f97316] fill-[#f97316]" />
              <span className="text-sm font-medium text-gray-700">Trusted by Students Worldwide</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1e3a8a] leading-tight">
              Holistic Learning for
              <span className="block text-[#f97316] mt-2">Academic Excellence</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Helping students across the world master academics, develop skills, and build strong values through personalized learning across all grades and curricula.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onBookDemo}
                size="lg"
                className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Book Free Demo Class
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={onExplorePrograms}
                size="lg"
                variant="outline"
                className="border-2 border-[#1e3a8a] text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white font-semibold px-8 py-6 text-lg transition-all"
              >
                Explore Programs
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-[#1e3a8a]">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#1e3a8a]">15+</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#1e3a8a]">4-5</div>
                <div className="text-sm text-gray-600">Batch Size</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image Carousel */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {heroImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Student learning ${index + 1}`}
                  className={`w-full h-[500px] object-cover transition-opacity duration-1000 ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'
                  }`}
                />
              ))}
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/20 to-transparent"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 animate-float">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#f97316] rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">5.0 Rating</div>
                  <div className="text-xs text-gray-600">From Parents</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#1e3a8a] rounded-full flex items-center justify-center text-white font-bold text-lg">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Expert Teachers</div>
                  <div className="text-xs text-gray-600">Quality Education</div>
                </div>
              </div>
            </div>

            {/* Image indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
