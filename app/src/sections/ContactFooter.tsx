import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, MapPin, Clock, Instagram, Linkedin, Dribbble, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactFooterProps {
  className?: string;
}

const footerLinks = {
  services: [
    { label: 'Website Design', href: '#services' },
    { label: 'SEO & Content', href: '#services' },
    { label: 'AI Automation', href: '#services' },
    { label: 'Mobile Apps', href: '#services' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Work', href: '/projects' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
  ],
};

export default function ContactFooter({ className = '' }: ContactFooterProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Flowing section - elements reveal on scroll
      gsap.fromTo(
        portraitRef.current,
        { x: '-12vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { x: '12vw', scale: 0.98, opacity: 0 },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Footer columns stagger
      if (footerRef.current) {
        const columns = footerRef.current.querySelectorAll('.footer-column');
        gsap.fromTo(
          columns,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '',
        message: '',
      });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLinkClick = (href: string) => {
    if (href === '#') return;

    if (href.startsWith('/')) {
      // If we're already on that page, just scroll to top
      const path = window.location.pathname;
      if (path === href) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Since we don't have navigate here, we use window.location
        window.location.href = href;
      }
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative bg-space-800 min-h-screen ${className}`}
    >
      {/* Top arc fade from previous section */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-space-900 to-transparent pointer-events-none" />

      {/* Contact section */}
      <div className="relative pt-24 pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold text-text-primary mb-4">
              Let's build something{' '}
              <span className="text-electric">great.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Have a project in mind? We'd love to hear about it. Send us a message
              and we'll get back to you within 24 hours.
            </p>
          </div>

          {/* Contact content */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Portrait and contact info */}
            <div ref={portraitRef} className="space-y-8">
              <img
                src="/contact_portrait.jpg"
                alt="Contact Us"
                className="circular-image w-[200px] h-[200px] lg:w-[280px] lg:h-[280px] object-cover mx-auto lg:mx-0"
              />

              {/* Contact details */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-electric/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-electric" />
                  </div>
                  <div>
                    <div className="text-text-secondary text-sm">Email us</div>
                    <a
                      href="mailto:weborbitsolutions0@gmail.com"
                      className="text-text-primary font-medium hover:text-electric transition-colors"
                    >
                      weborbitsolutions0@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-electric/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-electric" />
                  </div>
                  <div>
                    <div className="text-text-secondary text-sm">Location</div>
                    <div className="text-text-primary font-medium">
                      Remote-first • Worldwide
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-electric/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-electric" />
                  </div>
                  <div>
                    <div className="text-text-secondary text-sm">Response time</div>
                    <div className="text-text-primary font-medium">
                      Within 24 hours
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact form */}
            <div ref={formRef}>
              <div className="glass-card-strong p-6 lg:p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-electric/20 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-electric" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">
                      Message sent!
                    </h3>
                    <p className="text-text-secondary">
                      We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="input-field w-full"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="input-field w-full"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="input-field w-full"
                          placeholder="Your company"
                        />
                      </div>
                      <div>
                        <label className="block text-text-secondary text-sm mb-2">
                          Budget
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="input-field w-full"
                        >
                          <option value="">Select budget</option>
                          <option value="2k-5k">$2,500 - $5,000</option>
                          <option value="5k-10k">$5,000 - $10,000</option>
                          <option value="10k+">$10,000+</option>
                          <option value="custom">Custom project</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-text-secondary text-sm mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="input-field w-full resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer ref={footerRef} className="border-t border-white/5 py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            {/* Logo and description */}
            <div className="col-span-2 footer-column">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-electric flex items-center justify-center">
                  <Send className="w-4 h-4 text-white" />
                </div>
                <span className="font-heading font-bold text-lg text-text-primary">
                  WebOrbit
                </span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
                Smart websites. Powerful growth. We help businesses turn visitors
                into customers through design, technology, and strategy.
              </p>
            </div>

            {/* Services */}
            <div className="footer-column">
              <h4 className="font-medium text-text-primary mb-4">Services</h4>
              <ul className="space-y-2">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-text-secondary text-sm hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="footer-column">
              <h4 className="font-medium text-text-primary mb-4">Company</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-text-secondary text-sm hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Social */}
            <div className="footer-column">
              <h4 className="font-medium text-text-primary mb-4">Legal</h4>
              <ul className="space-y-2 mb-6">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-text-secondary text-sm hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Social icons */}
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-electric/20 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4 text-text-secondary" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-electric/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4 text-text-secondary" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-electric/20 transition-colors"
                  aria-label="Dribbble"
                >
                  <Dribbble className="w-4 h-4 text-text-secondary" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
            <p className="text-text-secondary text-sm">
              © {new Date().getFullYear()} WebOrbit Solutions. All rights reserved.
            </p>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1 text-text-secondary text-sm hover:text-text-primary transition-colors"
            >
              Back to top
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
