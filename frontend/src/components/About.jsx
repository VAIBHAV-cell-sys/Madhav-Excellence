import React from 'react';
import { CheckCircle } from 'lucide-react';

const About = () => {
  const highlights = [
    'Academic excellence across all subjects and grades',
    'Skill development through specialized programs',
    'Value-based education for character building',
    'Global curriculum expertise (IB, GCSE, CBSE, ICSE)',
    'Personalized learning approach for every student',
    'Small batch sizes ensuring individual attention'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block bg-[#f97316] text-white px-4 py-2 rounded-full text-sm font-semibold">
              About Madhav Excellence
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-[#1e3a8a] leading-tight">
              Building Tomorrow's Leaders Through
              <span className="text-[#f97316]"> Quality Education</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Madhav Excellence is a global learning platform dedicated to providing high-quality education across multiple subjects, boards, and disciplines.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Our mission is to combine <span className="font-semibold text-[#1e3a8a]">academic excellence</span>, <span className="font-semibold text-[#1e3a8a]">skill development</span>, and <span className="font-semibold text-[#1e3a8a]">value-based learning</span> to help students become confident, knowledgeable, and responsible individuals.
            </p>

            <div className="space-y-3 pt-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-[#f97316] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-[#f97316] hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-[#1e3a8a] mb-2">98%</div>
              <div className="text-gray-600 font-medium">Success Rate</div>
              <div className="text-sm text-gray-500 mt-2">Student improvement guaranteed</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-[#1e3a8a] hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-[#1e3a8a] mb-2">15+</div>
              <div className="text-gray-600 font-medium">Countries Served</div>
              <div className="text-sm text-gray-500 mt-2">Global reach and impact</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-[#f97316] hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-[#1e3a8a] mb-2">1-on-1</div>
              <div className="text-gray-600 font-medium">Personal Tutoring</div>
              <div className="text-sm text-gray-500 mt-2">Individual attention available</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-[#1e3a8a] hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-[#1e3a8a] mb-2">4-5</div>
              <div className="text-gray-600 font-medium">Batch Size</div>
              <div className="text-sm text-gray-500 mt-2">Personalized attention</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
