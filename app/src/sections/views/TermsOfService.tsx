"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, Gavel, ShieldCheck, Scale, AlertCircle, FileText, Mail, Phone, Lock, RefreshCw } from "lucide-react";
import Footer from "../Footer";

export default function TermsOfService() {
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
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="text-white/50">Last Updated: March 2026</p>
          </header>

          <div className="prose prose-invert prose-lg max-w-none text-white/70 space-y-12">
            <section>
              <p className="text-lg leading-relaxed mb-6">
                Welcome to WebOrbit Solutions. These Terms of Service govern your use of our website and services. By accessing or using our website, you agree to comply with these terms.
              </p>
              <p className="text-lg leading-relaxed">
                If you do not agree with these terms, please do not use our website or services.
              </p>
            </section>

            <section className="p-8 rounded-3xl glass border border-white/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">1. Use of Our Website</h2>
              </div>
              <p className="mb-6">By using this website, you agree to:</p>
              <ul className="space-y-4 list-none p-0">
                {[
                  { Icon: ShieldCheck, text: "Use the website only for lawful purposes" },
                  { Icon: AlertCircle, text: "Not attempt to disrupt or damage the website" },
                  { Icon: Scale, text: "Not misuse any information provided on the website" },
                  { Icon: Lock, text: "Not attempt unauthorized access to our systems" }
                ].map(({ Icon, text }, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-white/60">
                    <Icon className="w-5 h-5 text-blue-400 shrink-0" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm italic border-t border-white/5 pt-4">
                We reserve the right to restrict access to users who violate these terms.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Gavel className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">2. Services</h2>
              </div>
              <p className="mb-6">WebOrbit Solutions provides services such as:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Website development",
                  "AI automation solutions",
                  "SEO services",
                  "Digital marketing",
                  "Software development"
                ].map(service => (
                  <div key={service} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-sm font-medium">{service}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/50 text-sm">
                All services are provided based on agreed project terms, timelines, and pricing discussed with clients.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Scale className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">3. Intellectual Property</h2>
              </div>
              <p className="mb-6">All content on this website, including text, images, graphics, logos, and design elements, is the property of WebOrbit Solutions unless otherwise stated.</p>
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 text-center">
                <p className="text-blue-400 font-semibold m-0">Unauthorized reproduction or distribution of this content is prohibited.</p>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">4. Payments and Pricing</h2>
              </div>
              <p className="mb-6">For paid services:</p>
              <ul className="space-y-3 mb-8 list-disc pl-6">
                <li>Project pricing will be discussed before work begins</li>
                <li>Payments may be required in advance or based on milestones</li>
                <li>Failure to complete payment may result in suspension of services</li>
              </ul>
              <p className="p-4 rounded-xl bg-white/5 border border-white/10 text-sm">
                Payment terms may vary depending on the project agreement.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">5. Limitation of Liability</h2>
              </div>
              <p className="mb-6">WebOrbit Solutions is not responsible for:</p>
              <ul className="space-y-2 mb-8 text-white/60">
                <li>• Any direct or indirect damages resulting from website use</li>
                <li>• Business losses caused by external factors</li>
                <li>• Third-party services or tools integrated into the website</li>
              </ul>
              <p className="font-semibold text-white">Users agree to use the website at their own risk.</p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">6. Third-Party Links</h2>
              </div>
              <p>
                Our website may include links to third-party websites or services. We are not responsible for the content or practices of those websites. Users should review the terms and policies of those third-party services.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white m-0">7. Modifications to These Terms</h2>
              </div>
              <p>
                WebOrbit Solutions may update these Terms of Service at any time. Any changes will be posted on this page with an updated date. Continued use of the website after updates means you accept the revised terms.
              </p>
            </section>

            <section className="pt-12 border-t border-white/5">
              <h2 className="text-2xl font-bold text-white mb-8 font-heading">8. Contact Information</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl glass border border-white/5 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                    <Mail className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-white/50 text-xs mb-1 uppercase tracking-widest font-bold">Email</div>
                  <a href="mailto:weborbitsolutions0@gmail.com" className="text-white font-medium hover:text-blue-400 transition-colors">
                    weborbitsolutions0@gmail.com
                  </a>
                </div>
                
                <div className="p-6 rounded-2xl glass border border-white/5 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-white/50 text-xs mb-1 uppercase tracking-widest font-bold">Phone</div>
                  <a href="tel:+917905574753" className="text-white font-medium hover:text-blue-400 transition-colors">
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
