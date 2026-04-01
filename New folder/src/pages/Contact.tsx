import { useRef, useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Instagram, Facebook, ChevronDown, ChevronUp, Calendar, ClipboardList, Stethoscope, Smile, Sparkles, Shield, Heart, CheckCircle, Send, Zap, Activity, AlertTriangle } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { services } from '../data/servicesData';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "Do I need to book an appointment before visiting?",
    answer: "While we do accept walk-ins for emergencies, we highly recommend booking an appointment in advance to minimize your wait time and ensure the doctor is available to give you dedicated attention."
  },
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring any previous dental records, x-rays if you have them, and a list of current medications. If you have any specific concerns, writing them down beforehand can be helpful."
  },
  {
    question: "Do you treat children?",
    answer: "Yes! We offer pediatric dentistry and strive to make every child's visit fun, comfortable, and educational to build a lifetime of good oral habits."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept Cash, UPI (Google Pay, PhonePe, Paytm), and all major Credit/Debit cards."
  }
];

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedSymptom, setSelectedSymptom] = useState<number | null>(null);

  const symptoms = [
    {
      id: 1,
      title: "Severe Toothache",
      icon: <Zap className="w-6 h-6 text-red-400" />,
      color: "from-red-500/20 to-red-900/20",
      border: "border-red-500/30",
      actionText: "Get Emergency Help",
      message: "I am experiencing a severe toothache and need an emergency appointment.",
      advice: "Rinse with warm water and use a cold compress. We prioritize dental emergencies—contact us immediately!"
    },
    {
      id: 2,
      title: "Bleeding Gums",
      icon: <Activity className="w-6 h-6 text-orange-400" />,
      color: "from-orange-500/20 to-orange-900/20",
      border: "border-orange-500/30",
      actionText: "Consult Doctor",
      message: "I have bleeding gums and would like to schedule a checkup.",
      advice: "This could be an early sign of gingivitis. A professional cleaning and checkup can help reverse it."
    },
    {
      id: 3,
      title: "Broken/Chipped Tooth",
      icon: <AlertTriangle className="w-6 h-6 text-yellow-400" />,
      color: "from-yellow-500/20 to-yellow-900/20",
      border: "border-yellow-500/30",
      actionText: "Fix My Tooth",
      message: "I have a broken or chipped tooth and need it repaired.",
      advice: "If you have the broken piece, keep it in milk or saliva. Avoid chewing on that side until you see us."
    },
    {
      id: 4,
      title: "Cosmetic/Whitening",
      icon: <Sparkles className="w-6 h-6 text-teal-400" />,
      color: "from-teal-500/20 to-teal-900/20",
      border: "border-teal-500/30",
      actionText: "Enhance My Smile",
      message: "I am interested in cosmetic dentistry or teeth whitening.",
      advice: "A bright, confident smile is just an appointment away. Let's discuss veneers, whitening, or aligners!"
    }
  ];

  useGSAP(() => {
    gsap.fromTo('.contact-header', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
    );
    
    gsap.fromTo('.contact-info > *', 
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.4 }
    );

    gsap.fromTo('.contact-form', 
      { x: 30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.4 }
    );

    gsap.fromTo('.faq-section', 
      { y: 40, opacity: 0 },
      {
        scrollTrigger: { trigger: '.faq-section', start: 'top 85%' },
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
      }
    );

    gsap.fromTo('.contact-map', 
      { scale: 0.95, opacity: 0 },
      {
        scrollTrigger: { trigger: '.contact-map', start: 'top 85%' },
        scale: 1, opacity: 1, duration: 1, ease: 'power3.out'
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="pt-20 bg-stone-50 min-h-screen">
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="contact-header text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2 className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-3">Get in Touch</h2>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-stone-900 mb-4 md:mb-6">
            We're here to help you smile.
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-stone-600 px-2">
            Reach out to us for appointments, inquiries, or dental emergencies. Our friendly team is always ready to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 mb-16 md:mb-24">
          {/* Left: Info & Socials */}
          <div className="contact-info space-y-8 md:space-y-12">
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-stone-100">
              <h4 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-stone-900 mb-6 sm:mb-8">Clinic Information</h4>
              
              <div className="space-y-6 sm:space-y-8">
                <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-start space-x-4 group cursor-pointer hover:bg-stone-50 p-3 -m-3 rounded-xl transition-colors">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-50 group-hover:bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1 transition-colors">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-teal-700" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-stone-900 mb-1 group-hover:text-teal-700 transition-colors">Location</h4>
                    <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                      123 Main Street<br />
                      Cityville, State<br />
                      State 12345
                    </p>
                  </div>
                </a>

                <a href="tel:9012xxxxxx" className="flex items-start space-x-4 group cursor-pointer hover:bg-stone-50 p-3 -m-3 rounded-xl transition-colors">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-50 group-hover:bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1 transition-colors">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-teal-700" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-stone-900 mb-1 group-hover:text-teal-700 transition-colors">Phone</h4>
                    <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                      <span className="group-hover:text-teal-700 transition-colors text-lg sm:text-xl font-medium">9012xxxxxx</span>
                    </p>
                  </div>
                </a>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-50 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-teal-700" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-stone-900 mb-1">Hours</h4>
                    <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                      Monday - Sunday: 10:00 AM - 8:00 PM<br />
                      Open All Week
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-stone-100">
              <h4 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-stone-900 mb-4 sm:mb-6">Connect With Us</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <a href="https://wa.me/919012xxxxxx" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-[#25D366]/10 text-[#25D366] px-4 py-3 rounded-xl hover:bg-[#25D366] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 transition-colors font-medium text-sm sm:text-base">
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp</span>
                </a>
                <a href="tel:9012xxxxxx" className="flex items-center justify-center space-x-2 bg-teal-50 text-teal-700 px-4 py-3 rounded-xl hover:bg-teal-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 transition-colors font-medium text-sm sm:text-base">
                  <Phone className="w-5 h-5" />
                  <span>Call Us</span>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-pink-50 text-pink-600 px-4 py-3 rounded-xl hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white focus:outline-none focus:ring-2 focus:ring-pink-600 focus:ring-offset-2 transition-all font-medium text-sm sm:text-base">
                  <Instagram className="w-5 h-5" />
                  <span>Instagram</span>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-blue-50 text-blue-600 px-4 py-3 rounded-xl hover:bg-[#1877F2] hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors font-medium text-sm sm:text-base">
                  <Facebook className="w-5 h-5" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
          
          {/* Right: Interactive Symptom Checker */}
          <div className="contact-form bg-stone-900 p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl text-white relative overflow-hidden flex flex-col justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold mb-2 flex items-center">
                <Activity className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3 text-teal-500 shrink-0" />
                How can we help today?
              </h4>
              <p className="text-stone-400 mb-6 sm:mb-8 text-sm sm:text-base">Select what you're experiencing for personalized advice and quick assistance.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                {symptoms.map((symptom) => (
                  <button
                    key={symptom.id}
                    onClick={() => setSelectedSymptom(symptom.id)}
                    className={`flex items-center p-4 rounded-2xl border transition-all duration-300 text-left ${
                      selectedSymptom === symptom.id 
                        ? `bg-gradient-to-br ${symptom.color} ${symptom.border} scale-[1.02] shadow-lg` 
                        : 'bg-stone-800/50 border-stone-700/50 hover:bg-stone-800'
                    }`}
                  >
                    <div className="shrink-0 mr-3">
                      {symptom.icon}
                    </div>
                    <span className="font-medium text-sm sm:text-base">{symptom.title}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {selectedSymptom && (
                  <motion.div
                    key={selectedSymptom}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-stone-800/80 backdrop-blur-sm border border-stone-700 rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex items-start mb-4">
                      <div className="bg-teal-900/50 p-2 rounded-lg mr-3 shrink-0">
                        <Stethoscope className="w-5 h-5 text-teal-400" />
                      </div>
                      <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                        <strong className="text-white block mb-1">Doctor's Advice:</strong>
                        {symptoms.find(s => s.id === selectedSymptom)?.advice}
                      </p>
                    </div>
                    <a
                      href={`https://wa.me/919012xxxxxx?text=${encodeURIComponent(symptoms.find(s => s.id === selectedSymptom)?.message || '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-stone-900 transition-all flex items-center justify-center space-x-2 shadow-lg"
                    >
                      <span>{symptoms.find(s => s.id === selectedSymptom)?.actionText}</span>
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {!selectedSymptom && (
                <div className="bg-stone-800/30 border border-stone-700/30 rounded-2xl p-5 text-center border-dashed">
                  <p className="text-stone-500 text-sm">Select an option above to get immediate guidance.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section max-w-3xl mx-auto mb-16 md:mb-24">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-6 sm:mb-8 text-center">Frequently Asked Questions</h3>
          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-teal-500"
                  aria-expanded={openFaq === idx}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="font-bold text-stone-900 pr-4 text-sm sm:text-base">{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  )}
                </button>
                <div 
                  id={`faq-answer-${idx}`}
                  className={`px-4 sm:px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-40 pb-4 sm:pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="contact-map h-[350px] sm:h-[450px] md:h-[600px] rounded-3xl overflow-hidden shadow-xl border border-stone-200 relative bg-stone-100 flex items-center justify-center">
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 bg-white p-3 sm:p-4 rounded-2xl shadow-lg max-w-[80%] sm:max-w-none">
            <h4 className="font-bold text-stone-900 mb-1 text-sm sm:text-base">Dental Clinic</h4>
            <p className="text-xs sm:text-sm text-stone-600 mb-2 sm:mb-3">123 Main Street, Cityville</p>
            <a href="#" className="inline-flex items-center space-x-1 text-xs sm:text-sm font-medium text-teal-700 hover:text-teal-800">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Get Location</span>
            </a>
          </div>
          <div className="text-stone-400 flex flex-col items-center justify-center">
            <MapPin className="w-16 h-16 mb-4 opacity-50" />
            <p className="text-lg font-medium">Map View Unavailable</p>
          </div>
        </div>

      </section>
    </div>
  );
}
