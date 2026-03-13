"use client";

import { Link } from 'react-router-dom';
import Footer from "../Footer";

const posts = [
  {
    slug: "best-web-dev-india",
    title: "Best Website Development Company in India",
    description:
      "A comprehensive guide on what makes a great web development company and why businesses choose WebOrbit Solutions for their digital projects.",
    date: "March 2026",
  },
  {
    slug: "ai-transforming-business",
    title: "How AI is Transforming Modern Businesses",
    description:
      "Discover how artificial intelligence is helping companies automate processes and increase productivity.",
    date: "March 2026",
  },
  {
    slug: "why-fast-websites-matter",
    title: "Why Fast Websites Matter for SEO",
    description:
      "Page speed directly affects search rankings and user experience. Learn how performance impacts growth.",
    date: "March 2026",
  },
  {
    slug: "web-design-trends-2026",
    title: "Top Web Design Trends in 2026",
    description:
      "Explore the latest UI/UX trends shaping modern websites and digital experiences.",
    date: "March 2026",
  },
];

export default function Blog() {
  return (
    <div className="pt-24 min-h-screen bg-[#05060a] text-white">
      {/* Subtle Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20vh] right-[-10vw] w-[40vw] h-[40vw] bg-blue-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[20vh] left-[-10vw] w-[40vw] h-[40vw] bg-blue-600/3 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <span className="badge mb-4">Insights</span>
          <h1 className="font-heading text-display-sm lg:text-display-md text-white mb-6">
            WebOrbit <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-body-lg text-white/50 max-w-2xl">
            Thought leadership on AI, performance, and the future of digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24 stagger-grid">

          {posts.map((post, index) => (
            <div
              key={index}
              className="stagger-item glass p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-500 group flex flex-col h-full"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1 h-1 rounded-full bg-blue-400" />
                <p className="text-xs font-medium text-blue-400/80 uppercase tracking-widest">{post.date}</p>
              </div>

              <Link to={`/blog/${post.slug}`}>
                <h3 className="font-heading text-heading-3 text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {post.title}
                </h3>
              </Link>

              <p className="text-white/50 text-base leading-relaxed mb-8 flex-grow">
                {post.description}
              </p>

              <Link 
                to={`/blog/${post.slug}`}
                className="flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group/btn self-start"
              >
                Read Article
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>
          ))}

        </div>
      </div>

      <div className="relative z-10 border-t border-white/5">
        <Footer />
      </div>

    </div>
  );
}
