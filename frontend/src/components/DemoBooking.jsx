import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { curricula, subjects } from '../mockData';
import { useToast } from '../hooks/use-toast';
import { CheckCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DemoBooking = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    grade: '',
    curriculum: '',
    subject: '',
    parentName: '',
    phone: '',
    email: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Submit to backend
      const response = await axios.post(`${API}/demo-bookings`, formData);
      
      if (response.data.success) {
        // Show success toast
        toast({
          title: "Demo Class Booked Successfully! 🎉",
          description: response.data.message,
          duration: 6000,
        });

        // Reset form
        setFormData({
          studentName: '',
          grade: '',
          curriculum: '',
          subject: '',
          parentName: '',
          phone: '',
          email: ''
        });
      }
    } catch (error) {
      console.error('Demo booking error:', error);
      toast({
        title: "Booking Failed",
        description: error.response?.data?.detail || "Something went wrong. Please try again or contact us directly.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="demo-booking" className="py-20 bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f97316]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-2 text-white space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
              Book Your Free
              <span className="block text-[#f97316]">Demo Class Today!</span>
            </h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              Experience our personalized teaching approach and see the difference quality education makes.
            </p>
            
            <div className="space-y-4 pt-4">
              {[
                'One-on-one personalized tutoring available',
                'Small batch classes (4-5 students only)',
                'Customized learning plan for your child',
                'No obligation - completely free demo',
                'Available for all grades and subjects'
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[#f97316] flex-shrink-0" />
                  <span className="text-blue-100">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="studentName" className="text-[#1e3a8a] font-semibold">
                      Student Name *
                    </Label>
                    <Input
                      id="studentName"
                      required
                      value={formData.studentName}
                      onChange={(e) => handleChange('studentName', e.target.value)}
                      placeholder="Enter student's name"
                      className="border-gray-300 focus:border-[#f97316] focus:ring-[#f97316]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grade" className="text-[#1e3a8a] font-semibold">
                      Grade *
                    </Label>
                    <Input
                      id="grade"
                      required
                      value={formData.grade}
                      onChange={(e) => handleChange('grade', e.target.value)}
                      placeholder="e.g., Grade 8"
                      className="border-gray-300 focus:border-[#f97316] focus:ring-[#f97316]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="curriculum" className="text-[#1e3a8a] font-semibold">
                      Curriculum *
                    </Label>
                    <Select
                      required
                      value={formData.curriculum}
                      onValueChange={(value) => handleChange('curriculum', value)}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-[#f97316] focus:ring-[#f97316]">
                        <SelectValue placeholder="Select curriculum" />
                      </SelectTrigger>
                      <SelectContent>
                        {curricula.map((curr) => (
                          <SelectItem key={curr.id} value={curr.code}>
                            {curr.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-[#1e3a8a] font-semibold">
                      Subject of Interest *
                    </Label>
                    <Select
                      required
                      value={formData.subject}
                      onValueChange={(value) => handleChange('subject', value)}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-[#f97316] focus:ring-[#f97316]">
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject, index) => (
                          <SelectItem key={index} value={subject}>
                            {subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parentName" className="text-[#1e3a8a] font-semibold">
                    Parent/Guardian Name *
                  </Label>
                  <Input
                    id="parentName"
                    required
                    value={formData.parentName}
                    onChange={(e) => handleChange('parentName', e.target.value)}
                    placeholder="Enter parent's name"
                    className="border-gray-300 focus:border-[#f97316] focus:ring-[#f97316]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#1e3a8a] font-semibold">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+1 (234) 567-890"
                      className="border-gray-300 focus:border-[#f97316] focus:ring-[#f97316]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#1e3a8a] font-semibold">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="your.email@example.com"
                      className="border-gray-300 focus:border-[#f97316] focus:ring-[#f97316]"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-lg py-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    'Book Free Demo Class'
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By submitting this form, you agree to our terms and privacy policy.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoBooking;
