import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, ChevronDown, ChevronUp, CheckCircle, X } from 'lucide-react';
import ComparisonSlider from '../components/ComparisonSlider';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  { text: "Bohot accha experience tha. Doctor ne aaram se samjhaya sab kuch. Root canal me bilkul dard nahi hua.", author: "Rahul V.", rating: 5 },
  { text: "Clinic clean hai aur staff helpful hai. Thoda wait karna pada appointment ke baad bhi, par treatment badhiya tha.", author: "Neha K.", rating: 4 },
  { text: "Treatment theek tha par waiting time bohot zyada tha. Doctor is good but management needs improvement.", author: "Sameer T.", rating: 3 },
  { text: "Good clinic for regular checkups. Pricing is transparent and they don't force unnecessary treatments.", author: "Amit P.", rating: 4 },
  { text: "Call uthane me time lagate hain. Appointment fix karne me thodi problem hui, par doctor ka nature accha hai.", author: "Vikram S.", rating: 2 },
  { text: "Bacchon ke liye best clinic hai Cityville me. Meri beti ab dentist ke paas jaane se darti nahi hai.", author: "Kavita R.", rating: 5 },
  { text: "Teeth whitening karwaya tha, results are amazing. Highly recommended for cosmetic procedures.", author: "Priya M.", rating: 5 },
  { text: "Emergency me gaya tha raat ko, they handled it very well. Saved my tooth!", author: "Suresh D.", rating: 5 },
  { text: "Overall good, but parking ki thodi problem hoti hai clinic ke bahar. Treatment was fine.", author: "Anjali S.", rating: 3 },
  { text: "Our Dentist is very polite. Unhone mere dad ka denture banaya, he is very comfortable now.", author: "Rakesh J.", rating: 5 },
  { text: "Thoda expensive laga mujhe baaki clinics ke comparison me, par quality of work is good.", author: "Manoj T.", rating: 4 },
  { text: "Best dental clinic in town. No pain, quick recovery after extraction.", author: "Deepak L.", rating: 5 }
];

const transformationReviews = [
  {
    beforeImage: "https://i.ibb.co/KpxWTbVG/1.webp",
    afterImage: "https://i.ibb.co/3qY01Xt/2.webp",
    caption: "Professional Whitening",
    reviewText: "I couldn't believe the difference! My teeth were severely stained from years of coffee, and in just one session, they were brilliantly white. It completely changed my confidence.",
    author: "Sarah M.",
    rating: 5
  },
  {
    beforeImage: "https://i.ibb.co/HT8x5kLg/3.png",
    afterImage: "https://i.ibb.co/PvYhF0d2/4.webp",
    caption: "Full Arch Restoration",
    reviewText: "The Doctor is a miracle worker. I was so self-conscious about my smile, but the full arch restoration gave me my life back. The process was smooth and painless.",
    author: "James T.",
    rating: 5
  },
  {
    beforeImage: "https://i.ibb.co/1fHRKjcW/1.webp",
    afterImage: "https://i.ibb.co/FG9BQcc/2.webp",
    caption: "Invisalign & Alignment",
    reviewText: "I always thought I was too old for braces. The Invisalign treatment was practically invisible and the results are stunning. Thank you to the wonderful team!",
    author: "Emily R.",
    rating: 5
  }
];

const faqs = [
  {
    question: "Is the first consultation free?",
    answer: "Our initial consultation involves a comprehensive exam. While it is not typically free, we do offer special introductory packages for new patients. Please contact our front desk for current offers."
  },
  {
    question: "Do you accept insurance?",
    answer: "We accept most major dental insurance plans. Our team will help you verify your benefits and file claims on your behalf to maximize your coverage."
  },
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring your photo ID, insurance card (if applicable), and any previous dental records or X-rays. Arriving 10 minutes early to fill out new patient forms is also helpful."
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes, we believe everyone deserves a healthy smile. We offer flexible financing options and payment plans to help manage the cost of larger treatments."
  },
  {
    question: "What if I have a dental emergency?",
    answer: "We prioritize dental emergencies and strive to see you on the same day. If you are experiencing severe pain, bleeding, or a knocked-out tooth, please call us immediately."
  }
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', text: '', rating: 5 });
  const [allReviews, setAllReviews] = useState(reviews);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.author && newReview.text) {
      setAllReviews([newReview, ...allReviews]);
      setIsReviewModalOpen(false);
      setNewReview({ author: '', text: '', rating: 5 });
    }
  };

  useGSAP(() => {
    // Header animation
    gsap.fromTo('.exp-header', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Transformation staggered animation
    gsap.fromTo('.transform-review-card',
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.transform-reviews-grid',
          start: 'top 85%',
        }
      }
    );

    // Reviews staggered animation
    gsap.fromTo('.review-card',
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reviews-grid',
          start: 'top 85%',
        }
      }
    );

    // FAQ animation
    gsap.fromTo('.faq-item',
      { x: -30, opacity: 0 },
      {
        x: 0, opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.faq-section',
          start: 'top 85%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="pt-24 pb-20 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="exp-header text-center max-w-3xl mx-auto mb-16 md:mb-24 pt-10">
          <h2 className="text-sm font-bold tracking-widest text-teal-600 uppercase mb-3">Patient Stories</h2>
          <h1 className="text-4xl md:text-6xl font-serif font-medium text-stone-900 mb-6">
            Patient Experience
          </h1>
          <p className="text-stone-600 text-lg md:text-xl">
            Hear directly from the patients whose smiles we've transformed. Your comfort and satisfaction are our top priorities.
          </p>
        </div>

        {/* Transformation Stories Section */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-900">Transformation Stories</h3>
            <div className="h-px bg-stone-200 flex-grow ml-6"></div>
          </div>
          
          <div className="transform-reviews-grid flex overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory gap-8 sm:gap-12 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0 hide-scrollbar">
            {transformationReviews.map((item, idx) => (
              <div key={idx} className="transform-review-card min-w-[85vw] sm:min-w-[400px] snap-center lg:min-w-0 bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <div className="h-64 sm:h-72 w-full relative">
                  <ComparisonSlider 
                    beforeImage={item.beforeImage} 
                    afterImage={item.afterImage} 
                    caption={item.caption} 
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow relative">
                  <Quote className="w-8 h-8 text-teal-50 absolute top-6 right-6" />
                  <div className="flex space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i < item.rating ? 'text-yellow-400 fill-current' : 'text-stone-200 fill-current'}`} 
                      />
                    ))}
                  </div>
                  <p className="text-stone-600 text-base italic mb-6 flex-grow leading-relaxed">"{item.reviewText}"</p>
                  <div className="flex items-center mt-auto pt-4 border-t border-stone-50">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold mr-3">
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-stone-900">— {item.author}</p>
                      <p className="text-xs text-teal-600 flex items-center mt-0.5 font-medium">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Verified Patient
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-900">More Patient Reviews</h3>
            <div className="h-px bg-stone-200 flex-grow ml-6"></div>
          </div>

          <div className="reviews-grid flex overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 md:mx-0 md:px-0">
            {allReviews.map((quote, idx) => (
              <div 
                key={idx} 
                className="review-card min-w-[85vw] sm:min-w-[350px] snap-center md:min-w-0 bg-white p-8 rounded-3xl shadow-sm border border-stone-100 relative flex flex-col hover:shadow-md transition-shadow"
              >
                <Quote className="w-8 h-8 text-teal-50 absolute top-6 right-6" />
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < quote.rating ? 'text-yellow-400 fill-current' : 'text-stone-200 fill-current'}`} 
                    />
                  ))}
                </div>
                <p className="text-stone-600 text-lg italic mb-6 leading-relaxed flex-grow">"{quote.text}"</p>
                <div className="flex items-center mt-auto pt-4 border-t border-stone-50">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold mr-3">
                    {quote.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">— {quote.author}</p>
                    <p className="text-xs text-teal-600 flex items-center mt-0.5 font-medium">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified Patient
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button 
              onClick={() => setIsReviewModalOpen(true)}
              className="inline-flex items-center justify-center space-x-2 bg-teal-600 text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 px-10 py-4 rounded-full transition-all hover:-translate-y-1 shadow-lg hover:shadow-xl font-bold text-lg w-full sm:w-auto"
            >
              <span>Write a Review</span>
            </button>
          </div>

          {/* Review Modal */}
          {isReviewModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
              <div className="bg-white rounded-2xl p-6 w-full max-w-md relative">
                <button 
                  onClick={() => setIsReviewModalOpen(false)}
                  className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md p-1"
                  aria-label="Close review form"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="text-xl font-bold text-stone-900 mb-4">Write a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4 text-left">
                  <div>
                    <label htmlFor="review-name" className="block text-sm font-medium text-stone-700 mb-1">Your Name</label>
                    <input 
                      id="review-name"
                      type="text" 
                      required
                      value={newReview.author}
                      onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Rating</label>
                    <div className="flex space-x-2" role="group" aria-label="Rating">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({...newReview, rating: star})}
                          className="focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-sm p-0.5"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star className={`w-6 h-6 ${star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-stone-200 fill-current'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="review-text" className="block text-sm font-medium text-stone-700 mb-1">Your Review</label>
                    <textarea 
                      id="review-text"
                      required
                      rows={4}
                      value={newReview.text}
                      onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="Tell us about your experience..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-teal-600 text-white py-2.5 rounded-lg font-medium hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* FAQ Section */}
        <div className="faq-section max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-4">Frequently Asked Questions</h3>
            <p className="text-stone-600">Common questions about your visit and our services.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="faq-item bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-stone-900 pr-8">{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-teal-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                  )}
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === idx ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-stone-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
