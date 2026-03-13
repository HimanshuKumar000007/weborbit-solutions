import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsSectionProps {
  className?: string;
}

const testimonials = [
  {
    quote: 'WebOrbit turned our site into a lead engine. The results exceeded all expectations.',
    name: 'Ava Mitchell',
    role: 'Marketing Lead',
    image: '/client_ava.jpg',
    position: 'top-left',
  },
  {
    quote: 'Fast, clear, and obsessively detailed. They truly care about delivering excellence.',
    name: 'Daniel Reyes',
    role: 'Founder',
    image: '/client_daniel.jpg',
    position: 'bottom-left',
  },
  {
    quote: 'Our best investment this year. The ROI has been incredible.',
    name: 'Sarah Lin',
    role: 'COO',
    image: '/client_sarah.jpg',
    position: 'right',
  },
];

export default function TestimonialsSection({ className = '' }: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);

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
        { scale: 0.75, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power3.out' },
        0
      );

      // Cards fly in from their respective sides
      const cardDirections = [
        { x: '-50vw', y: 0 },
        { x: '-50vw', y: 0 },
        { x: '50vw', y: 0 },
      ];

      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        scrollTl.fromTo(
          card,
          { x: cardDirections[index].x, y: cardDirections[index].y, opacity: 0, rotate: index === 2 ? 4 : -4 },
          { x: 0, y: 0, opacity: 1, rotate: 0, ease: 'power3.out' },
          0.1 + index * 0.05
        );
      });

      // Ring
      scrollTl.fromTo(
        ringRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, ease: 'power2.out' },
        0.1
      );

      // SETTLE (30%-70%): Hold with gentle orbit animation via CSS

      // EXIT (70%-100%)
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        const exitDirections = [
          { x: '-12vw', y: '-8vh' },
          { x: '-12vw', y: '8vh' },
          { x: '12vw', y: 0 },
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
      {/* Subtle ring */}
      <div
        ref={ringRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] lg:w-[40vw] lg:h-[40vw] border border-white/5 rounded-full opacity-0"
      />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Central circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/testimonials_portrait.jpg"
            alt="Client Testimonials"
            className="circular-image w-[180px] h-[180px] lg:w-[clamp(200px,24vw,380px)] lg:h-[clamp(200px,24vw,380px)] object-cover"
          />
        </div>

        {/* Testimonial Card A - Top Left */}
        <div
          ref={(el) => { cardsRef.current[0] = el; }}
          className="absolute left-[4vw] lg:left-[16vw] top-[10vh] lg:top-[22vh] w-[42vw] lg:w-[28vw] min-w-[260px] max-w-[380px] z-20"
        >
          <div className="testimonial-card">
            <Quote className="w-8 h-8 text-electric/40 mb-4" />
            <p className="text-text-primary text-sm lg:text-base leading-relaxed mb-4">
              "{testimonials[0].quote}"
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[0].image}
                alt={testimonials[0].name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="font-medium text-text-primary text-sm">
                  {testimonials[0].name}
                </div>
                <div className="text-text-secondary text-xs">
                  {testimonials[0].role}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Card B - Bottom Left */}
        <div
          ref={(el) => { cardsRef.current[1] = el; }}
          className="absolute left-[4vw] lg:left-[16vw] bottom-[10vh] lg:top-[62vh] w-[42vw] lg:w-[28vw] min-w-[260px] max-w-[380px] z-20"
        >
          <div className="testimonial-card">
            <Quote className="w-8 h-8 text-electric/40 mb-4" />
            <p className="text-text-primary text-sm lg:text-base leading-relaxed mb-4">
              "{testimonials[1].quote}"
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[1].image}
                alt={testimonials[1].name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="font-medium text-text-primary text-sm">
                  {testimonials[1].name}
                </div>
                <div className="text-text-secondary text-xs">
                  {testimonials[1].role}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Card C - Right */}
        <div
          ref={(el) => { cardsRef.current[2] = el; }}
          className="absolute right-[4vw] lg:left-[72vw] top-1/2 -translate-y-1/2 w-[42vw] lg:w-[28vw] min-w-[260px] max-w-[380px] z-20"
        >
          <div className="testimonial-card">
            <Quote className="w-8 h-8 text-electric/40 mb-4" />
            <p className="text-text-primary text-sm lg:text-base leading-relaxed mb-4">
              "{testimonials[2].quote}"
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[2].image}
                alt={testimonials[2].name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="font-medium text-text-primary text-sm">
                  {testimonials[2].name}
                </div>
                <div className="text-text-secondary text-xs">
                  {testimonials[2].role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
