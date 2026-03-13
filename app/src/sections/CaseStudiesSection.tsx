import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, TrendingUp, Users, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudiesSectionProps {
  className?: string;
}

export default function CaseStudiesSection({ className = '' }: CaseStudiesSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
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
      // Left image from left
      scrollTl.fromTo(
        imageRef.current,
        { x: '-55vw', rotate: -8, opacity: 0 },
        { x: 0, rotate: 0, opacity: 1, ease: 'power3.out' },
        0
      );

      // Right card from right
      scrollTl.fromTo(
        cardRef.current,
        { x: '55vw', scale: 0.97, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'power3.out' },
        0.08
      );

      // Dots stagger
      if (dotsRef.current) {
        const dots = dotsRef.current.querySelectorAll('.dot');
        scrollTl.fromTo(
          dots,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.02, ease: 'back.out(1.7)' },
          0.18
        );
      }

      // Arc fade in
      scrollTl.fromTo(
        arcRef.current,
        { opacity: 0 },
        { opacity: 0.25, ease: 'power2.out' },
        0
      );

      // SETTLE (30%-70%): Hold with subtle image rotation

      // EXIT (70%-100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        arcRef.current,
        { opacity: 0.25 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className={`section-pinned bg-space-900 ${className}`}
    >
      {/* Arc accent */}
      <div
        ref={arcRef}
        className="absolute left-[-15vw] top-1/2 -translate-y-1/2 w-[50vw] h-[80vh] gradient-arc rounded-full opacity-0 blur-3xl"
      />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center">
        {/* Left circular case study image */}
        <div
          ref={imageRef}
          className="absolute left-[4vw] lg:left-[24vw] top-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/case_clinic_image.jpg"
            alt="Clinic Booking Experience"
            className="circular-image w-[220px] h-[220px] lg:w-[clamp(240px,30vw,460px)] lg:h-[clamp(240px,30vw,460px)] object-cover"
          />
        </div>

        {/* Right glass case card */}
        <div
          ref={cardRef}
          className="absolute right-[4vw] lg:left-[58vw] top-1/2 -translate-y-1/2 w-[90vw] lg:w-[36vw] min-w-[320px] max-w-[520px] z-20"
        >
          <div className="glass-card-strong p-6 lg:p-10">
            {/* Project dots */}
            <div ref={dotsRef} className="flex gap-2 mb-6">
              <div className="dot w-2 h-2 rounded-full bg-electric" />
              <div className="dot w-2 h-2 rounded-full bg-white/30" />
              <div className="dot w-2 h-2 rounded-full bg-white/30" />
            </div>

            {/* Label */}
            <p className="micro-label mb-3">Featured Project</p>

            {/* Headline */}
            <h2 className="font-heading text-2xl lg:text-3xl xl:text-4xl font-bold text-text-primary leading-tight mb-4">
              Clinic Booking
              <span className="text-electric"> Experience</span>
            </h2>

            {/* Description */}
            <p className="text-text-secondary text-base leading-relaxed mb-6">
              Redesigned scheduling flow + local SEO for a healthcare clinic.
              Result: 3× bookings, 40% lower bounce rate, and improved patient
              satisfaction.
            </p>

            {/* Results metrics */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-3 rounded-lg bg-white/[0.03]">
                <TrendingUp className="w-5 h-5 text-electric mx-auto mb-1" />
                <div className="font-heading text-lg font-bold text-text-primary">3×</div>
                <div className="text-text-secondary text-xs">Bookings</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/[0.03]">
                <Users className="w-5 h-5 text-electric mx-auto mb-1" />
                <div className="font-heading text-lg font-bold text-text-primary">40%</div>
                <div className="text-text-secondary text-xs">Less Bounce</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/[0.03]">
                <Clock className="w-5 h-5 text-electric mx-auto mb-1" />
                <div className="font-heading text-lg font-bold text-text-primary">2.1s</div>
                <div className="text-text-secondary text-xs">Load Time</div>
              </div>
            </div>

            {/* CTA */}
            <button className="text-electric font-medium flex items-center gap-2 hover:gap-3 transition-all">
              View case study
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
