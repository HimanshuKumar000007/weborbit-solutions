import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTASectionProps {
  className?: string;
}

export default function FinalCTASection({ className = '' }: FinalCTASectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const arcRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.5,
        },
      });

      // ENTRANCE (0%-30%)
      // Portrait from left
      scrollTl.fromTo(
        portraitRef.current,
        { x: '-60vw', rotate: -10, opacity: 0 },
        { x: 0, rotate: 0, opacity: 1, ease: 'power3.out' },
        0
      );

      // Card from right
      scrollTl.fromTo(
        cardRef.current,
        { x: '60vw', scale: 0.96, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'power3.out' },
        0.08
      );

      // Button scale in
      scrollTl.fromTo(
        buttonRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0.18
      );

      // Arc
      scrollTl.fromTo(
        arcRef.current,
        { opacity: 0 },
        { opacity: 0.3, ease: 'power2.out' },
        0
      );

      // SETTLE (30%-70%): Hold with button glow pulse via CSS

      // EXIT (70%-100%) - Keep higher opacity until 95%
      scrollTl.fromTo(
        portraitRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        arcRef.current,
        { opacity: 0.3 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-space-900 ${className}`}
    >
      {/* Arc behind portrait */}
      <div
        ref={arcRef}
        className="absolute left-[-15vw] top-1/2 -translate-y-1/2 w-[55vw] h-[85vh] gradient-arc rounded-full opacity-0 blur-3xl"
      />

      {/* Glow orb */}
      <div className="absolute right-[20vw] top-1/2 -translate-y-1/2 w-[30vw] h-[30vw] glow-orb rounded-full opacity-40" />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center">
        {/* Left circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-[4vw] lg:left-[22vw] top-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/cta_portrait.jpg"
            alt="Ready to launch"
            className="circular-image w-[220px] h-[220px] lg:w-[clamp(240px,30vw,460px)] lg:h-[clamp(240px,30vw,460px)] object-cover"
          />
        </div>

        {/* Right glass CTA card */}
        <div
          ref={cardRef}
          className="absolute right-[4vw] lg:left-[58vw] top-1/2 -translate-y-1/2 w-[90vw] lg:w-[36vw] min-w-[320px] max-w-[520px] z-20"
        >
          <div className="glass-card-strong p-6 lg:p-10">
            {/* Headline */}
            <h2 className="font-heading text-3xl lg:text-4xl xl:text-5xl font-bold text-text-primary leading-tight mb-4">
              Ready to{' '}
              <span className="text-electric">launch?</span>
            </h2>

            {/* Body */}
            <p className="text-text-secondary text-base lg:text-lg leading-relaxed mb-8">
              Tell us what you're building. We'll reply within 24 hours with a
              free strategy call and project estimate.
            </p>

            {/* CTA Button */}
            <button
              ref={buttonRef}
              onClick={scrollToContact}
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 mb-4 animate-pulse-glow"
            >
              Get Free Strategy Call
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Secondary contact */}
            <a
              href="mailto:weborbitsolutions0@gmail.com"
              className="text-text-secondary text-sm flex items-center gap-2 hover:text-text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              Or email weborbitsolutions0@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
