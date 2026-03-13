import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PricingSectionProps {
  className?: string;
}

const plans = [
  {
    name: 'Starter',
    description: 'Landing page + SEO basics',
    price: '₹7,000',
    features: [
      'Single-page website',
      'Mobile responsive',
      'Basic SEO setup',
      'Contact form',
      '2 revision rounds',
    ],
    featured: false,
  },
  {
    name: 'Business',
    description: 'Full site + content + analytics',
    price: '₹15,000',
    features: [
      'Multi-page website (up to 5)',
      'Advanced SEO optimization',
      'Content strategy',
      'Google Analytics setup',
      'Speed optimization',
      '4 revision rounds',
    ],
    featured: true,
  },
  {
    name: 'Premium',
    description: 'Custom builds + automation',
    price: 'Custom',
    features: [
      'Unlimited pages',
      'Custom functionality',
      'AI automation integration',
      'CRM integration',
      'Priority support',
      'Unlimited revisions',
    ],
    featured: false,
  },
];

export default function PricingSection({ className = '' }: PricingSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const plansRef = useRef<(HTMLDivElement | null)[]>([]);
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
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power3.out' },
        0
      );

      // Card from right
      scrollTl.fromTo(
        cardRef.current,
        { x: '60vw', scale: 0.96, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'power3.out' },
        0.1
      );

      // Plan rows stagger
      plansRef.current.forEach((plan, index) => {
        if (!plan) return;
        scrollTl.fromTo(
          plan,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.18 + index * 0.03
        );
      });

      // Arc
      scrollTl.fromTo(
        arcRef.current,
        { opacity: 0 },
        { opacity: 0.25, ease: 'power2.out' },
        0
      );

      // SETTLE (30%-70%): Hold with accent border pulse via CSS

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
      id="pricing"
      className={`section-pinned bg-space-900 ${className}`}
    >
      {/* Arc accent */}
      <div
        ref={arcRef}
        className="absolute left-[-10vw] top-1/2 -translate-y-1/2 w-[45vw] h-[70vh] gradient-arc rounded-full opacity-0 blur-3xl"
      />

      {/* Content container */}
      <div className="relative w-full h-full flex items-center">
        {/* Left circular portrait */}
        <div
          ref={portraitRef}
          className="absolute left-[4vw] lg:left-[22vw] top-1/2 -translate-y-1/2 z-10"
        >
          <img
            src="/pricing_portrait.jpg"
            alt="Pricing"
            className="circular-image w-[200px] h-[200px] lg:w-[clamp(220px,28vw,420px)] lg:h-[clamp(220px,28vw,420px)] object-cover"
          />
        </div>

        {/* Right glass pricing card */}
        <div
          ref={cardRef}
          className="absolute right-[4vw] lg:left-[58vw] top-1/2 -translate-y-1/2 w-[90vw] lg:w-[36vw] min-w-[320px] max-w-[520px] z-20"
        >
          <div className="glass-card-strong p-6 lg:p-10">
            {/* Headline */}
            <h2 className="font-heading text-2xl lg:text-3xl xl:text-4xl font-bold text-text-primary leading-tight mb-8">
              Pricing that{' '}
              <span className="text-electric">scales with you.</span>
            </h2>

            {/* Pricing plans */}
            <div className="space-y-4 mb-8">
              {plans.map((plan, index) => (
                <div
                  key={plan.name}
                  ref={(el) => { plansRef.current[index] = el; }}
                  className={`p-4 rounded-xl border transition-all duration-300 ${plan.featured
                      ? 'bg-electric/10 border-electric/50'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                    }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-text-primary">
                        {plan.name}
                      </span>
                      {plan.featured && (
                        <Sparkles className="w-4 h-4 text-electric" />
                      )}
                    </div>
                    <span className="font-heading font-bold text-electric">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm mb-3">
                    {plan.description}
                  </p>
                  <ul className="space-y-1">
                    {plan.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-text-secondary text-xs"
                      >
                        <Check className="w-3 h-3 text-electric flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={scrollToContact}
              className="text-electric font-medium flex items-center gap-2 hover:gap-3 transition-all"
            >
              Compare all plans
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
