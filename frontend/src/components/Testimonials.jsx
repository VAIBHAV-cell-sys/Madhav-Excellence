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
          <p className="text-lg text-gray-600 mb-4">
            Join thousands of successful students and start your learning journey today
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
