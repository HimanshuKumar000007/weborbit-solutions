import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Zap, Search, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ResultsSectionProps {
  className?: string;
}

const metrics = [
  {
    icon: TrendingUp,
    value: '3×',
    label: 'more leads within 90 days',
  },
  {
    icon: Zap,
    value: '<2.5s',
    label: 'load times as standard',
  },
  {
    icon: Search,
    value: 'SEO',
    label: 'first architecture',
  },
];

export default function ResultsSection({ className = '' }: ResultsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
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
      // Left portrait from left
      scrollTl.fromTo(
        portraitRef.current,
        { x: '-60vw', rotate: -10, opacity: 0 },
        { x: 0, rotate: 0, opacity: 1, ease: 'power3.out' },
        0
      );

      // Right card from right
      scrollTl.fromTo(
        cardRef.current,
        { x: '60vw', scale: 0.96, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'power3.out' },
        0.08
      );

      // Headline words stagger
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.12
        );
      }

      // Arc fade in
      scrollTl.fromTo(
        arcRef.current,
        { opacity: 0 },
        { opacity: 0.3, ease: 'power2.out' },
        0
      );

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(
        portraitRef.current,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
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

  const scrollToWork = () => {
    const element = document.querySelector('#work');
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
        className="absolute left-[-10vw] top-1/2 -translate-y-1/2 w-[50vw] h-[80vh] gradient-arc rounded-full opacity-0 blur-3xl"
      />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center">
        {/* Left circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-[4vw] lg:left-[22vw] top-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/results_portrait.jpg"
            alt="Results"
            className="circular-image w-[200px] h-[200px] lg:w-[clamp(220px,28vw,420px)] lg:h-[clamp(220px,28vw,420px)] object-cover"
          />
        </div>

        {/* Right glass results card */}
        <div
          ref={cardRef}
          className="absolute right-[4vw] lg:left-[58vw] top-1/2 -translate-y-1/2 w-[90vw] lg:w-[36vw] min-w-[320px] max-w-[520px] z-20"
        >
          <div className="glass-card-strong p-6 lg:p-10">
            {/* Headline */}
            <h2
              ref={headlineRef}
              className="font-heading text-2xl lg:text-4xl xl:text-[44px] font-bold text-text-primary leading-[1.1] mb-8"
            >
              <span className="word inline-block">Results</span>{' '}
              <span className="word inline-block">that</span>{' '}
              <span className="word inline-block">move</span>{' '}
              <span className="word inline-block">the</span>{' '}
              <span className="word inline-block text-electric">needle.</span>
            </h2>

            {/* Metrics */}
            <div className="space-y-5 mb-8">
              {metrics.map((metric, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5"
                >
                  <div className="w-10 h-10 rounded-lg bg-electric/20 flex items-center justify-center flex-shrink-0">
                    <metric.icon className="w-5 h-5 text-electric" />
                  </div>
                  <div>
                    <span className="font-heading text-xl font-bold text-text-primary">
                      {metric.value}
                    </span>
                    <span className="text-text-secondary text-sm ml-2">
                      {metric.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={scrollToWork}
              className="text-electric font-medium flex items-center gap-2 hover:gap-3 transition-all"
            >
              Read the case study
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
