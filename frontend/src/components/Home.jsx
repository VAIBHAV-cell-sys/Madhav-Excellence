import React, { useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Programs from './Programs';
import About from './About';
import WhyChoose from './WhyChoose';
import Testimonials from './Testimonials';
import DemoBooking from './DemoBooking';
import FAQ from './FAQ';
import Footer from './Footer';

const Home = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookDemo = () => {
    scrollToSection('demo-booking');
  };

  const handleExplorePrograms = () => {
    scrollToSection('programs');
  };

  return (
    <div className="min-h-screen">
      <Navbar onBookDemo={handleBookDemo} />
      <Hero onBookDemo={handleBookDemo} onExplorePrograms={handleExplorePrograms} />
      <About />
      <Programs />
      <WhyChoose />
      <Testimonials />
      <DemoBooking />
      <FAQ />
      <Footer />
      
      {/* Floating CTA Button */}
      <button
        onClick={handleBookDemo}
        className="fixed bottom-8 right-8 bg-[#f97316] hover:bg-[#ea580c] text-white px-6 py-4 rounded-full shadow-2xl font-bold z-40 transition-all transform hover:scale-110 hidden md:flex items-center space-x-2"
      >
        <span>📚</span>
        <span>Book Demo</span>
      </button>
    </div>
  );
};

export default Home;
