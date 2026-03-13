import { Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="section relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]" />

      <div className="section-container relative">
        <div className="max-w-3xl mx-auto text-center reveal-section">
          {/* Badge */}
          <span className="badge mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Limited spots available
          </span>

          {/* Headline */}
          <h2 className="font-heading text-heading-1 lg:text-display-sm text-white mb-6">
            Ready to grow your{' '}
            <span className="gradient-text">business online?</span>
          </h2>

          {/* Description */}
          <p className="text-body-lg text-white/50 mb-10 max-w-xl mx-auto">
            Let's discuss your project and see how we can help you achieve your goals.
            Free consultation, no strings attached.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="https://wa.me/917905574753"
              target="_blank"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold transition-all duration-300 shadow-lg hover:scale-105"
            >
              Get Free Strategy Call →
            </a>
            <a
              href="mailto:weborbitsolutions0@gmail.com"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/10 text-white hover:bg-white/5"
            >
              <Mail className="w-4 h-4" />
              weborbitsolutions0@gmail.com
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-white/40 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Free consultation
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              No commitment required
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Response within 24h
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
