import { Link } from 'react-router-dom';
import { ArrowUpRight, TrendingUp, Users, Clock } from 'lucide-react';

const projects = [
  {
    image: '/case_clinic_image.jpg',
    category: 'Healthcare',
    title: 'Clinic Booking Platform',
    description: 'Redesigned scheduling flow and local SEO strategy for a healthcare clinic.',
    metrics: [
      { icon: TrendingUp, value: '3×', label: 'Bookings' },
      { icon: Users, value: '40%', label: 'Less Bounce' },
      { icon: Clock, value: '2.1s', label: 'Load Time' },
    ],
    tags: ['Web Design', 'SEO', 'Booking System'],
  },
  {
    image: '/iiser_platform.png',
    category: 'Education Technology',
    title: 'IISER Smart Prep',
    description: 'AI-powered exam preparation platform designed for IISER aspirants with mock tests and analytics.',
    metrics: [
      { icon: TrendingUp, value: '5K+', label: 'Students' },
      { icon: Users, value: '3×', label: 'Engagement' },
      { icon: Clock, value: '1.5s', label: 'Load Time' },
    ],
    tags: ['EdTech', 'AI', 'Mock Tests'],
  },
  {
    image: '/silverprice_platform.png',
    category: 'Finance',
    title: 'SilverPrice Hub',
    description: 'Real-time silver price tracking platform providing live market updates and analytics.',
    metrics: [
      { icon: TrendingUp, value: '10K+', label: 'Visitors' },
      { icon: Users, value: '2×', label: 'User Growth' },
      { icon: Clock, value: '1.2s', label: 'Load Time' },
    ],
    tags: ['FinTech', 'Market Data', 'Dashboard'],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/3 to-transparent" />

      <div className="section-container relative">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 reveal-section">
          <div className="max-w-xl">
            <span className="badge mb-4">Our Work</span>
            <h2 className="font-heading text-heading-1 lg:text-display-sm text-white mb-4">
              Featured{' '}
              <span className="gradient-text">projects</span>
            </h2>
            <p className="text-body-lg text-white/50">
              See how we've helped businesses transform their digital presence and achieve measurable results.
            </p>
          </div>
          <Link to="/projects" className="btn-secondary self-start">
            View All Projects
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Projects grid */}
        <div className="space-y-8 stagger-grid">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`stagger-item glass rounded-3xl overflow-hidden group ${index === 0 ? 'lg:col-span-2' : ''
                }`}
            >
              <div className={`grid ${index === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-5'} gap-0`}>
                {/* Image */}
                <div className={`relative overflow-hidden ${index === 0 ? 'lg:col-span-1' : 'lg:col-span-2'}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#05060a]/80 hidden lg:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] to-transparent lg:hidden" />
                </div>

                {/* Content */}
                <div className={`p-8 lg:p-10 ${index === 0 ? 'lg:col-span-1' : 'lg:col-span-3'}`}>
                  {/* Category */}
                  <span className="text-blue-400 text-sm font-medium mb-3 block">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="font-heading text-heading-3 text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 mb-6">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="flex gap-6 mb-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="flex items-center gap-1.5 text-white font-heading font-bold text-lg">
                          <metric.icon className="w-4 h-4 text-blue-400" />
                          {metric.value}
                        </div>
                        <div className="text-white/40 text-xs">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs text-white/60 bg-white/5 rounded-full border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <button className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                    View Case Study
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
