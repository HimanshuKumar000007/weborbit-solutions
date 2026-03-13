"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  Mail,
  Target,
  Users,
  Sparkles,
  Rocket,
  Code,
  Bot,
  TrendingUp,
} from "lucide-react";
import Footer from "../sections/Footer";

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".fade-up",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-20">

      {/* HERO */}
      <section className="py-24">
        <div className="section-container max-w-4xl">
          <div className="fade-up inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-6 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Our Story
          </div>

          <h1 className="fade-up text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Building the Future of{" "}
            <span className="text-blue-500">Digital Businesses</span>
          </h1>

          <p className="fade-up text-lg lg:text-xl text-white/60 leading-relaxed">
            WebOrbit Solutions is a modern digital agency focused on building
            high-performance websites, AI-powered automation systems, and
            scalable digital platforms that help businesses grow faster.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-20 bg-white/[0.02]">
        <div className="section-container max-w-4xl">
          <h2 className="fade-up text-3xl font-bold text-white mb-6">
            Who We Are
          </h2>

          <p className="fade-up text-white/60 mb-6 leading-relaxed">
            WebOrbit Solutions was founded with a simple vision — help
            businesses succeed in the digital world through powerful technology
            and exceptional design.
          </p>

          <p className="fade-up text-white/60 leading-relaxed">
            We specialize in modern web development, automation tools, and
            digital growth strategies that allow companies to scale faster and
            operate more efficiently.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

            <div className="fade-up">
              <h3 className="text-4xl font-bold text-blue-500 mb-2">200+</h3>
              <p className="text-white/60 text-sm">Projects Delivered</p>
            </div>

            <div className="fade-up">
              <h3 className="text-4xl font-bold text-blue-500 mb-2">98%</h3>
              <p className="text-white/60 text-sm">Client Satisfaction</p>
            </div>

            <div className="fade-up">
              <h3 className="text-4xl font-bold text-blue-500 mb-2">50+</h3>
              <p className="text-white/60 text-sm">Businesses Served</p>
            </div>

            <div className="fade-up">
              <h3 className="text-4xl font-bold text-blue-500 mb-2">15+</h3>
              <p className="text-white/60 text-sm">Countries Reached</p>
            </div>

          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="py-20 bg-white/[0.02]">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-8">

            {/* Mission */}
            <div className="fade-up p-8 rounded-2xl bg-[#0a0c12] border border-white/5">
              <Target className="text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-4">
                Our Mission
              </h3>
              <p className="text-white/50">
                Empower businesses with modern digital solutions that improve
                efficiency, drive growth, and create powerful online presence.
              </p>
            </div>

            {/* Vision */}
            <div className="fade-up p-8 rounded-2xl bg-[#0a0c12] border border-white/5">
              <Rocket className="text-purple-500 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-4">
                Our Vision
              </h3>
              <p className="text-white/50">
                Become a global leader in digital transformation by delivering
                innovative technology and exceptional client experiences.
              </p>
            </div>

            {/* Values */}
            <div className="fade-up p-8 rounded-2xl bg-[#0a0c12] border border-white/5">
              <Users className="text-emerald-500 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-4">
                Our Values
              </h3>
              <p className="text-white/50">
                Innovation, transparency, and long-term partnerships drive
                everything we do. Our success is measured by our clients'
                success.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-20">
        <div className="section-container text-center">
          <h2 className="fade-up text-3xl lg:text-4xl font-bold text-white mb-6">
            What We Do
          </h2>

          <p className="fade-up text-white/60 mb-12">
            We build digital products that help businesses grow faster.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left">

            <div className="fade-up p-6 rounded-xl border border-white/5">
              <Code className="text-blue-500 mb-3" />
              <h3 className="text-white font-semibold mb-2">
                Web Development
              </h3>
              <p className="text-white/50 text-sm">
                High-performance websites built using modern technologies.
              </p>
            </div>

            <div className="fade-up p-6 rounded-xl border border-white/5">
              <Bot className="text-purple-500 mb-3" />
              <h3 className="text-white font-semibold mb-2">
                AI Automation
              </h3>
              <p className="text-white/50 text-sm">
                Smart automation systems that save time and boost efficiency.
              </p>
            </div>

            <div className="fade-up p-6 rounded-xl border border-white/5">
              <TrendingUp className="text-green-500 mb-3" />
              <h3 className="text-white font-semibold mb-2">
                Digital Growth
              </h3>
              <p className="text-white/50 text-sm">
                SEO and digital strategies that scale businesses online.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-24">
        <div className="section-container text-center max-w-3xl">
          <h2 className="fade-up text-3xl lg:text-5xl font-bold text-white mb-6">
            Start Your Digital Transformation
          </h2>

          <p className="fade-up text-white/60 mb-10">
            Let's build a powerful digital presence for your business.
          </p>

          <a
            href="mailto:weborbitsolutions0@gmail.com"
            className="fade-up inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
          >
            <Mail className="w-5 h-5" />
            weborbitsolutions0@gmail.com
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;