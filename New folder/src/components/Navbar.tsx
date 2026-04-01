import { useState, useRef, useEffect } from 'react';
import { Menu, X, Phone, Star, ChevronDown } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';

const ToothLogo = () => (
  <img 
    src="https://i.ibb.co/nqGSygTH/dental-smile-logo-template-icon-realistic-simple-tooth-cartoon-happy-design-vector-removebg-preview.png" 
    alt="Dental Clinic Logo" 
    className="w-10 h-10 mr-2 object-contain drop-shadow-md"
    referrerPolicy="no-referrer"
  />
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isDesktopAboutOpen, setIsDesktopAboutOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(event.target as Node)) {
        setIsDesktopAboutOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => location.pathname === path;
  const linkClass = (path: string) => 
    `transition-colors ${isActive(path) ? 'text-teal-700 font-semibold' : 'text-stone-600 hover:text-teal-700'}`;

  return (
    <nav ref={navRef} className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md p-1">
              <ToothLogo />
              <span className="text-2xl font-serif font-bold text-teal-900">
                Dental Clinic
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link to="/" className={`${linkClass('/')} focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md px-2 py-1`}>Home</Link>
            <Link to="/about" className={`${linkClass('/about')} focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md px-2 py-1`}>About Us</Link>
            <Link to="/gallery" className={`${linkClass('/gallery')} focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md px-2 py-1`}>Gallery</Link>
            <Link to="/experience" className={`${linkClass('/experience')} focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md px-2 py-1`}>Experience</Link>
            <Link to="/services" className={`${linkClass('/services')} focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md px-2 py-1`}>Services</Link>
            <Link to="/contact" className={`${linkClass('/contact')} focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md px-2 py-1`}>Contact</Link>
            
            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-2 bg-stone-50 px-4 py-2 rounded-full border border-stone-200 shadow-md">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-sm text-stone-600 font-medium">4.9/5 Rating</span>
              </div>

              <a href="tel:9012xxxxxx" className="flex items-center space-x-2 bg-teal-800 text-white px-5 py-2.5 rounded-full hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors">
                <Phone className="w-4 h-4" />
                <span className="hidden lg:inline">9012xxxxxx</span>
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 bg-stone-50 px-3 py-1.5 rounded-full border border-stone-200 shadow-sm">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="text-sm font-bold text-stone-700">4.9/5</span>
            </div>
            <button 
              onClick={toggleMenu} 
              className="text-stone-600 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md p-1"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-40 md:hidden h-screen"
            onClick={toggleMenu}
          />
        )}
        {isOpen && (
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-[85%] max-w-sm bg-white shadow-2xl z-50 md:hidden flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-stone-100">
              <span className="text-2xl font-serif font-bold text-teal-900">Menu</span>
              <button 
                onClick={toggleMenu} 
                className="text-stone-500 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md p-2 bg-stone-50"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
              <Link to="/" className={`block px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl ${isActive('/') ? 'bg-teal-50 text-teal-700 font-semibold' : 'text-stone-600 hover:bg-stone-50 hover:text-teal-900'}`} onClick={toggleMenu}>Home</Link>
              <Link to="/about" className={`block px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl ${isActive('/about') ? 'bg-teal-50 text-teal-700 font-semibold' : 'text-stone-600 hover:bg-stone-50 hover:text-teal-900'}`} onClick={toggleMenu}>About Us</Link>
              <Link to="/gallery" className={`block px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl ${isActive('/gallery') ? 'bg-teal-50 text-teal-700 font-semibold' : 'text-stone-600 hover:bg-stone-50 hover:text-teal-900'}`} onClick={toggleMenu}>Clinical Gallery</Link>
              <Link to="/experience" className={`block px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl ${isActive('/experience') ? 'bg-teal-50 text-teal-700 font-semibold' : 'text-stone-600 hover:bg-stone-50 hover:text-teal-900'}`} onClick={toggleMenu}>Patient Experience</Link>
              <Link to="/services" className={`block px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl ${isActive('/services') ? 'bg-teal-50 text-teal-700 font-semibold' : 'text-stone-600 hover:bg-stone-50 hover:text-teal-900'}`} onClick={toggleMenu}>Services</Link>
              <Link to="/contact" className={`block px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl ${isActive('/contact') ? 'bg-teal-50 text-teal-700 font-semibold' : 'text-stone-600 hover:bg-stone-50 hover:text-teal-900'}`} onClick={toggleMenu}>Contact</Link>
            </div>
            <div className="p-6 border-t border-stone-100 bg-stone-50">
              <a href="tel:9012xxxxxx" className="flex items-center justify-center space-x-2 w-full bg-teal-800 text-white px-5 py-3.5 rounded-xl hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors font-medium text-lg" onClick={toggleMenu}>
                <Phone className="w-5 h-5" />
                <span>Call: 9012xxxxxx</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
