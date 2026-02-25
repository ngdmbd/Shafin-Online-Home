/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Monitor, Users, Headphones, CheckCircle, Star, Facebook, Twitter, Instagram, Linkedin, Code, Lightbulb, Wrench } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-800 tracking-tight">Shafin Online</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-slate-600 hover:text-blue-800 font-medium transition-colors">Home</a>
              <a href="#services" className="text-slate-600 hover:text-blue-800 font-medium transition-colors">Services</a>
              <a href="#about" className="text-slate-600 hover:text-blue-800 font-medium transition-colors">About</a>
              <button className="bg-blue-800 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm hover:shadow-md flex items-center gap-2">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-blue-800 focus:outline-none"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute top-full left-0 right-0 shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#home" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-blue-800 hover:bg-slate-50 rounded-md">Home</a>
              <a href="#services" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-blue-800 hover:bg-slate-50 rounded-md">Services</a>
              <a href="#about" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-blue-800 hover:bg-slate-50 rounded-md">About</a>
              <div className="px-3 mt-4">
                <button className="w-full bg-blue-800 text-white px-6 py-3 rounded-md font-medium text-center">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-12 lg:mb-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-medium text-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
                Welcome to Shafin Online
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Empowering Your <span className="text-blue-800">Digital Journey</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
                We provide cutting-edge digital solutions, expert consulting, and reliable tech support to help your business thrive in the modern digital landscape.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-800 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  Start Your Project <ArrowRight size={20} />
                </button>
                <button className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100/50 rounded-3xl transform rotate-3 scale-105"></div>
              <img 
                src="https://picsum.photos/seed/dashboard/800/600" 
                alt="Professional Dashboard" 
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating elements for visual interest */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Projects Completed</p>
                  <p className="text-xl font-bold text-slate-900">500+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Bar */}
      <section className="bg-blue-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-blue-700/50">
            <div className="flex flex-col items-center justify-center p-4">
              <Users className="text-blue-300 mb-3" size={32} />
              <h3 className="text-4xl font-bold text-white mb-1">10k+</h3>
              <p className="text-blue-200 font-medium">Active Users</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <Monitor className="text-blue-300 mb-3" size={32} />
              <h3 className="text-4xl font-bold text-white mb-1">50+</h3>
              <p className="text-blue-200 font-medium">Premium Services</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <Headphones className="text-blue-300 mb-3" size={32} />
              <h3 className="text-4xl font-bold text-white mb-1">24/7</h3>
              <p className="text-blue-200 font-medium">Expert Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-800 font-semibold tracking-wide uppercase text-sm mb-2">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Solutions Tailored for You</h3>
            <p className="text-lg text-slate-600">We offer a comprehensive suite of services designed to elevate your brand and streamline your operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors">
                <Code size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Digital Solutions</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Custom web and mobile applications built with modern technologies to solve your unique business challenges.
              </p>
              <a href="#" className="text-blue-800 font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                Learn more <ArrowRight size={16} />
              </a>
            </div>

            {/* Service 2 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors">
                <Lightbulb size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Online Consulting</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Strategic guidance to help you navigate digital transformation, optimize processes, and accelerate growth.
              </p>
              <a href="#" className="text-blue-800 font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                Learn more <ArrowRight size={16} />
              </a>
            </div>

            {/* Service 3 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors">
                <Wrench size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Tech Support</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Reliable, round-the-clock technical assistance to ensure your systems run smoothly without interruption.
              </p>
              <a href="#" className="text-blue-800 font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0 relative">
              <img 
                src="https://picsum.photos/seed/teamwork/800/900" 
                alt="Team Collaboration" 
                className="rounded-2xl shadow-lg object-cover w-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl hidden md:block max-w-xs">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full text-blue-800">
                    <Star size={24} fill="currentColor" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Top Rated</h5>
                    <p className="text-sm text-slate-500">By 500+ Clients</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 italic">"Shafin Online transformed our business completely."</p>
              </div>
            </div>

            <div>
              <h2 className="text-blue-800 font-semibold tracking-wide uppercase text-sm mb-2">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Dedicated to Your Success</h3>
              <p className="text-lg text-slate-600 mb-8">
                We don't just deliver services; we partner with you to achieve your business goals. Our approach combines technical expertise with deep industry knowledge.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">
                      <CheckCircle size={20} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Proven Track Record</h4>
                    <p className="text-slate-600">Years of experience delivering successful projects across various industries.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">
                      <Users size={20} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Expert Team</h4>
                    <p className="text-slate-600">A dedicated group of professionals passionate about technology and innovation.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">
                      <Monitor size={20} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Modern Technologies</h4>
                    <p className="text-slate-600">We utilize the latest tools and frameworks to build scalable, future-proof solutions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-800 font-semibold tracking-wide uppercase text-sm mb-2">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Our Clients Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <div className="flex text-yellow-400 mb-6">
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
              </div>
              <p className="text-slate-700 mb-6 italic">
                "The team at Shafin Online delivered our project on time and exceeded our expectations. Their technical expertise is unmatched."
              </p>
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/user1/100/100" alt="Sarah Johnson" className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h5 className="font-bold text-slate-900">Sarah Johnson</h5>
                  <p className="text-sm text-slate-500">CEO, TechStart</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <div className="flex text-yellow-400 mb-6">
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
              </div>
              <p className="text-slate-700 mb-6 italic">
                "Their consulting services helped us streamline our operations and increase our revenue by 30% in just six months."
              </p>
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/user2/100/100" alt="Michael Chen" className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h5 className="font-bold text-slate-900">Michael Chen</h5>
                  <p className="text-sm text-slate-500">Director, Growth Inc</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 md:hidden lg:block">
              <div className="flex text-yellow-400 mb-6">
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
              </div>
              <p className="text-slate-700 mb-6 italic">
                "24/7 support that actually solves problems. We've never felt more secure with our IT infrastructure."
              </p>
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/user3/100/100" alt="Emily Davis" className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h5 className="font-bold text-slate-900">Emily Davis</h5>
                  <p className="text-sm text-slate-500">Operations Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-blue-100 mb-10">Join thousands of satisfied customers who have chosen Shafin Online for their digital needs.</p>
          <button className="bg-white text-blue-800 hover:bg-slate-50 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2">
            Get Started Today <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <span className="text-2xl font-bold text-white tracking-tight mb-4 block">Shafin Online</span>
              <p className="text-slate-400 mb-6">Empowering your digital journey with innovative solutions and expert guidance.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News & Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Digital Solutions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Online Consulting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tech Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Custom Development</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Shafin Online. All rights reserved.</p>
            <p className="mt-2 md:mt-0 text-sm text-slate-500">Designed with precision and care.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
