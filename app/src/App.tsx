import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './sections/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import ViewAllProjects from './sections/views/ViewAllProjects';
import Blog from './sections/views/Blog';
import BlogPost from './sections/views/BlogPost';
import PrivacyPolicy from './sections/views/PrivacyPolicy';
import TermsOfService from './sections/views/TermsOfService';
import CookiePolicy from './sections/views/CookiePolicy';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  useEffect(() => {
    // Initialize scroll animations
    const ctx = gsap.context(() => {
      // Fade in sections on scroll
      const sections = gsap.utils.toArray<HTMLElement>('.reveal-section');
      
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Stagger reveal for grid items
      const grids = gsap.utils.toArray<HTMLElement>('.stagger-grid');
      
      grids.forEach((grid) => {
        const items = grid.querySelectorAll('.stagger-item');
        gsap.fromTo(
          items,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-[#05060a] overflow-x-hidden">
        {/* Subtle noise overlay */}
        <div className="noise" />
        
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(800px,100vw)] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />
          <div className="absolute top-[50vh] right-0 w-[min(600px,80vw)] h-[600px] bg-blue-600/3 rounded-full blur-[150px]" />
        </div>

        {/* Navigation */}
        <Navbar />
        
        {/* Main content */}
        <main className="relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<ViewAllProjects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
