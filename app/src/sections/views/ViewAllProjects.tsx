"use client";

import { TrendingUp, Users, Clock } from "lucide-react";
import Footer from "../Footer";

const projects = [
  {
    image: "/case_clinic_image.jpg",
    category: "Healthcare",
    title: "Clinic Booking Platform",
    description:
      "Redesigned scheduling flow and local SEO strategy for a healthcare clinic.",
    metrics: [
      { icon: TrendingUp, value: "3×", label: "Bookings" },
      { icon: Users, value: "40%", label: "Less Bounce" },
      { icon: Clock, value: "2.1s", label: "Load Time" },
    ],
    tags: ["Web Design", "SEO", "Booking System"],
  },
  {
    image: "/iiser_platform.png",
    category: "Education Technology",
    title: "IISER Smart Prep",
    description:
      "AI-powered exam preparation platform designed for IISER aspirants with mock tests and analytics.",
    metrics: [
      { icon: TrendingUp, value: "5K+", label: "Students" },
      { icon: Users, value: "3×", label: "Engagement" },
      { icon: Clock, value: "1.5s", label: "Load Time" },
    ],
    tags: ["EdTech", "AI", "Mock Tests"],
  },
  {
    image: "/silverprice_platform.png",
    category: "Finance",
    title: "SilverPrice Hub",
    description:
      "Real-time silver price tracking platform providing live market updates and analytics.",
    metrics: [
      { icon: TrendingUp, value: "10K+", label: "Visitors" },
      { icon: Users, value: "2×", label: "User Growth" },
      { icon: Clock, value: "1.2s", label: "Load Time" },
    ],
    tags: ["FinTech", "Market Data", "Dashboard"],
  },
];

export default function ViewAllProjects() {
  return (
    <div className="pt-24 min-h-screen bg-black text-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Page Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            Our Projects
          </h1>
          <p className="text-white/60 max-w-xl mx-auto text-body-lg">
            Explore the digital solutions we’ve built for businesses across
            different industries.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden glass border border-white/10 hover:border-blue-500 transition-all duration-300 group"
            >

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">

                <span className="text-xs text-blue-400 uppercase tracking-wider font-medium">
                  {project.category}
                </span>

                <h3 className="text-xl font-heading font-semibold mt-2 mb-2 text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-white/60 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex gap-6 mb-6">
                  {project.metrics.map((metric, index) => {
                    const Icon = metric.icon;
                    return (
                      <div key={index} className="flex flex-col">
                        <div className="flex items-center gap-1.5 text-white font-heading font-bold">
                          <Icon className="w-3.5 h-3.5 text-blue-400" />
                          <span>{metric.value}</span>
                        </div>
                        <div className="text-white/40 text-[10px] uppercase tracking-wider">{metric.label}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>

      <div className="mt-24">
        <Footer />
      </div>

    </div>
  );
}
