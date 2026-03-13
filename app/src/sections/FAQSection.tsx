import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Clock, FileText, Layers, Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FAQSectionProps {
  className?: string;
}

const faqs = [
  {
    icon: Clock,
    question: 'How long does a project take?',
    answer: 'Typical websites take 3–6 weeks from discovery to launch. Complex projects with custom functionality may take 8–12 weeks. We\'ll provide a detailed timeline during our initial consultation.',
    position: 'top',
  },
  {
    icon: FileText,
    question: 'Do you handle content?',
    answer: 'Yes. We offer copywriting and imagery sourcing as part of our packages. Our content team creates SEO-optimized copy that resonates with your target audience.',
    position: 'right',
  },
  {
    icon: Layers,
    question: 'What platforms do you use?',
    answer: 'We specialize in Next.js, Webflow, and custom React applications. The choice depends on your specific needs, budget, and long-term maintenance requirements.',
    position: 'bottom',
  },
  {
    icon: Search,
    question: 'Is SEO included?',
    answer: 'On-page SEO is standard in all our packages. This includes meta tags, structured data, image optimization, and performance tuning. Advanced SEO strategies are available as add-ons.',
    position: 'left',
  },
];

export default function FAQSection({ className = '' }: FAQSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        { scale: 0.75, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power3.out' },
        0
      );

      // FAQ cards from respective directions
      const faqDirections = [
        { x: 0, y: '-30vh' },
        { x: '30vw', y: 0 },
        { x: 0, y: '30vh' },
        { x: '-30vw', y: 0 },
      ];

      faqsRef.current.forEach((faq, index) => {
        if (!faq) return;
        scrollTl.fromTo(
          faq,
          { x: faqDirections[index].x, y: faqDirections[index].y, opacity: 0, rotate: 3 },
          { x: 0, y: 0, opacity: 1, rotate: 0, ease: 'power3.out' },
          0.05 + index * 0.04
        );
      });

      // Ring
      scrollTl.fromTo(
        ringRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, ease: 'power2.out' },
        0.1
      );

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      faqsRef.current.forEach((faq, index) => {
        if (!faq) return;
        const exitDirections = [
          { x: 0, y: '-10vh' },
          { x: '10vw', y: 0 },
          { x: 0, y: '10vh' },
          { x: '-10vw', y: 0 },
        ];
        scrollTl.fromTo(
          faq,
          { x: 0, y: 0, opacity: 1 },
          { x: exitDirections[index].x, y: exitDirections[index].y, opacity: 0, ease: 'power2.in' },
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

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-space-900 ${className}`}
    >
      {/* Connector ring */}
      <div
        ref={ringRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[65vw] h-[65vw] lg:w-[50vw] lg:h-[50vw] border border-dashed border-white/10 rounded-full opacity-0"
      />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Central circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/faq_portrait.jpg"
            alt="FAQ"
            className="circular-image w-[160px] h-[160px] lg:w-[clamp(200px,24vw,380px)] lg:h-[clamp(200px,24vw,380px)] object-cover"
          />
        </div>

        {/* FAQ 1 - Top */}
        <div
          ref={(el) => { faqsRef.current[0] = el; }}
          className="absolute left-1/2 -translate-x-1/2 top-[6vh] lg:top-[14vh] w-[90vw] lg:w-[44vw] min-w-[300px] max-w-[600px] z-20"
        >
          <div className="faq-item">
            <button
              onClick={() => toggleFAQ(0)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-electric/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-electric" />
                </div>
                <span className="font-medium text-text-primary text-sm lg:text-base">
                  {faqs[0].question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-text-secondary transition-transform duration-300 ${
                  openIndex === 0 ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 0 ? 'max-h-40' : 'max-h-0'
              }`}
            >
              <p className="px-4 pb-4 text-text-secondary text-sm">
                {faqs[0].answer}
              </p>
            </div>
          </div>
        </div>

        {/* FAQ 2 - Right */}
        <div
          ref={(el) => { faqsRef.current[1] = el; }}
          className="absolute right-[2vw] lg:left-[74vw] top-1/2 -translate-y-1/2 w-[45vw] lg:w-[22vw] min-w-[200px] max-w-[320px] z-20"
        >
          <div className="faq-item">
            <button
              onClick={() => toggleFAQ(1)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-electric/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-electric" />
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-text-secondary transition-transform duration-300 ${
                  openIndex === 1 ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 1 ? 'max-h-48' : 'max-h-0'
              }`}
            >
              <p className="px-4 pb-4 text-text-secondary text-sm">
                {faqs[1].answer}
              </p>
            </div>
          </div>
          <p className="px-4 py-2 text-text-primary text-sm font-medium">
            {faqs[1].question}
          </p>
        </div>

        {/* FAQ 3 - Bottom */}
        <div
          ref={(el) => { faqsRef.current[2] = el; }}
          className="absolute left-1/2 -translate-x-1/2 bottom-[6vh] lg:top-[78vh] w-[90vw] lg:w-[44vw] min-w-[300px] max-w-[600px] z-20"
        >
          <div className="faq-item">
            <button
              onClick={() => toggleFAQ(2)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-electric/20 flex items-center justify-center flex-shrink-0">
                  <Layers className="w-4 h-4 text-electric" />
                </div>
                <span className="font-medium text-text-primary text-sm lg:text-base">
                  {faqs[2].question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-text-secondary transition-transform duration-300 ${
                  openIndex === 2 ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 2 ? 'max-h-40' : 'max-h-0'
              }`}
            >
              <p className="px-4 pb-4 text-text-secondary text-sm">
                {faqs[2].answer}
              </p>
            </div>
          </div>
        </div>

        {/* FAQ 4 - Left */}
        <div
          ref={(el) => { faqsRef.current[3] = el; }}
          className="absolute left-[2vw] top-1/2 -translate-y-1/2 w-[45vw] lg:w-[22vw] min-w-[200px] max-w-[320px] z-20"
        >
          <div className="faq-item">
            <button
              onClick={() => toggleFAQ(3)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-electric/20 flex items-center justify-center flex-shrink-0">
                  <Search className="w-4 h-4 text-electric" />
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-text-secondary transition-transform duration-300 ${
                  openIndex === 3 ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 3 ? 'max-h-40' : 'max-h-0'
              }`}
            >
              <p className="px-4 pb-4 text-text-secondary text-sm">
                {faqs[3].answer}
              </p>
            </div>
          </div>
          <p className="px-4 py-2 text-text-primary text-sm font-medium">
            {faqs[3].question}
          </p>
        </div>
      </div>
    </section>
  );
}
