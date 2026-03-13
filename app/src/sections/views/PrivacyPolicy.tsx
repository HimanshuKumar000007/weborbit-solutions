"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Lock, Eye, RefreshCw, Mail, Phone } from "lucide-react";
import Footer from "../Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#05060a] text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[-10vw] w-[50vw] h-[50vw] bg-blue-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-[-10vw] w-[50vw] h-[50vw] bg-blue-600/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative pt-32 pb-24 px-6 z-10">
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <header className="mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6 uppercase tracking-wider">
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-white/50">Last Updated: March 2026</p>
          </header>

          <div className="prose prose-invert prose-lg max-w-none text-white/70 space-y-12">
            <section>
              <p className="text-lg leading-relaxed mb-6">
                Welcome to WebOrbit Solutions. Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you visit our website and use our services.
              </p>
              <p className="text-lg leading-relaxed">
                By using our website, you agree to the terms described in this policy.
              </p>
            </section>

            <section className="p-8 rounded-3xl glass border border-white/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">1. Information We Collect</h2>
              </div>
              <p className="mb-6">We may collect the following types of information:</p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3">Personal Information</h3>
                  <p className="mb-4">When you contact us or request services, we may collect information such as:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0">
                    {['Name', 'Email address', 'Phone number', 'Business details', 'Voluntary data'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3">Automatically Collected Information</h3>
                  <p className="mb-4">When you visit our website, certain information may be collected automatically, including:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0">
                    {['IP address', 'Browser type', 'Device information', 'Pages visited', 'Time spent'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm italic">This data helps us improve website performance and user experience.</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">2. How We Use Your Information</h2>
              </div>
              <p className="mb-6">The information we collect may be used for the following purposes:</p>
              <ul className="space-y-3 mb-8">
                {[
                  'To respond to inquiries and provide support',
                  'To deliver our services',
                  'To improve our website and services',
                  'To analyze website usage and performance',
                  'To communicate updates or relevant information'
                ].map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                      <div className="w-1 h-1 rounded-full bg-blue-400" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-center">
                <p className="text-blue-400 font-semibold m-0">We do not sell or rent your personal information to third parties.</p>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">3. Cookies and Tracking Technologies</h2>
              </div>
              <p className="mb-6">
                Our website may use cookies and similar technologies to enhance user experience and analyze website traffic. Cookies help us understand how visitors interact with our website and allow us to improve functionality.
              </p>
              <p className="p-4 rounded-xl bg-white/5 border border-white/10 text-sm">
                You can choose to disable cookies through your browser settings.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">4. Data Security</h2>
              </div>
              <p>
                We take reasonable measures to protect your personal information from unauthorized access, misuse, or disclosure. However, no method of data transmission over the internet can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">5. Third-Party Services</h2>
              </div>
              <p>
                Our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these external websites. Users should review the privacy policies of those third-party services.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">6. Changes to This Privacy Policy</h2>
              </div>
              <p>
                We may update this Privacy Policy from time to time. When changes are made, the updated version will be posted on this page with the revised date. We encourage users to review this policy periodically.
              </p>
            </section>

            <section className="pt-12 border-t border-white/5">
              <h2 className="text-2xl font-bold text-white mb-8 font-heading">7. Contact Us</h2>
              <p className="mb-8">If you have any questions regarding this Privacy Policy, please contact us:</p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl glass border border-white/5 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                    <Mail className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-white/50 text-xs mb-1 uppercase tracking-widest font-bold">Email</div>
                  <a href="mailto:weborbitsolutions0@gmail.com" className="text-white font-medium hover:text-blue-400 transition-colors underline decoration-blue-500/50 underline-offset-4">
                    weborbitsolutions0@gmail.com
                  </a>
                </div>
                
                <div className="p-6 rounded-2xl glass border border-white/5 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-white/50 text-xs mb-1 uppercase tracking-widest font-bold">Phone</div>
                  <a href="tel:+917905574753" className="text-white font-medium hover:text-blue-400 transition-colors underline decoration-blue-500/50 underline-offset-4">
                    +91 7905574753
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/5">
        <Footer />
      </div>
    </div>
  );
}
