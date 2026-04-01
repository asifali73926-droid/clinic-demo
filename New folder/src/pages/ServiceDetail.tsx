import { useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Phone, MapPin, Clock, ExternalLink, Sparkles, Shield, Heart, Stethoscope, CheckCircle } from 'lucide-react';
import { services } from '../data/servicesData';

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  
  const service = services.find(s => s.id === id);

  useEffect(() => {
    if (!service) {
      navigate('/services');
      return;
    }
    
    // Force scroll to top when entering a service detail page
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Double check after a tiny delay to override any browser restoration
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
    
    return () => clearTimeout(timer);
  }, [service, navigate]);

  useGSAP(() => {
    if (!service) return;
    
    gsap.fromTo('.hero-content', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    
    gsap.fromTo('.content-section',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
    );
  }, { scope: containerRef, dependencies: [service] });

  if (!service) return null;

  const getWhatsAppLink = (message: string) => {
    return `https://wa.me/919012xxxxxx?text=${encodeURIComponent(message)}`;
  };

  return (
    <div ref={containerRef} className="flex-grow pt-20 flex flex-col bg-stone-50">
      {/* Content */}
      <div className="flex flex-col flex-grow">
        {/* Hero Section */}
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8">
          <div className="relative rounded-3xl overflow-hidden shadow-xl h-40 sm:h-56 md:h-72 flex items-center justify-center">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${service.bgImage})` }}
            ></div>
            <div className="absolute inset-0 bg-black/50"></div>
            
            <div className="relative z-10 hero-content text-center px-4 max-w-4xl mx-auto">
              <Link 
                to="/services" 
                onClick={() => {
                  window.scrollTo(0, 0);
                  document.documentElement.scrollTop = 0;
                  document.body.scrollTop = 0;
                }}
                className="inline-flex items-center text-teal-100 hover:text-white mb-4 sm:mb-6 transition-colors text-sm sm:text-base"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Back to Services
              </Link>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-2 sm:mb-4">
                {service.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24 flex-grow w-full flex flex-col">
          <div className="content-section bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm border border-stone-100 flex-grow">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10 pb-10 border-b border-stone-100">
            <div className="flex-1">
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed mb-4">
                {service.description}
              </p>
              <p className="text-teal-700 text-lg sm:text-xl font-medium leading-relaxed italic">
                "{service.benefit}"
              </p>
            </div>
            
            {service.price && (
              <div className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-100 min-w-[240px] text-center md:text-left shrink-0 shadow-sm">
                <p className="text-sm text-stone-500 font-medium mb-2 uppercase tracking-wider">Starting from</p>
                <p className="text-3xl sm:text-4xl font-bold text-[#D4AF37]">{service.price.replace('Starting from ', '')}</p>
              </div>
            )}
          </div>

          <div className="mb-8 sm:mb-12">
            <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-stone-900 mb-3 sm:mb-4">About the Service</h2>
            <p className="text-sm sm:text-base md:text-lg text-stone-600 leading-relaxed">
              {service.englishDescription}
            </p>
          </div>

          <div className="mb-8 sm:mb-12">
            <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-stone-900 mb-3 sm:mb-4">सेवा के बारे में (Hindi)</h2>
            <p className="text-sm sm:text-base md:text-lg text-stone-600 leading-relaxed font-sans">
              {service.hindiDescription}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-stone-100 mb-12 sm:mb-16">
            <a 
              href="tel:9012xxxxxx" 
              className="w-full sm:flex-1 flex items-center justify-center space-x-3 bg-teal-600 text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all hover:-translate-y-1 shadow-md hover:shadow-lg font-bold text-base sm:text-lg"
            >
              <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Call Now</span>
            </a>
            <a 
              href={getWhatsAppLink(service.whatsappMessage)} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:flex-1 flex items-center justify-center space-x-3 bg-[#25D366] text-white hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all hover:-translate-y-1 shadow-md hover:shadow-lg font-bold text-base sm:text-lg"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Book Free Consultation</span>
            </a>
          </div>

          {/* Other Services Carousel */}
          <div className="pt-12 border-t border-stone-100 relative">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">Explore Other Services</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => scroll('left')} 
                  className="p-2 rounded-full bg-stone-100 hover:bg-teal-100 text-stone-600 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-600 transition-colors"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => scroll('right')} 
                  className="p-2 rounded-full bg-stone-100 hover:bg-teal-100 text-stone-600 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-600 transition-colors"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="relative">
              <div 
                ref={scrollContainerRef}
                className="flex overflow-x-auto pb-8 snap-x snap-mandatory gap-6 scroll-smooth" 
              >
                {services.filter(s => s.id !== id).map((s) => {
                  const Icon = s.icon;
                  return (
                    <Link 
                      key={s.id} 
                      to={`/services/${s.id}`}
                      onClick={() => {
                        window.scrollTo(0, 0);
                        document.documentElement.scrollTop = 0;
                        document.body.scrollTop = 0;
                      }}
                      className="w-[85vw] max-w-[300px] sm:w-auto sm:min-w-[calc(50%-12px)] md:min-w-[calc(33.333%-16px)] snap-start shrink-0 rounded-2xl shadow-sm border border-stone-200 hover:shadow-md hover:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 transition-all group flex flex-col h-[320px] sm:h-auto sm:aspect-square relative overflow-hidden"
                    >
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${s.bgImage})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 group-hover:from-black/95 transition-colors duration-300" />
                      
                      <div className="relative z-10 p-6 flex flex-col h-full justify-between">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:bg-teal-500 group-hover:border-teal-500 transition-colors duration-300">
                            <ArrowRight className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xl font-serif font-bold text-white mb-2">{s.title}</h4>
                          <p className="text-stone-200 text-sm leading-relaxed line-clamp-2 mb-3">{s.description}</p>
                          {s.price && (
                            <div>
                              <p className="text-xs text-stone-300 font-medium uppercase tracking-wider">Starting from</p>
                              <p className="text-lg font-bold text-[#D4AF37]">{s.price.replace('Starting from ', '')}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
              {/* Right fade for transparency effect */}
              <div className="absolute top-0 right-0 bottom-8 w-16 md:w-32 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information Bottom */}
      <div className="bg-stone-900 text-stone-300 py-16 relative z-10 mt-auto w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <a 
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center md:items-start group cursor-pointer hover:bg-stone-800/50 p-4 rounded-2xl transition-colors -m-4"
            >
              <div className="w-12 h-12 bg-stone-800 group-hover:bg-teal-900/50 rounded-full flex items-center justify-center mb-4 transition-colors">
                <MapPin className="w-6 h-6 text-teal-500 group-hover:text-teal-400 transition-colors" />
              </div>
              <h3 className="text-white font-bold mb-2 group-hover:text-teal-400 transition-colors flex items-center gap-2">
                Visit Us
                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm group-hover:text-stone-200 transition-colors text-center md:text-left">Dental Clinic<br/>123 Main Street<br/>Cityville, State 12345</p>
            </a>
            
            <a 
              href="tel:9012xxxxxx"
              className="flex flex-col items-center md:items-start group cursor-pointer hover:bg-stone-800/50 p-4 rounded-2xl transition-colors -m-4"
            >
              <div className="w-12 h-12 bg-stone-800 group-hover:bg-teal-900/50 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Phone className="w-6 h-6 text-teal-500 group-hover:text-teal-400 transition-colors" />
              </div>
              <h3 className="text-white font-bold mb-2 group-hover:text-teal-400 transition-colors flex items-center gap-2">
                Contact
                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm group-hover:text-stone-200 transition-colors text-center md:text-left">Phone: +91 9012xxxxxx<br/>Email: contact@dentalclinic.com</p>
            </a>
            
            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-teal-500" />
              </div>
              <h3 className="text-white font-bold mb-2">Hours</h3>
              <p className="text-sm">Mon - Sun: 10:00 AM - 8:00 PM<br/>Open All Week</p>
            </div>
          </div>

          {/* Additional Information to Fill Space */}
          <div className="mt-12 pt-12 sm:mt-16 sm:pt-16 border-t border-stone-800 grid lg:grid-cols-2 gap-10 sm:gap-12">
            {/* Benefits Section */}
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-6 sm:mb-8 flex items-center justify-center lg:justify-start">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 mr-3 text-teal-500" />
                Why Choose Dental Clinic?
              </h3>
              <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
                <div className="flex items-start text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mr-4">
                    <Shield className="w-5 h-5 text-teal-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Expert Care</h4>
                    <p className="text-sm text-stone-400">Years of experience in providing painless and effective treatments.</p>
                  </div>
                </div>
                <div className="flex items-start text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mr-4">
                    <Heart className="w-5 h-5 text-teal-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Patient Comfort</h4>
                    <p className="text-sm text-stone-400">We prioritize your comfort with modern, pain-free techniques.</p>
                  </div>
                </div>
                <div className="flex items-start text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mr-4">
                    <Stethoscope className="w-5 h-5 text-teal-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Advanced Tech</h4>
                    <p className="text-sm text-stone-400">Equipped with the latest dental technology for precise results.</p>
                  </div>
                </div>
                <div className="flex items-start text-left">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mr-4">
                    <CheckCircle className="w-5 h-5 text-teal-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Fair Pricing</h4>
                    <p className="text-sm text-stone-400">Transparent and fair pricing for all our dental procedures.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-6 sm:mb-8 text-center lg:text-left">Common Questions</h3>
              <div className="space-y-4 text-left">
                <div className="bg-stone-800/50 rounded-xl p-4 sm:p-5 border border-stone-700/50">
                  <h4 className="font-bold text-white mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-6 h-6 rounded-full bg-teal-900/50 text-teal-400 flex items-center justify-center text-sm mr-3 shrink-0">Q</span>
                    Is the treatment painful?
                  </h4>
                  <p className="text-stone-400 ml-9 text-xs sm:text-sm">We use modern anesthetics and techniques to ensure your treatment is as comfortable and pain-free as possible.</p>
                </div>
                <div className="bg-stone-800/50 rounded-xl p-4 sm:p-5 border border-stone-700/50">
                  <h4 className="font-bold text-white mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-6 h-6 rounded-full bg-teal-900/50 text-teal-400 flex items-center justify-center text-sm mr-3 shrink-0">Q</span>
                    How many visits will it take?
                  </h4>
                  <p className="text-stone-400 ml-9 text-xs sm:text-sm">The number of visits depends on your specific condition. Our Dentist will provide a detailed treatment plan during your consultation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
