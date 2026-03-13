import { Globe, Search, Bot, Smartphone, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Custom high-speed websites designed for conversions. Built with modern technologies for optimal performance.',
    features: ['Responsive Design', 'SEO Optimized', 'Fast Loading'],
    color: 'blue',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Rank higher on Google and drive organic traffic with our data-driven SEO strategies.',
    features: ['Keyword Research', 'On-page SEO', 'Link Building'],
    color: 'purple',
  },
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Automate bookings, support, and lead generation with intelligent AI solutions.',
    features: ['Chatbots', 'Workflow Automation', 'Lead Scoring'],
    color: 'green',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Powerful Android and iOS applications that deliver exceptional user experiences.',
    features: ['Native Apps', 'Cross-platform', 'UI/UX Design'],
    color: 'orange',
  },
];

export default function Services() {
  return (
    <section id="services" className="section relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="section-container relative">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-section">
          <span className="badge mb-4">Our Services</span>
          <h2 className="font-heading text-heading-1 lg:text-display-sm text-white mb-4">
            Everything you need to{' '}
            <span className="gradient-text">grow online</span>
          </h2>
          <p className="text-body-lg text-white/50">
            From stunning websites to intelligent automation, we provide end-to-end digital solutions.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6 stagger-grid">
          {services.map((service) => (
            <div
              key={service.title}
              className="stagger-item group glass glass-hover rounded-2xl p-8 card-highlight cursor-pointer"
            >
              {/* Icon */}
              <div className="icon-container mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-5 h-5 text-blue-400" />
              </div>

              {/* Content */}
              <h3 className="font-heading text-heading-4 text-white mb-3 group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-body text-white/50 mb-6">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 text-xs text-white/60 bg-white/5 rounded-full border border-white/5"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Link */}
              <div className="flex items-center gap-2 text-sm text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
