import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle, Phone, Search, X } from 'lucide-react';
import { services } from '../data/servicesData';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = services.filter(service => 
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useGSAP(() => {
    gsap.fromTo('.service-header', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    
    // Animate each card individually as it enters the viewport
    const cards = gsap.utils.toArray('.service-card');
    cards.forEach((card: any, index) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        {
          scrollTrigger: { 
            trigger: card, 
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          y: 0, 
          opacity: 1, 
          duration: 0.6, 
          ease: 'power3.out',
          // Create a subtle stagger effect based on column position
          delay: (index % 3) * 0.1
        }
      );
    });

    gsap.fromTo('.custom-treatment',
      { y: 40, opacity: 0 },
      {
        scrollTrigger: { trigger: '.custom-treatment', start: 'top 85%' },
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
      }
    );
  }, { scope: containerRef });

  const getWhatsAppLink = (message: string) => {
    return `https://wa.me/919012xxxxxx?text=${encodeURIComponent(message)}`;
  };

  return (
    <div ref={containerRef} className="pt-20 bg-stone-50 min-h-screen">
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="service-header text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2 className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-3">Our Services</h2>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-stone-900 mb-4 md:mb-6">
            Comprehensive dental solutions for every smile.
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-stone-600 px-2 mb-8">
            We offer a wide range of dental services using the latest technology to ensure your treatment is as comfortable and effective as possible.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto px-4 sm:px-0">
            <div className="relative flex items-center w-full h-14 rounded-full focus-within:shadow-lg focus-within:border-teal-400 bg-white overflow-hidden border border-stone-200 transition-all duration-300">
              <div className="grid place-items-center h-full w-14 text-stone-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                className="peer h-full w-full outline-none text-sm sm:text-base text-stone-700 pr-2 bg-transparent"
                type="text"
                id="search"
                placeholder="Search for a service (e.g., Root Canal, Whitening)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="grid place-items-center h-full w-14 text-stone-400 hover:text-teal-600 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="text-center py-12 mb-16">
            <p className="text-lg text-stone-500 mb-4">No services found matching "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-teal-600 font-medium hover:text-teal-700 underline underline-offset-4 transition-colors"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-24">
            {filteredServices.map((service, idx) => {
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
                      href={getWhatsAppLink(service.whatsappMessage)}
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
        )}

        {/* Custom Treatment Section */}
        <div className="custom-treatment bg-stone-900 rounded-3xl p-6 sm:p-8 md:p-16 text-white relative overflow-hidden shadow-2xl text-center max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-teal-800/50 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 backdrop-blur-sm">
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-teal-300" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-4 sm:mb-6">Need a Custom Treatment?</h3>
            <p className="text-stone-300 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed font-light">
              Every smile is unique. If you require a specific dental procedure not listed above, or if you need a personalized consultation, reach out to us directly. Our Dentist will design a treatment plan just for you.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
              <a 
                href={getWhatsAppLink("Hello Dental Clinic! I have a specific dental concern and would like to consult with the doctor for a custom treatment plan. 🌟")} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#25D366] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full hover:bg-[#20bd5a] transition-all hover:-translate-y-1 text-base sm:text-lg font-medium"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us Your Query</span>
              </a>
              <a 
                href="tel:9012xxxxxx" 
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white text-stone-900 px-6 py-3 sm:px-8 sm:py-4 rounded-full hover:bg-stone-100 transition-all hover:-translate-y-1 text-base sm:text-lg font-medium"
              >
                <Phone className="w-5 h-5" />
                <span>Call Clinic Directly</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
