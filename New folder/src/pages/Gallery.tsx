import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ZoomIn } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    id: '01',
    image: 'https://i.ibb.co/yczNVv83/dental-clinic-interior.jpg',
    span: 'md:col-span-2 md:row-span-2',
    caption: 'A Warm Welcome',
    description: 'Step into a calming environment designed to put you at ease from the moment you arrive. Our reception area blends modern aesthetics with warm, inviting tones to ensure your visit starts off right.'
  },
  {
    id: '02',
    image: 'https://i.ibb.co/Kj7W1CHp/dental-hospitals.webp',
    span: 'md:col-span-1 md:row-span-1',
    caption: 'State-of-the-Art Operatories',
    description: 'Equipped with the latest in dental technology, our treatment rooms are designed for precision, efficiency, and maximum patient comfort during every procedure.'
  },
  {
    id: '03',
    image: 'https://i.ibb.co/xKR9BhFQ/580A0044.webp',
    span: 'md:col-span-1 md:row-span-1',
    caption: 'Advanced Diagnostic Imaging',
    description: 'We utilize low-radiation digital X-rays and 3D imaging to accurately diagnose issues and plan treatments with unparalleled precision.'
  },
  {
    id: '04',
    image: 'https://i.ibb.co/3ykDvpBg/11-House-of-Ruya-32-Smiles-Dental-Clinic-DSC03858-copy.jpg',
    span: 'md:col-span-1 md:row-span-2',
    caption: 'Uncompromising Hygiene',
    description: 'Patient safety is our top priority. We adhere to strict, hospital-grade sterilization protocols to ensure a completely safe and hygienic environment.'
  },
  {
    id: '05',
    image: 'https://i.ibb.co/B5ypzVdc/0470628af1ee99a32b96618cc3af0eea.jpg',
    span: 'md:col-span-2 md:row-span-1',
    caption: 'Private Consultation',
    description: 'Discuss your treatment plans in a private, comfortable setting where our doctors take the time to answer all your questions and address your concerns.'
  },
  {
    id: '06',
    image: 'https://i.ibb.co/3mSfGgRK/af04de9ad3747403455fa7df0d307c2d.jpg',
    span: 'md:col-span-1 md:row-span-1',
    caption: 'Designed for Comfort',
    description: 'Every detail of our clinic has been thoughtfully designed to reduce anxiety and provide a relaxing, spa-like experience for our patients.'
  }
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<{image: string, caption: string, description: string} | null>(null);

  useGSAP(() => {
    // Header animation
    gsap.fromTo('.gallery-header', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Gallery staggered animation
    gsap.fromTo('.gallery-item',
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0, opacity: 1, scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 85%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="pt-24 pb-20 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="gallery-header text-center max-w-3xl mx-auto mb-16 md:mb-20 pt-10">
          <h2 className="text-sm font-bold tracking-widest text-teal-600 uppercase mb-3">Clinical Gallery</h2>
          <h1 className="text-4xl md:text-6xl font-serif font-medium text-stone-900 mb-6">
            Inside Our Practice
          </h1>
          <p className="text-stone-600 text-lg md:text-xl">
            Take a virtual tour of our state-of-the-art facility, designed with your comfort, safety, and hygiene in mind.
          </p>
        </div>

        {/* Gallery Section - Masonry-like Grid */}
        <div className="gallery-grid grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px]">
          {facilities.map((facility) => (
            <div 
              key={facility.id} 
              className={`gallery-item relative rounded-3xl overflow-hidden group cursor-pointer ${facility.span}`}
              onClick={() => setSelectedImage({image: facility.image, caption: facility.caption, description: facility.description})}
            >
              <img 
                src={facility.image} 
                alt={`Clinic facility ${facility.id}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center">
                <ZoomIn className="w-10 h-10 text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                <span className="text-white font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{facility.caption}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/95 p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors focus:outline-none z-50"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <div 
            className="relative max-w-4xl w-full flex flex-col items-center bg-stone-900/80 rounded-3xl p-6 md:p-10 border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl md:text-4xl font-serif text-teal-400 mb-6 text-center">{selectedImage.caption}</h3>
            <img 
              src={selectedImage.image} 
              alt={selectedImage.caption} 
              className="w-full h-auto max-h-[50vh] object-contain rounded-xl shadow-2xl mb-6"
              referrerPolicy="no-referrer"
            />
            <p className="text-stone-300 text-center text-base md:text-lg font-light italic max-w-2xl leading-relaxed">
              "{selectedImage.description}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
