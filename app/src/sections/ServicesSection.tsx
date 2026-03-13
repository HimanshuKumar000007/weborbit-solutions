import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Search, Bot, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  className?: string;
}

const services = [
  {
    icon: Globe,
    title: 'Website Design',
    description: 'High-speed, conversion-focused sites that turn visitors into customers.',
    position: 'top-left',
  },
  {
    icon: Search,
    title: 'SEO & Content',
    description: 'Rank higher and earn organic traffic with data-driven strategies.',
    position: 'bottom-left',
  },
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Automate bookings, support, and lead generation with smart AI.',
    position: 'right',
  },
];

export default function ServicesSection({ className = '' }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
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
      // Central portrait
      scrollTl.fromTo(
        portraitRef.current,
        { scale: 0.65, rotate: 12, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, ease: 'power3.out' },
        0
      );

      // Cards with stagger
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        const directions = [
          { x: '-50vw', y: '20vh', rotate: -6 },
          { x: '-50vw', y: '-10vh', rotate: -6 },
          { x: '50vw', y: 0, rotate: 6 },
        ];
        const start = index * 0.06;
        scrollTl.fromTo(
          card,
          { x: directions[index].x, y: directions[index].y, rotate: directions[index].rotate, opacity: 0 },
          { x: 0, y: 0, rotate: 0, opacity: 1, ease: 'power3.out' },
          start
        );
      });

      // Arc reveal
      scrollTl.fromTo(
        arcRef.current,
        { opacity: 0 },
        { opacity: 0.25, ease: 'power2.out' },
        0
      );

      // SETTLE (30%-70%): Elements hold position

      // EXIT (70%-100%)
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        const exitDirections = [
          { x: '-10vw', y: '-10vh' },
          { x: '-10vw', y: '10vh' },
          { x: '10vw', y: 0 },
        ];
        scrollTl.fromTo(
          card,
          { x: 0, y: 0, opacity: 1 },
          { x: exitDirections[index].x, y: exitDirections[index].y, opacity: 0, ease: 'power2.in' },
          0.7
        );
      });

      scrollTl.fromTo(
        portraitRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.92, opacity: 0, ease: 'power2.in' },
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

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`section-pinned bg-space-900 ${className}`}
    >
      {/* Arc accent */}
      <div
        ref={arcRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] border border-electric/20 rounded-full opacity-0"
      />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Central circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/services_portrait.jpg"
            alt="Our Services"
            className="circular-image w-[200px] h-[200px] lg:w-[clamp(240px,30vw,460px)] lg:h-[clamp(240px,30vw,460px)] object-cover"
          />
        </div>

        {/* Service Card A - Top Left */}
        <div
          ref={(el) => { cardsRef.current[0] = el; }}
          className="absolute left-[4vw] lg:left-[18vw] top-[12vh] lg:top-[22vh] w-[42vw] lg:w-[28vw] min-w-[280px] max-w-[400px] z-20"
        >
          <div className="service-card">
            <div className="w-12 h-12 rounded-xl bg-electric/20 flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-electric" />
            </div>
            <h3 className="font-heading text-xl lg:text-2xl font-bold text-text-primary mb-2">
              {services[0].title}
            </h3>
            <p className="text-text-secondary text-sm lg:text-base">
              {services[0].description}
            </p>
          </div>
        </div>

        {/* Service Card B - Bottom Left */}
        <div
          ref={(el) => { cardsRef.current[1] = el; }}
          className="absolute left-[4vw] lg:left-[18vw] bottom-[12vh] lg:top-[62vh] w-[42vw] lg:w-[28vw] min-w-[280px] max-w-[400px] z-20"
        >
          <div className="service-card">
            <div className="w-12 h-12 rounded-xl bg-electric/20 flex items-center justify-center mb-4">
              <Search className="w-6 h-6 text-electric" />
            </div>
            <h3 className="font-heading text-xl lg:text-2xl font-bold text-text-primary mb-2">
              {services[1].title}
            </h3>
            <p className="text-text-secondary text-sm lg:text-base">
              {services[1].description}
            </p>
          </div>
        </div>

        {/* Service Card C - Right */}
        <div
          ref={(el) => { cardsRef.current[2] = el; }}
          className="absolute right-[4vw] lg:left-[72vw] top-1/2 -translate-y-1/2 w-[42vw] lg:w-[28vw] min-w-[280px] max-w-[400px] z-20"
        >
          <div className="service-card">
            <div className="w-12 h-12 rounded-xl bg-electric/20 flex items-center justify-center mb-4">
              <Bot className="w-6 h-6 text-electric" />
            </div>
            <h3 className="font-heading text-xl lg:text-2xl font-bold text-text-primary mb-2">
              {services[2].title}
            </h3>
            <p className="text-text-secondary text-sm lg:text-base mb-4">
              {services[2].description}
            </p>
            <button
              onClick={scrollToContact}
              className="text-electric text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              See all services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
