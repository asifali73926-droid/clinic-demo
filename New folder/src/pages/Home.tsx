import React, { useRef, useState } from 'react';
import { ArrowRight, Calendar, Instagram, Facebook, MessageCircle, Phone, Heart, Shield, Sparkles, Star } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { services } from '../data/servicesData';

gsap.registerPlugin(ScrollTrigger);

import ComparisonSlider from '../components/ComparisonSlider';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.fromTo('.hero-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.2 })
      .fromTo('.hero-title', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .fromTo('.hero-btn', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.6');

    gsap.fromTo('.pillar-card', 
      { y: 40, opacity: 0 },
      {
        scrollTrigger: { trigger: '.pillars-section', start: 'top 80%' },
        y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out'
      }
    );

    gsap.fromTo('.transform-card', 
      { y: 40, opacity: 0, scale: 0.95 },
      {
        scrollTrigger: { trigger: '.transform-section', start: 'top 80%' },
        y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out'
      }
    );

    gsap.fromTo('.final-desc > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: { trigger: '.final-section', start: 'top 85%' },
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out'
      }
    );

    // Hero background animation
    gsap.to('.hero-bg-img', {
      scale: 1.1,
      duration: 20,
      ease: 'none',
      repeat: -1,
      yoyo: true
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 overflow-hidden bg-stone-900">
          <img 
            src="https://i.ibb.co/dwHbq6sJ/b3fbf31e-9fc1-494d-8eab-2c299df814d8.jpg" 
            alt="Dental Clinic" 
            className="hero-bg-img w-full h-full object-cover object-center opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-teal-900/30 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-stone-900/10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="hero-badge inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md text-white px-5 py-2 rounded-full text-sm font-medium mb-8 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              <span>Accepting New Patients in Cityville</span>
            </div>
            
            <h1 className="hero-title text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white leading-tight mb-6 md:mb-8 drop-shadow-lg">
              Pain-Free Dental Care <br className="hidden sm:block" />
              <span className="text-teal-300 italic">You Can Trust.</span>
            </h1>
            
            <p className="hero-desc text-lg sm:text-xl md:text-2xl text-stone-200 mb-10 md:mb-12 leading-relaxed max-w-2xl mx-auto drop-shadow-md font-light px-2">
              Advanced treatment with experienced dentists in Cityville. Trusted by 1000+ patients for painless, lasting results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full px-4 sm:px-0">
              <a 
                href="https://wa.me/919012xxxxxx?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment." 
                target="_blank" 
                rel="noopener noreferrer"
                className="hero-btn w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-gradient-to-r from-stone-800 to-stone-900 text-stone-100 px-10 py-4 rounded-full border border-stone-600/50 hover:from-stone-700 hover:to-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 focus:ring-offset-stone-900 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:-translate-y-1 text-sm tracking-[0.15em] uppercase font-semibold"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
              <a 
                href="tel:9012xxxxxx" 
                className="hero-btn w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-stone-900 transition-all text-lg font-medium"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars of Care Section */}
      <section className="pillars-section py-16 md:py-24 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-teal-100 flex items-center justify-center z-10">
                    <Star className="w-4 h-4 text-teal-600 fill-teal-600" />
                  </div>
                ))}
              </div>
              <span className="text-sm font-bold text-stone-600 ml-2">Trusted by 1000+ Patients</span>
            </div>
            <h2 className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-medium text-stone-900 mb-6">
              The Three Pillars of Care
            </h3>
            <p className="text-stone-600 text-lg">
              We believe that exceptional dentistry is built on a foundation of comfort, precision, and lasting results. Experience painless treatments with our expert team.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Pillar 1: Comfort */}
            <div className="pillar-card bg-white p-10 rounded-3xl shadow-sm border border-stone-100 text-center hover:shadow-xl transition-all duration-300 group">
              <div className="w-20 h-20 mx-auto bg-teal-50 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Heart className="w-10 h-10 text-teal-600" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-stone-900 mb-4">Unmatched Comfort</h4>
              <p className="text-stone-600 leading-relaxed">
                From our soothing waiting room to our pain-free techniques, your comfort is our highest priority. We design every visit to be anxiety-free.
              </p>
            </div>

            {/* Pillar 2: Precision */}
            <div className="pillar-card bg-white p-10 rounded-3xl shadow-sm border border-stone-100 text-center hover:shadow-xl transition-all duration-300 group md:-translate-y-4">
              <div className="w-20 h-20 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-stone-900 mb-4">Clinical Precision</h4>
              <p className="text-stone-600 leading-relaxed">
                Utilizing state-of-the-art technology and evidence-based practices, we ensure every diagnosis and treatment is executed with exactness.
              </p>
            </div>

            {/* Pillar 3: Results */}
            <div className="pillar-card bg-white p-10 rounded-3xl shadow-sm border border-stone-100 text-center hover:shadow-xl transition-all duration-300 group">
              <div className="w-20 h-20 mx-auto bg-amber-50 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Sparkles className="w-10 h-10 text-amber-500" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-stone-900 mb-4">Lasting Results</h4>
              <p className="text-stone-600 leading-relaxed">
                We don't just fix problems; we create beautiful, functional smiles designed to last a lifetime through comprehensive, proactive care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-3">Premium Care</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-medium text-stone-900 mb-6">
              Featured Services
            </h3>
            <p className="text-stone-600 text-lg">
              Discover our most popular treatments designed to give you the perfect smile. Free consultation available for all new patients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {services.slice(0, 3).map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="service-card bg-white rounded-2xl shadow-sm border border-stone-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-stone-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="p-6 sm:p-8 flex flex-col h-full relative z-10">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-teal-50 rounded-2xl flex items-center justify-center mb-6 border border-teal-100 group-hover:bg-teal-600 transition-colors duration-300">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-teal-700 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h4 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mb-3">{service.title}</h4>
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-3">
                      {service.description}
                    </p>
                    <p className="text-teal-700 text-sm sm:text-base font-medium leading-relaxed flex-grow mb-4 italic">
                      "{service.benefit}"
                    </p>
                    
                    {service.price && (
                      <div className="mb-6">
                        <p className="text-sm text-stone-500 font-medium mb-1 uppercase tracking-wider">Starting from</p>
                        <p className="text-2xl font-bold text-[#D4AF37]">{service.price.replace('Starting from ', '')}</p>
                      </div>
                    )}
                    
                    <div className="flex flex-col gap-3 mt-auto pt-6 border-t border-stone-100">
                      <a 
                        href={`https://wa.me/919012xxxxxx?text=${encodeURIComponent(service.whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center space-x-2 bg-stone-900 text-white hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 px-6 py-3 rounded-full transition-all font-medium text-sm sm:text-base shadow-md hover:shadow-lg"
                      >
                        <span>Book Free Consultation</span>
                      </a>
                      <Link 
                        to={`/services/${service.id}`}
                        onClick={() => {
                          window.scrollTo(0, 0);
                          document.documentElement.scrollTop = 0;
                          document.body.scrollTop = 0;
                        }}
                        className="w-full inline-flex items-center justify-center space-x-2 bg-white text-stone-700 hover:bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-200 focus:ring-offset-2 px-6 py-3 rounded-full transition-all font-medium text-sm sm:text-base"
                      >
                        <span>Learn More</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-12 text-center">
            <Link 
              to="/services"
              onClick={() => {
                window.scrollTo(0, 0);
                document.documentElement.scrollTop = 0;
                document.body.scrollTop = 0;
              }}
              className="inline-flex items-center justify-center space-x-2 text-teal-700 font-medium hover:text-teal-800 transition-colors group"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Smile Transformations Section */}
      <section className="transform-section py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-3">Smile Transformations</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-medium text-stone-900 mb-6">
              Real Patients, Real Results
            </h3>
            <p className="text-stone-600 text-lg">
              See the difference our advanced treatments can make. Slide to compare the before and after of our actual patients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 lg:gap-20">
            <div className="transform-card">
              <ComparisonSlider 
                beforeImage="https://i.ibb.co/KpxWTbVG/1.webp" 
                afterImage="https://i.ibb.co/3qY01Xt/2.webp" 
                caption="Professional Whitening" 
              />
            </div>
            <div className="transform-card md:translate-y-8">
              <ComparisonSlider 
                beforeImage="https://i.ibb.co/HT8x5kLg/3.png" 
                afterImage="https://i.ibb.co/PvYhF0d2/4.webp" 
                caption="Full Arch Restoration" 
              />
            </div>
            <div className="transform-card">
              <ComparisonSlider 
                beforeImage="https://i.ibb.co/1fHRKjcW/1.webp" 
                afterImage="https://i.ibb.co/FG9BQcc/2.webp" 
                caption="Invisalign & Alignment" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final Description & Socials Section */}
      <section className="final-section py-16 md:py-24 bg-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 final-desc">
          
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-12 md:mb-16">
            <a href="https://wa.me/919012xxxxxx" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-[#25D366] text-white px-6 py-3 rounded-full hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-900 transition-all hover:-translate-y-1 w-full sm:w-auto">
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">WhatsApp Us</span>
            </a>
            <a href="tel:9012xxxxxx" className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-900 transition-all hover:-translate-y-1 w-full sm:w-auto">
              <Phone className="w-5 h-5" />
              <span className="font-medium">Call 9012xxxxxx</span>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white px-6 py-3 rounded-full hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-900 transition-all hover:-translate-y-1 w-full sm:w-auto">
              <Instagram className="w-5 h-5" />
              <span className="font-medium">Instagram</span>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-[#1877F2] text-white px-6 py-3 rounded-full hover:bg-[#166fe5] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-900 transition-all hover:-translate-y-1 w-full sm:w-auto">
              <Facebook className="w-5 h-5" />
              <span className="font-medium">Facebook</span>
            </a>
          </div>

          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl sm:text-3xl font-serif font-medium mb-6 text-white">
              Our Clinic
            </h3>
            <div 
              className="block w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-[0_20px_50px_rgb(0,0,0,0.5)] border border-stone-700/50 relative"
            >
              <div className="absolute inset-0 bg-stone-900/20 transition-colors duration-500 z-10"></div>
              <img 
                src="https://i.ibb.co/whKSFdJY/vintage-oral-surgery-dental-dentist-clinic-exterior-houston-texas-usa-local-dentistry-business-store.webp" 
                alt="Dental Clinic Facility" 
                className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium mb-6 md:mb-8">
            Your journey to a perfect smile starts here.
          </h2>
          <p className="text-teal-100 text-lg sm:text-xl leading-relaxed font-light">
            At Dental Clinic, we blend advanced dental technology with a warm, patient-first approach. Located conveniently on 123 Main Street, Cityville, we are dedicated to transforming smiles and improving oral health for the entire community. Let us be your trusted partners in dental care.
          </p>
          
        </div>
      </section>
    </div>
  );
}
