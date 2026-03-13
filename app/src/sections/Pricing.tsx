import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses getting started',
    price: '₹7,000',
    period: 'one-time',
    features: [
      '1-5 page website',
      'Mobile responsive design',
      'Basic SEO setup',
      'Contact form integration',
      '2 revision rounds',
    ],
    featured: false,
    cta: 'Get Started',
  },
  {
    name: 'Business',
    description: 'For growing businesses that need more',
    price: '₹15,000',
    period: 'one-time',
    features: [
      '5-10 page website',
      'Advanced SEO optimization',
      'Content strategy & copywriting',
      'Google Analytics setup',
      'Speed optimization',
      '4 revision rounds',
    ],
    featured: true,
    cta: 'Most Popular',
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large organizations',
    price: 'Custom',
    period: 'quote',
    features: [
      'Unlimited pages',
      'Custom functionality',
      'AI automation integration',
      'CRM & third-party integrations',
      'Priority support',
      'Unlimited revisions',
      'Dedicated account manager',
    ],
    featured: false,
    cta: 'Contact Us',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/3 to-transparent" />

      <div className="section-container relative">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-section">
          <span className="badge mb-4">Pricing</span>
          <h2 className="font-heading text-heading-1 lg:text-display-sm text-white mb-4">
            Simple, transparent{' '}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-body-lg text-white/50">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 stagger-grid">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`stagger-item relative rounded-2xl p-8 ${plan.featured
                  ? 'pricing-featured'
                  : 'glass hover:bg-white/[0.04] transition-colors'
                }`}
            >
              {/* Featured badge */}
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-blue-500 text-white">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="font-heading text-heading-4 text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-white/50 text-sm">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="font-heading text-4xl font-bold text-white">
                  {plan.price}
                </span>
                {plan.period !== 'quote' && (
                  <span className="text-white/40 text-sm ml-2">
                    {plan.period}
                  </span>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-blue-400" />
                    </div>
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-3 rounded-xl font-medium text-sm transition-all ${plan.featured
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                  }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center reveal-section">
          <p className="text-white/40 text-sm">
            All plans include a free consultation. Need something custom?{' '}
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Let's talk
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
