import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Map, Code, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  className?: string;
}

const steps = [
  {
    icon: Compass,
    number: '1',
    title: 'Discovery',
    description: 'Goals, users, competitors.',
    position: 'top',
  },
  {
    icon: Map,
    number: '2',
    title: 'Strategy',
    description: 'Sitemap, content, SEO plan.',
    position: 'right',
  },
  {
    icon: Code,
    number: '3',
    title: 'Build',
    description: 'Design + dev, fast & accessible.',
    position: 'bottom',
  },
  {
    icon: Rocket,
    number: '4',
    title: 'Launch',
    description: 'Deploy, measure, optimize.',
    position: 'left',
  },
];

export default function ProcessSection({ className = '' }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.5,
        },
      });

      // ENTRANCE (0%-30%)
      // Central portrait
      scrollTl.fromTo(
        portraitRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power3.out' },
        0
      );

      // Steps with stagger (orbit feel)
      const stepDirections = [
        { x: 0, y: '-35vh' },
        { x: '35vw', y: 0 },
        { x: 0, y: '35vh' },
        { x: '-35vw', y: 0 },
      ];

      stepsRef.current.forEach((step, index) => {
        if (!step) return;
        scrollTl.fromTo(
          step,
          { x: stepDirections[index].x, y: stepDirections[index].y, opacity: 0, rotate: 4 },
          { x: 0, y: 0, opacity: 1, rotate: 0, ease: 'power3.out' },
          0.05 + index * 0.04
        );
      });

      // Ring draw-on
      scrollTl.fromTo(
        ringRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, ease: 'power2.out' },
        0.1
      );

      // SETTLE (30%-70%): Hold with ambient animation handled by CSS

      // EXIT (70%-100%)
      stepsRef.current.forEach((step, index) => {
        if (!step) return;
        const exitRotations = [8, 8, 8, 8];
        const exitDirections = [
          { x: 0, y: '-12vh' },
          { x: '12vw', y: 0 },
          { x: 0, y: '12vh' },
          { x: '-12vw', y: 0 },
        ];
        scrollTl.fromTo(
          step,
          { x: 0, y: 0, rotate: 0, opacity: 1 },
          { x: exitDirections[index].x, y: exitDirections[index].y, rotate: exitRotations[index], opacity: 0, ease: 'power2.in' },
          0.7
        );
      });

      scrollTl.fromTo(
        portraitRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.9, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ringRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-space-900 ${className}`}
    >
      {/* Connector ring */}
      <div
        ref={ringRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] lg:w-[45vw] lg:h-[45vw] border border-dashed border-white/10 rounded-full opacity-0"
      />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Central circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/process_portrait.jpg"
            alt="Our Process"
            className="circular-image w-[180px] h-[180px] lg:w-[clamp(200px,24vw,380px)] lg:h-[clamp(200px,24vw,380px)] object-cover"
          />
        </div>

        {/* Step 1 - Top */}
        <div
          ref={(el) => { stepsRef.current[0] = el; }}
          className="absolute left-1/2 -translate-x-1/2 top-[8vh] lg:top-[14vh] w-[80vw] lg:w-[22vw] min-w-[260px] max-w-[320px] z-20"
        >
          <div className="process-step">
            <div className="w-10 h-10 rounded-full bg-electric/20 flex items-center justify-center mx-auto mb-3">
              <Compass className="w-5 h-5 text-electric" />
            </div>
            <div className="text-electric text-sm font-bold mb-1">{steps[0].number}</div>
            <h3 className="font-heading text-lg font-bold text-text-primary mb-1">
              {steps[0].title}
            </h3>
            <p className="text-text-secondary text-sm">{steps[0].description}</p>
          </div>
        </div>

        {/* Step 2 - Right */}
        <div
          ref={(el) => { stepsRef.current[1] = el; }}
          className="absolute right-[4vw] lg:left-[76vw] top-1/2 -translate-y-1/2 w-[42vw] lg:w-[22vw] min-w-[200px] max-w-[280px] z-20"
        >
          <div className="process-step">
            <div className="w-10 h-10 rounded-full bg-electric/20 flex items-center justify-center mx-auto mb-3">
              <Map className="w-5 h-5 text-electric" />
            </div>
            <div className="text-electric text-sm font-bold mb-1">{steps[1].number}</div>
            <h3 className="font-heading text-lg font-bold text-text-primary mb-1">
              {steps[1].title}
            </h3>
            <p className="text-text-secondary text-sm">{steps[1].description}</p>
          </div>
        </div>

        {/* Step 3 - Bottom */}
        <div
          ref={(el) => { stepsRef.current[2] = el; }}
          className="absolute left-1/2 -translate-x-1/2 bottom-[8vh] lg:top-[76vh] w-[80vw] lg:w-[22vw] min-w-[260px] max-w-[320px] z-20"
        >
          <div className="process-step">
            <div className="w-10 h-10 rounded-full bg-electric/20 flex items-center justify-center mx-auto mb-3">
              <Code className="w-5 h-5 text-electric" />
            </div>
            <div className="text-electric text-sm font-bold mb-1">{steps[2].number}</div>
            <h3 className="font-heading text-lg font-bold text-text-primary mb-1">
              {steps[2].title}
            </h3>
            <p className="text-text-secondary text-sm">{steps[2].description}</p>
          </div>
        </div>

        {/* Step 4 - Left */}
        <div
          ref={(el) => { stepsRef.current[3] = el; }}
          className="absolute left-[4vw] top-1/2 -translate-y-1/2 w-[42vw] lg:w-[22vw] min-w-[200px] max-w-[280px] z-20"
        >
          <div className="process-step">
            <div className="w-10 h-10 rounded-full bg-electric/20 flex items-center justify-center mx-auto mb-3">
              <Rocket className="w-5 h-5 text-electric" />
            </div>
            <div className="text-electric text-sm font-bold mb-1">{steps[3].number}</div>
            <h3 className="font-heading text-lg font-bold text-text-primary mb-1">
              {steps[3].title}
            </h3>
            <p className="text-text-secondary text-sm">{steps[3].description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
