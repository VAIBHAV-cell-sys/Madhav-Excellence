import React from 'react';
import { BookOpen, Trophy, Globe, Music, Heart, Calculator } from 'lucide-react';
import { programs } from '../mockData';
import { Card, CardContent } from './ui/card';

const iconComponents = {
  BookOpen,
  Trophy,
  Globe,
  Music,
  Heart,
  Calculator
};

const Programs = () => {
  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1e3a8a] mb-4">
            Our Programs
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive learning solutions designed to help students excel academically and develop holistically
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => {
            const IconComponent = iconComponents[program.icon];
            
            return (
              <Card
                key={program.id}
                className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-[#f97316] rounded-xl flex items-center justify-center shadow-lg">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-[#1e3a8a] mb-3 group-hover:text-[#f97316] transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {program.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Curricula Support Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl p-8 shadow-lg">
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-[#1e3a8a] mb-4">
              Supporting Multiple Global Curricula
            </h3>
            <p className="text-gray-600 mb-6">
              We provide expert guidance across all major educational boards and curricula
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['IB', 'GCSE', 'CBSE', 'ICSE', 'International Schools'].map((curriculum) => (
                <div
                  key={curriculum}
                  className="bg-white px-6 py-3 rounded-full shadow-md font-semibold text-[#1e3a8a] border-2 border-[#1e3a8a]/10 hover:border-[#f97316] hover:text-[#f97316] transition-all"
                >
                  {curriculum}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
