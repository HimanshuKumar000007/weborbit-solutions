"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, Cookie, Monitor, BarChart3, Settings, ShieldCheck, Mail, Phone } from "lucide-react";
import Footer from "../Footer";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-[#05060a] text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-[-10vw] w-[50vw] h-[50vw] bg-blue-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-[-10vw] w-[50vw] h-[50vw] bg-blue-600/3 rounded-full blur-[150px]" />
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
              Cookie <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-white/50">Last Updated: March 2026</p>
          </header>

          <div className="prose prose-invert prose-lg max-w-none text-white/70 space-y-12">
            <section>
              <p className="text-lg leading-relaxed mb-6">
                This Cookie Policy explains how WebOrbit Solutions uses cookies and similar technologies when you visit our website.
              </p>
              <p className="text-lg leading-relaxed">
                By continuing to use our website, you agree to the use of cookies as described in this policy.
              </p>
            </section>

            <section className="p-8 rounded-3xl glass border border-white/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Cookie className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">1. What Are Cookies?</h2>
              </div>
              <p className="mb-6">
                Cookies are small text files that are stored on your device when you visit a website. They help websites remember information about your visit, such as your preferences and browsing behavior.
              </p>
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                <p className="text-blue-400 font-medium m-0">Cookies improve user experience by making websites faster and easier to use.</p>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">2. How We Use Cookies</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl glass border border-white/5">
                  <Monitor className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Website Functionality</h3>
                  <p className="text-sm">Cookies help our website operate properly and allow users to navigate different pages smoothly.</p>
                </div>
                <div className="p-6 rounded-2xl glass border border-white/5">
                  <BarChart3 className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Performance</h3>
                  <p className="text-sm">Cookies help us understand how visitors interact with our website to improve our services.</p>
                </div>
                <div className="p-6 rounded-2xl glass border border-white/5">
                  <ShieldCheck className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Preferences</h3>
                  <p className="text-sm">Cookies may remember your settings, such as language, to enhance your experience.</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">3. Third-Party Cookies</h2>
              </div>
              <p className="mb-6">
                Our website may use third-party services such as analytics tools that place cookies on your device. These services help us analyze traffic and improve website functionality.
              </p>
              <div className="space-y-4">
                {['Google Analytics', 'Marketing tools', 'Performance monitoring services'].map(service => (
                  <div key={service} className="flex items-center gap-3 text-white/60">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm italic">
                These third parties may collect information according to their own privacy policies.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">4. Managing Cookies</h2>
              </div>
              <p className="mb-6">
                You can control or disable cookies through your browser settings. Most browsers allow you to:
              </p>
              <ul className="grid sm:grid-cols-3 gap-4 mb-8">
                {['View stored cookies', 'Delete cookies', 'Block cookies'].map(action => (
                  <li key={action} className="p-4 rounded-xl bg-white/5 border border-white/5 text-center text-sm">
                    {action}
                  </li>
                ))}
              </ul>
              <p className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 text-sm text-center">
                Please note that disabling cookies may affect some features of the website.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">5. Changes to This Policy</h2>
              </div>
              <p>
                WebOrbit Solutions may update this Cookie Policy from time to time. Any changes will be posted on this page with the updated date. We encourage users to review this policy periodically.
              </p>
            </section>

            <section className="pt-12 border-t border-white/5">
              <h2 className="text-2xl font-bold text-white mb-8 font-heading">6. Contact Us</h2>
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
