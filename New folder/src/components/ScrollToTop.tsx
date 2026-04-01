import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Prevent browser from restoring scroll position
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    // Clear GSAP scroll memory
    if (ScrollTrigger.clearScrollMemory) {
      ScrollTrigger.clearScrollMemory();
    }

    const forceScrollToTop = () => {
      try {
        window.scroll({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      } catch (e) {
        window.scrollTo(0, 0);
      }
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Execute immediately
    forceScrollToTop();
    
    // Execute multiple times to catch any late renders, GSAP animations, or browser restorations
    const timeouts = [10, 50, 100, 250, 500].map(delay => 
      setTimeout(() => {
        forceScrollToTop();
        if (delay === 100 || delay === 500) {
          ScrollTrigger.refresh();
        }
      }, delay)
    );

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [pathname]);

  return null;
}
