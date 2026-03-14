import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../mockData';
import { Card, CardContent } from './ui/card';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1e3a8a] mb-4">
            Student Success Stories
          </h2>
          <p className="text-lg text-gray-600">
            Hear from parents and students who have transformed their learning journey with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/60 to-transparent"></div>
                  
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-[#f97316] rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="w-5 h-5 text-white fill-white" />
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-4 left-4 flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, index) => (
                      <Star key={index} className="w-5 h-5 text-[#f97316] fill-[#f97316]" />
                    ))}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 space-y-4">
                  <p className="text-gray-700 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <div className="font-bold text-[#1e3a8a]">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.grade}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Join successful students worldwide and start your learning journey today
          </p>
          <a
            href="https://youtube.com/@vaibhav_chawla?si=CRIMB4vPGBA-W739"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 font-semibold text-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span>Watch More Success Stories on YouTube</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
