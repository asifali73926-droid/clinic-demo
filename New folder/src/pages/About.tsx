import { useRef } from 'react';
import { CheckCircle2, Award, BookOpen, Sparkles, ChevronRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.team-header', 
      { y: 30, opacity: 0 },
      { 
        scrollTrigger: { trigger: '.team-section', start: 'top 80%' },
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' 
      }
    );

    gsap.fromTo('.doctor-card', 
      { y: 40, opacity: 0 },
      { 
        scrollTrigger: { trigger: '.team-section', start: 'top 70%' },
        y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out' 
      }
    );

    gsap.fromTo('.about-content > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: { trigger: '.about-section', start: 'top 80%' },
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out'
      }
    );
  }, { scope: containerRef });

  const features = [
    "Experienced & Professional Care",
    "State-of-the-art Equipment",
    "Comfortable Environment",
    "Personalized Treatment Plans",
    "Strict Sterilization Protocols",
    "Friendly & Supportive Staff"
  ];

  return (
    <div ref={containerRef} className="pt-20 bg-stone-50 min-h-screen">
      
      {/* Team Section */}
      <section className="team-section py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="team-header text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-3">Meet Our Doctors</h2>
            <h3 className="text-3xl md:text-5xl font-serif font-medium text-stone-900 mb-6">
              Expertise You Can Trust
            </h3>
            <p className="text-stone-600 text-lg">
              Led by Dr. Sharma and Dr. Patel, our team is passionate about bringing world-class, painless dental facilities to our community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
            {/* Dr. John Doe */}
            <div className="doctor-card bg-stone-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 group">
              <div className="h-80 sm:h-96 overflow-hidden relative bg-stone-200">
                <img 
                  src="https://i.ibb.co/rYZqn3s/67fbd47edc6d01744557182.jpg" 
                  alt="Dr. Sharma" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-serif font-bold text-stone-900 mb-2">Dr. Sharma</h4>
                <p className="text-teal-600 font-medium mb-1">Chief Dental Surgeon</p>
                <p className="text-stone-500 text-sm font-medium mb-4">BDS, MDS (Endodontics)</p>
                <p className="text-stone-600 leading-relaxed mb-6">
                  With over 15 years of clinical excellence, Dr. Sharma has successfully treated thousands of patients. His expertise in painless root canals and advanced restorative dentistry ensures you receive the highest standard of care.
                </p>
                <div className="flex items-center space-x-2 text-sm text-stone-500">
                  <Award className="w-4 h-4 text-teal-600" />
                  <span>15+ Years Experience</span>
                </div>
              </div>
            </div>

            {/* Dr. Patel */}
            <div className="doctor-card bg-stone-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 group">
              <div className="h-80 sm:h-96 overflow-hidden relative bg-stone-200">
                <img 
                  src="https://i.ibb.co/WvdhBzh9/image.webp" 
                  alt="Dr. Patel" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-serif font-bold text-stone-900 mb-2">Dr. Patel</h4>
                <p className="text-teal-600 font-medium mb-1">Senior Dental Surgeon</p>
                <p className="text-stone-500 text-sm font-medium mb-4">BDS, MDS (Orthodontics)</p>
                <p className="text-stone-600 leading-relaxed mb-6">
                  Specializing in smile design and orthodontics, Dr. Patel combines artistic vision with clinical precision. She is dedicated to creating beautiful, confident smiles using the latest clear aligner technology.
                </p>
                <div className="flex items-center space-x-2 text-sm text-stone-500">
                  <Award className="w-4 h-4 text-teal-600" />
                  <span>Certified Invisalign Provider</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About The Clinic Section */}
      <section className="about-section py-16 md:py-24 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="about-content">
            <h2 className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-3">About The Clinic</h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-stone-900 mb-4 md:mb-6 leading-tight">
              A legacy of trust, hygiene, and excellence.
            </h3>
            <p className="text-base sm:text-lg text-stone-600 mb-4 md:mb-6 leading-relaxed">
              At Dental Clinic, we believe that a healthy smile is the foundation of overall well-being. Located in the heart of Cityville, State, our clinic is dedicated to providing top-tier dental services in a relaxing and welcoming environment.
            </p>
            <p className="text-base sm:text-lg text-stone-600 mb-8 leading-relaxed">
              We understand that visiting the dentist can be daunting, which is why we've designed our practice to feel less like a hospital and more like a comfortable, supportive environment.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10 text-left max-w-2xl mx-auto">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <span className="text-stone-700 font-medium text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="pt-8 border-t border-stone-200 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
              <div className="text-center">
                <p className="text-stone-500 text-sm mb-1">Book your visit</p>
                <a href="tel:9012xxxxxx" className="text-xl sm:text-2xl font-serif font-bold text-teal-800 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md transition-colors">
                  9012xxxxxx
                </a>
              </div>
              <div className="hidden sm:block h-12 w-px bg-stone-300"></div>
              <div className="text-center">
                <p className="text-stone-500 text-sm mb-1">Chat with us</p>
                <a href="https://wa.me/919012xxxxxx" target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-[#25D366] hover:text-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md transition-colors flex items-center justify-center space-x-1">
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
