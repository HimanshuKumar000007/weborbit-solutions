import { Compass, Map, Code, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Discovery',
    description: 'We dive deep into your business goals, target audience, and competitive landscape to understand exactly what you need.',
  },
  {
    number: '02',
    icon: Map,
    title: 'Strategy',
    description: 'Based on our findings, we create a comprehensive roadmap including sitemap, content strategy, and SEO plan.',
  },
  {
    number: '03',
    icon: Code,
    title: 'Development',
    description: 'Our team brings the design to life with clean, performant code that scales with your business.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Growth',
    description: 'We deploy your project and provide ongoing support to ensure continuous improvement and growth.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      <div className="section-container relative">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-section">
          <span className="badge mb-4">Our Process</span>
          <h2 className="font-heading text-heading-1 lg:text-display-sm text-white mb-4">
            How we{' '}
            <span className="gradient-text">work</span>
          </h2>
          <p className="text-body-lg text-white/50">
            A proven four-step process that delivers results, every time.
          </p>
        </div>

        {/* Process steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-grid">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="stagger-item relative"
            >
              <div className="glass rounded-2xl p-6 h-full group hover:bg-white/[0.04] transition-colors">
                {/* Step number */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-heading font-bold text-white/10 group-hover:text-blue-500/20 transition-colors">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <step.icon className="w-5 h-5 text-blue-400" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading text-heading-4 text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-body-sm text-white/50 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector line (hidden on mobile and last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px">
                  <div className="w-full h-full bg-gradient-to-r from-blue-500/30 to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center reveal-section">
          <p className="text-white/50 mb-4">
            Ready to start your project?
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Get Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
