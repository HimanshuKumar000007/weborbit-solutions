import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Arc entrance
      tl.fromTo(
        arcRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 1.2 },
        0
      );

      // Portrait entrance
      tl.fromTo(
        portraitRef.current,
        { x: '-40vw', scale: 0.85, rotate: -8, opacity: 0 },
        { x: 0, scale: 1, rotate: 0, opacity: 1, duration: 1.2 },
        0.1
      );

      // Card entrance
      tl.fromTo(
        cardRef.current,
        { x: '40vw', scale: 0.96, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, duration: 1.2 },
        0.2
      );

      // Headline words stagger
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, duration: 0.6 },
          0.5
        );
      }

      // CTA entrance
      tl.fromTo(
        ctaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.8
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.5,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([portraitRef.current, cardRef.current, arcRef.current], {
              opacity: 1,
              x: 0,
              scale: 1,
            });
          },
        },
      });

      // ENTRANCE (0%-30%): Hold position (already animated in)
      // SETTLE (30%-70%): Static
      
      // EXIT (70%-100%)
      scrollTl.fromTo(
        portraitRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-18vw', scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: '18vw', scale: 0.96, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        arcRef.current,
        { opacity: 1 },
        { opacity: 0.15, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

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
      ref={sectionRef}
      id="hero"
      className={`section-pinned bg-space-900 ${className}`}
    >
      {/* Gradient arc background */}
      <div
        ref={arcRef}
        className="absolute left-[-20vw] top-1/2 -translate-y-1/2 w-[60vw] h-[110vh] gradient-arc rounded-full opacity-35 blur-3xl"
      />

      {/* Glow orb */}
      <div className="absolute left-[15vw] top-1/2 -translate-y-1/2 w-[40vw] h-[40vw] glow-orb rounded-full opacity-50" />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center">
        {/* Circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-[8vw] lg:left-[18vw] top-1/2 -translate-y-1/2 z-10"
        >
          <div className="relative">
            <img
              src="/hero_portrait.jpg"
              alt="WebOrbit Solutions"
              className="circular-image w-[260px] h-[260px] lg:w-[clamp(260px,34vw,520px)] lg:h-[clamp(260px,34vw,520px)] object-cover"
            />
            {/* Subtle ring around portrait */}
            <div className="absolute inset-[-8px] rounded-full border border-white/10 pointer-events-none" />
          </div>
        </div>

        {/* Glass content card */}
        <div
          ref={cardRef}
          className="absolute right-[4vw] lg:right-[6vw] top-1/2 -translate-y-1/2 w-[90vw] lg:w-[38vw] min-w-[340px] max-w-[560px] z-20"
        >
          <div className="glass-card-strong p-6 lg:p-10">
            {/* Micro label */}
            <p className="micro-label mb-4">WebOrbit Solutions</p>

            {/* Headline */}
            <h1
              ref={headlineRef}
              className="font-heading text-3xl lg:text-5xl xl:text-[56px] font-bold text-text-primary leading-[1.05] mb-6"
            >
              <span className="word inline-block">Smart</span>{' '}
              <span className="word inline-block">Websites.</span>
              <br />
              <span className="word inline-block text-electric">Powerful</span>{' '}
              <span className="word inline-block text-electric">Growth.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-text-secondary text-base lg:text-lg leading-relaxed mb-8">
              We design, build, and optimize digital experiences that turn
              visitors into customers. From high-performance websites to AI
              automation, we help businesses grow.
            </p>

            {/* CTA buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary flex items-center justify-center gap-2"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('#work')}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                View Our Work
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-space-900 to-transparent pointer-events-none" />
    </section>
  );
}
