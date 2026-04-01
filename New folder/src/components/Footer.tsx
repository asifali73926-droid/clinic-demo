import { Link, useLocation } from 'react-router-dom';
import { Instagram, Facebook, Phone, MapPin, Mail, Twitter } from 'lucide-react';

const quotes: Record<string, string> = {
  '/': '"A smile is the universal welcome." - Max Eastman',
  '/about': '"Every tooth in a man\'s head is more valuable than a diamond." - Miguel de Cervantes',
  '/services': '"Beauty is power; a smile is its sword." - John Ray',
  '/contact': '"Peace begins with a smile." - Mother Teresa',
  '/gallery': '"Let your smile change the world, but do not let the world change your smile."',
  '/experience': '"A warm smile is the universal language of kindness." - William Arthur Ward',
};

const getQuote = (pathname: string) => {
  if (quotes[pathname]) return quotes[pathname];
  if (pathname.startsWith('/services/')) {
    return '"Crafting perfection, one smile at a time."';
  }
  return '"Your journey to a perfect smile starts here."';
};

export default function Footer() {
  const location = useLocation();
  const currentQuote = getQuote(location.pathname);

  return (
    <footer className="bg-stone-950 text-stone-300 py-16 md:py-24 border-t border-stone-800/50 mt-auto relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-stone-700 to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Quote Section */}
        <div className="mb-16 max-w-2xl mx-auto">
          <p className="font-serif text-xl md:text-2xl lg:text-3xl text-stone-400 italic font-light tracking-wide leading-relaxed">
            {currentQuote}
          </p>
        </div>

        <div className="w-12 h-px bg-stone-800 mb-16"></div>

        {/* Brand & Contact */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-serif font-medium text-stone-100 mb-6 tracking-widest uppercase text-sm">Dental Clinic</h3>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-sm md:text-base text-stone-400 font-light tracking-wide">
            <a href="tel:+919012xxxxxx" className="flex items-center gap-2 hover:text-stone-200 transition-colors duration-300">
              <Phone className="w-4 h-4" />
              <span>9012xxxxxx</span>
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-stone-200 transition-colors duration-300">
              <MapPin className="w-4 h-4" />
              <span>123 Main Street, Cityville</span>
            </a>
            <a href="mailto:contact@dentalclinic.com" className="flex items-center gap-2 hover:text-stone-200 transition-colors duration-300">
              <Mail className="w-4 h-4" />
              <span>contact@dentalclinic.com</span>
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12 text-xs md:text-sm font-medium tracking-widest uppercase text-stone-500">
          <Link to="/" className="hover:text-stone-200 transition-colors duration-300">Home</Link>
          <Link to="/about" className="hover:text-stone-200 transition-colors duration-300">About</Link>
          <Link to="/services" className="hover:text-stone-200 transition-colors duration-300">Services</Link>
          <Link to="/gallery" className="hover:text-stone-200 transition-colors duration-300">Gallery</Link>
          <Link to="/experience" className="hover:text-stone-200 transition-colors duration-300">Experience</Link>
          <Link to="/contact" className="hover:text-stone-200 transition-colors duration-300">Contact</Link>
        </div>

        {/* Socials */}
        <div className="flex space-x-4 md:space-x-6 mb-16">
          <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-pink-500 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]" aria-label="Instagram">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-blue-500 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]" aria-label="Facebook">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-sky-400 hover:border-sky-400/50 hover:bg-sky-400/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(56,189,248,0.3)]" aria-label="Twitter">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="tel:+919012xxxxxx" className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-teal-400 hover:border-teal-400/50 hover:bg-teal-400/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(45,212,191,0.3)]" aria-label="Call Us">
            <Phone className="w-5 h-5" />
          </a>
        </div>

        <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-stone-800 to-transparent mb-8"></div>

        {/* Copyright */}
        <div className="text-xs text-stone-600 tracking-wider uppercase">
          <p>&copy; {new Date().getFullYear()} Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
