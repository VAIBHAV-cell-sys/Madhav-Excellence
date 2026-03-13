import React from 'react';
import { User, Users, GraduationCap, Globe, Sparkles, Lightbulb } from 'lucide-react';
import { features } from '../mockData';

const iconComponents = {
  User,
  Users,
  GraduationCap,
  Globe,
  Sparkles,
  Lightbulb
};

const WhyChoose = () => {
  return (
    <section id="why-choose" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1e3a8a] mb-4">
            Why Choose Madhav Excellence?
          </h2>
          <p className="text-lg text-gray-600">
            We go beyond traditional tutoring to provide a complete learning experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = iconComponents[feature.icon];
            
            return (
              <div
                key={feature.id}
                className="group relative bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-blue-100 hover:border-[#f97316] transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#1e3a8a] mb-3 group-hover:text-[#f97316] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Decorative element */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-[#f97316]/5 rounded-full blur-2xl group-hover:bg-[#f97316]/10 transition-all"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
