import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "WebOrbit completely transformed our online presence. The new website generates 3x more leads than before, and the AI automation saves us countless hours every week.",
    author: 'Ava Mitchell',
    role: 'Marketing Director',
    company: 'HealthFirst Clinic',
    image: '/client_ava.jpg',
    rating: 5,
  },
  {
    quote: "Working with WebOrbit was a game-changer. They understood our vision from day one and delivered a product that exceeded our expectations. Highly recommended!",
    author: 'Daniel Reyes',
    role: 'CEO & Founder',
    company: 'TechStart Inc.',
    image: '/client_daniel.jpg',
    rating: 5,
  },
  {
    quote: "The team's attention to detail is unmatched. They didn't just build us a website—they built us a conversion machine. Our ROI has been incredible.",
    author: 'Sarah Lin',
    role: 'COO',
    company: 'RetailMax',
    image: '/client_sarah.jpg',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />
      
      <div className="section-container relative">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-section">
          <span className="badge mb-4">Testimonials</span>
          <h2 className="font-heading text-heading-1 lg:text-display-sm text-white mb-4">
            What our{' '}
            <span className="gradient-text">clients say</span>
          </h2>
          <p className="text-body-lg text-white/50">
            Don't just take our word for it—hear from the businesses we've helped grow.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6 stagger-grid">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="stagger-item glass rounded-2xl p-8 relative group hover:bg-white/[0.04] transition-colors"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-blue-500/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/70 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-white/10"
                />
                <div>
                  <div className="text-white font-medium text-sm">
                    {testimonial.author}
                  </div>
                  <div className="text-white/40 text-xs">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
