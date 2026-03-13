import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { faqs } from '../mockData';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1e3a8a] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Get answers to common questions about our programs and services
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={`item-${faq.id}`}
              className="bg-gradient-to-r from-blue-50 to-white border border-blue-100 rounded-xl px-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left text-[#1e3a8a] font-semibold hover:text-[#f97316] transition-colors py-5 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-12 text-center p-8 bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl">
          <h3 className="text-2xl font-bold text-[#1e3a8a] mb-3">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Our team is here to help you. Contact us anytime!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm">
            <a href="mailto:geeksokgeeks@gmail.com" className="text-[#f97316] font-semibold hover:underline">
              geeksokgeeks@gmail.com
            </a>
            <span className="hidden sm:inline text-gray-400">|</span>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
              <a href="tel:+919275545964" className="text-[#f97316] font-semibold hover:underline">
                +91 92755 45964
              </a>
              <a href="tel:+918607448088" className="text-[#f97316] font-semibold hover:underline">
                +91 86074 48088
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
