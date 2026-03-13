import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1e3a8a] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative h-14 w-14 rounded-full bg-white border-4 border-[#f97316] shadow-md flex items-center justify-center p-1 flex-shrink-0">
                <div className="absolute inset-1 rounded-full border-2 border-[#f97316]"></div>
                <img
                  src="https://customer-assets.emergentagent.com/job_madhav-excellence/artifacts/kqbddvzo_Screenshot%202026-02-24%20at%2012.11.15%E2%80%AFPM.png"
                  alt="Madhav Excellence"
                  className="h-10 w-10 object-contain relative z-10"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg">Madhav Excellence</h3>
                <p className="text-xs text-blue-200">Where Knowledge Meets Excellence</p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              A global learning platform providing high-quality education across all subjects, grades, and curricula with focus on holistic development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3 text-blue-200">
              <li>
                <a href="#programs" className="hover:text-[#f97316] transition-colors">Our Programs</a>
              </li>
              <li>
                <a href="#why-choose" className="hover:text-[#f97316] transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#f97316] transition-colors">Success Stories</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#f97316] transition-colors">FAQ</a>
              </li>
              <li>
                <a href="#demo-booking" className="hover:text-[#f97316] transition-colors">Book Demo Class</a>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold text-lg mb-4">Our Programs</h4>
            <ul className="space-y-3 text-blue-200 text-sm">
              <li>Academic Tutoring</li>
              <li>Olympiad Training</li>
              <li>IB/GCSE/CBSE/ICSE Support</li>
              <li>Classical Dance</li>
              <li>Value-Based Learning</li>
              <li>Math Foundations</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4 text-blue-200 text-sm">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[#f97316] flex-shrink-0 mt-0.5" />
                <a href="mailto:info@madhavexcellence.com" className="hover:text-[#f97316] transition-colors">
                  info@madhavexcellence.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#f97316] flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a href="tel:+919275545964" className="hover:text-[#f97316] transition-colors block">
                    +91 92755 45964
                  </a>
                  <a href="tel:+918607448088" className="hover:text-[#f97316] transition-colors block">
                    +91 86074 48088
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#f97316] flex-shrink-0 mt-0.5" />
                <span>Serving students globally across 15+ countries</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3">Follow Us</h5>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#f97316] rounded-full flex items-center justify-center transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#f97316] rounded-full flex items-center justify-center transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#f97316] rounded-full flex items-center justify-center transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#f97316] rounded-full flex items-center justify-center transition-all">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-blue-200 text-sm">
              © {currentYear} Madhav Excellence. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-blue-200">
              <a href="#" className="hover:text-[#f97316] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#f97316] transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-[#f97316] transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
