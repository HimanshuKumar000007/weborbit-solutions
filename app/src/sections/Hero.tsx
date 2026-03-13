import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Content animation
      tl.fromTo(
        contentRef.current?.querySelectorAll('.animate-item') || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.8 },
        0.2
      );

      // Image animation
      tl.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.95, x: 40 },
        { opacity: 1, scale: 1, x: 0, duration: 1 },
        0.4
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      
      {/* Radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-radial-glow" />

      <div className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div ref={contentRef} className="max-w-2xl">
            {/* Badge */}
            <div className="animate-item inline-flex items-center gap-2 mb-6">
              <span className="badge">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Now accepting new projects
              </span>
            </div>

            {/* Headline */}
            <h1 className="animate-item font-heading text-display-sm lg:text-display text-white mb-6">
              Build websites that{' '}
              <span className="gradient-text">convert visitors</span> into customers
            </h1>

            {/* Description */}
            <p className="animate-item text-body-lg text-white/60 mb-8 max-w-lg">
              WebOrbit Solutions helps businesses grow with high-performance websites, 
              AI automation, and data-driven digital marketing strategies.
            </p>

            {/* CTA Buttons */}
            <div className="animate-item flex flex-wrap gap-4 mb-12">
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('#portfolio')}
                className="btn-secondary"
              >
                <Play className="w-4 h-4" />
                View Our Work
              </button>
            </div>

            {/* Trust indicators */}
            <div className="animate-item flex flex-wrap items-center gap-6 lg:gap-8">
              <div>
                <div className="stat-number text-2xl lg:text-3xl">200+</div>
                <div className="text-body-sm text-white/40">Projects Delivered</div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <div className="stat-number text-2xl lg:text-3xl">98%</div>
                <div className="text-body-sm text-white/40">Client Satisfaction</div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <div className="stat-number text-2xl lg:text-3xl">3×</div>
                <div className="text-body-sm text-white/40">Average ROI</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div ref={imageRef} className="relative hidden lg:block">
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="/hero_portrait.jpg"
                  alt="WebOrbit Solutions"
                  className="w-full aspect-[4/5] object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060a]/60 via-transparent to-transparent" />
              </div>

              {/* Floating card - Stats */}
              <div className="absolute -bottom-6 -left-6 glass rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">Project Delivered</div>
                    <div className="text-blue-400 text-xs">On time, every time</div>
                  </div>
                </div>
              </div>

              {/* Floating card - Rating */}
              <div className="absolute -top-4 -right-4 glass rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-white font-medium text-sm">5.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#05060a] to-transparent" />
    </section>
  );
}
