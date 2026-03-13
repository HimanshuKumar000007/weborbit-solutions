import { TrendingUp, Users, Clock, Award } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: '10+',
    label: 'Projects Completed',
    description: 'Successful deliveries across industries',
  },
  {
    icon: Users,
    value: '98%',
    label: 'Client Satisfaction',
    description: 'Based on post-project surveys',
  },
  {
    icon: Clock,
    value: '3×',
    label: 'Average ROI',
    description: 'Return on investment for clients',
  },
  {
    icon: Award,
    value: '5+',
    label: 'Years Experience',
    description: 'In digital transformation',
  },
];

export default function Stats() {
  return (
    <section className="section relative py-16 lg:py-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

      <div className="section-container relative">
        <div className="reveal-section">
          {/* Section header */}
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-heading text-heading-2 text-white mb-3">
              Trusted by businesses worldwide
            </h2>
            <p className="text-body text-white/50">
              Numbers that speak for themselves
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-6 lg:p-8 text-center group hover:bg-white/[0.04] transition-colors"
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors">
                  <stat.icon className="w-5 h-5 text-blue-400" />
                </div>

                {/* Value */}
                <div className="stat-number mb-1">{stat.value}</div>

                {/* Label */}
                <div className="text-white font-medium text-sm mb-1">
                  {stat.label}
                </div>

                {/* Description */}
                <div className="text-white/40 text-xs">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>

          {/* Client logos */}
          <div className="mt-16 pt-8 border-t border-white/5">
            <p className="text-center text-white/30 text-sm mb-8">
              Trusted by innovative companies
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-40">
              {['TechCorp', 'InnovateLab', 'DataFlow', 'CloudNine', 'NextGen'].map((company) => (
                <div
                  key={company}
                  className="text-white/60 font-heading font-semibold text-lg lg:text-xl"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
