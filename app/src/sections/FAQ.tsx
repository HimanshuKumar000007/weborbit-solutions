import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How long does it take to build a website?',
    answer: 'Typical websites take 3-6 weeks from discovery to launch. The timeline depends on the complexity of the project, number of pages, and features required. We\'ll provide a detailed timeline during our initial consultation.',
  },
  {
    question: 'Do you provide SEO services?',
    answer: 'Yes, SEO is included in all our packages. Our Business and Enterprise plans include advanced SEO optimization including keyword research, on-page optimization, content strategy, and ongoing monitoring.',
  },
  {
    question: 'Do you build mobile apps?',
    answer: 'Absolutely! We develop both native iOS/Android apps and cross-platform solutions using React Native and Flutter. Our mobile apps are designed for performance and exceptional user experience.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We specialize in modern technologies including Next.js, React, TypeScript, Node.js, and various CMS platforms. For mobile, we use React Native and Flutter. We choose the best stack based on your specific requirements.',
  },
  {
    question: 'Do you offer ongoing support?',
    answer: 'Yes, all our packages include post-launch support. Starter includes 30 days, Business includes 90 days, and Enterprise includes ongoing priority support with a dedicated account manager.',
  },
  {
    question: 'Can you help with content creation?',
    answer: 'Yes, our Business and Enterprise packages include professional copywriting and content strategy. We create SEO-optimized content that resonates with your target audience and drives conversions.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      <div className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column - Header */}
          <div className="reveal-section">
            <span className="badge mb-4">FAQ</span>
            <h2 className="font-heading text-heading-1 lg:text-display-sm text-white mb-4">
              Frequently asked{' '}
              <span className="gradient-text">questions</span>
            </h2>
            <p className="text-body-lg text-white/50 mb-8">
              Got questions? We've got answers. If you don't find what you're looking for, feel free to reach out.
            </p>
            
            {/* Contact CTA */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <div className="text-white font-medium mb-1">Still have questions?</div>
                  <div className="text-white/50 text-sm mb-3">We're here to help</div>
                  <button
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-blue-400 text-sm hover:text-blue-300 transition-colors"
                  >
                    Contact us →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Accordion */}
          <div className="space-y-3 reveal-section">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="faq-item"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-white font-medium pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/40 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <p className="px-5 pb-5 text-white/60 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
