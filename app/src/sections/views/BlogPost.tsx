"use client";

import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, User, Calendar } from "lucide-react";
import Footer from "../Footer";

const blogPosts = {
  "best-web-dev-india": {
    title: "Best Website Development Company in India",
    date: "March 13, 2026",
    author: "WebOrbit Editorial",
    readTime: "6 min read",
    content: (
      <>
        <p className="text-lg leading-relaxed mb-6">
          In today's digital world, having a professional website is no longer optional—it is essential. Businesses across India are rapidly moving online to reach more customers, build credibility, and increase revenue. Choosing the right website development company can make a huge difference in how successful your online presence becomes.
        </p>
        <p className="text-lg leading-relaxed mb-8">
          This guide will help you understand what makes a great web development company and why businesses are choosing modern digital agencies for their website projects.
        </p>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Why Every Business Needs a Professional Website</h2>
        <p className="mb-4">A well-designed website offers several important benefits:</p>
        <ul className="list-none space-y-4 mb-8">
          <li className="flex gap-3">
            <span className="text-blue-400 font-bold">1.</span>
            <div>
              <strong className="text-white block mb-1">Builds Trust and Credibility</strong>
              Customers often search online before making a purchase decision. A professional website helps establish trust and shows that your business is legitimate.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-400 font-bold">2.</span>
            <div>
              <strong className="text-white block mb-1">Expands Your Customer Reach</strong>
              A website allows businesses to reach customers beyond their local area and operate globally.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-400 font-bold">3.</span>
            <div>
              <strong className="text-white block mb-1">Generates More Leads and Sales</strong>
              A properly optimized website can attract visitors from search engines and convert them into customers.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-400 font-bold">4.</span>
            <div>
              <strong className="text-white block mb-1">Improves Brand Identity</strong>
              Your website reflects your brand. A modern design with fast performance helps your business stand out.
            </div>
          </li>
        </ul>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">What Makes the Best Website Development Company?</h2>
        <p className="mb-6 text-white/70 italic">When selecting a web development company in India, businesses should consider the following factors:</p>
        
        <div className="space-y-6 mb-8">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Technical Expertise</h3>
            <p className="mb-3">The company should be experienced with modern technologies like:</p>
            <div className="flex flex-wrap gap-2">
              {['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'AI integrations'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-blue-400">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">SEO Optimization</h3>
            <p>A great website is not only visually appealing but also optimized for search engines so that customers can find it easily.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Performance and Speed</h3>
            <p>Fast websites improve user experience and ranking on Google.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Mobile-Friendly Design</h3>
            <p>Most users access websites through smartphones, so responsive design is essential.</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Services Offered by Top Web Development Companies</h2>
        <p className="mb-4">Leading web development agencies in India usually provide:</p>
        <ul className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            'Website Design and Development',
            'E-commerce Website Development',
            'AI Automation Solutions',
            'SEO Optimization',
            'Mobile App Development',
            'Digital Marketing Services'
          ].map(service => (
            <li key={service} className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span className="text-sm">{service}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Why Businesses Choose WebOrbit Solutions</h2>
        <p className="mb-6">
          WebOrbit Solutions is a modern digital agency that helps businesses build powerful digital platforms and grow online. 
          We focus on creating fast, scalable, and conversion-focused websites that help businesses achieve real results.
        </p>

        <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 mb-8">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">Technologies We Use</h3>
          <p className="mb-4 text-white/70">At WebOrbit Solutions, we build websites using modern technologies such as:</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>• <strong>React and Next.js</strong> for high performance</li>
            <li>• <strong>Tailwind CSS</strong> for modern UI design</li>
            <li>• <strong>AI tools</strong> for automation and smart features</li>
            <li>• <strong>SEO frameworks</strong> for search engine visibility</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Conclusion</h2>
        <p className="mb-6 leading-relaxed text-white/70">
          Choosing the best website development company in India is crucial for building a strong online presence. A reliable agency will not only create a beautiful website but also ensure it performs well, ranks on search engines, and helps your business grow.
        </p>
        <div className="flex flex-col items-center text-center p-8 rounded-3xl glass border border-blue-500/20">
          <p className="text-lg font-medium mb-6">If you are looking for a professional team to build your next digital project, WebOrbit Solutions is here to help.</p>
          <Link to="/#contact" className="btn-primary">Get Free Consultation</Link>
        </div>
      </>
    )
  },
  // Placeholders for other articles
  "ai-transforming-business": {
    title: "How AI is Transforming Modern Businesses",
    date: "March 12, 2026",
    author: "WebOrbit AI Team",
    readTime: "5 min read",
    content: (
      <>
        <p className="text-lg leading-relaxed mb-6">
          Artificial Intelligence (AI) is rapidly changing the way businesses operate across the world. From automating repetitive tasks to improving decision-making with data insights, AI is becoming an essential tool for companies that want to stay competitive in the digital era.
        </p>
        <p className="text-lg leading-relaxed mb-8">
          Businesses that adopt AI technologies are able to work faster, reduce operational costs, and deliver better experiences to their customers.
        </p>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">What is Artificial Intelligence in Business?</h2>
        <p className="mb-6">
          Artificial Intelligence refers to systems that can analyze data, learn patterns, and make decisions with minimal human intervention. In business environments, AI is used to improve efficiency, automate workflows, and uncover insights that would otherwise take hours or days to identify.
        </p>
        <p className="mb-8">
          Modern AI tools are now accessible to companies of all sizes, from startups to large enterprises.
        </p>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Key Ways AI is Transforming Businesses</h2>
        <div className="space-y-8 mb-12">
          <section>
            <h3 className="text-xl font-semibold text-blue-400 mb-3">1. Automation of Repetitive Tasks</h3>
            <p className="mb-2">One of the biggest advantages of AI is automation. Tasks such as data entry, customer support responses, and document processing can now be handled automatically by AI systems.</p>
            <p className="text-white/50 italic">This allows employees to focus on more strategic and creative work.</p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-blue-400 mb-3">2. Improved Customer Support</h3>
            <p className="mb-2">AI-powered chatbots and virtual assistants are helping businesses provide customer support 24/7. These systems can answer common questions, guide customers through products, and even assist with booking services.</p>
            <p className="text-white/50 italic">This improves response time and enhances customer satisfaction.</p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-blue-400 mb-3">3. Data-Driven Decision Making</h3>
            <p className="mb-2">AI can analyze large volumes of data and identify trends that humans may miss. Businesses can use these insights to make better decisions about marketing strategies, product development, and operations.</p>
            <p className="text-white/50 italic">Companies that rely on AI-powered analytics often make faster and more accurate decisions.</p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-blue-400 mb-3">4. Personalized Customer Experiences</h3>
            <p className="mb-2">AI enables businesses to provide personalized recommendations based on user behavior. E-commerce platforms, streaming services, and marketing systems use AI algorithms to understand customer preferences and deliver tailored experiences.</p>
            <p className="text-white/50 italic">This personalization leads to higher engagement and increased sales.</p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-blue-400 mb-3">5. Smarter Marketing Strategies</h3>
            <p className="mb-2">Marketing teams are using AI to optimize advertising campaigns, predict customer behavior, and improve targeting.</p>
            <p className="text-white/50 italic">AI tools can analyze user data and recommend the most effective strategies to reach potential customers.</p>
          </section>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Industries Being Transformed by AI</h2>
        <p className="mb-6">AI is impacting nearly every industry, including:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
          {['Healthcare', 'Finance', 'E-commerce', 'Education', 'Marketing', 'Manufacturing'].map(industry => (
            <div key={industry} className="p-4 rounded-xl bg-white/5 border border-white/5 text-center font-medium hover:border-blue-500/30 transition-colors">
              {industry}
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">The Future of AI in Business</h2>
        <p className="mb-6 leading-relaxed">
          The role of AI in business will continue to expand in the coming years. Technologies such as machine learning, predictive analytics, and automation will become even more powerful.
        </p>
        <p className="mb-12 leading-relaxed text-blue-400 font-medium">
          Companies that embrace AI early will have a major advantage over competitors who rely solely on traditional methods.
        </p>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Conclusion</h2>
        <p className="mb-8 leading-relaxed text-white/70">
          Artificial Intelligence is no longer a futuristic concept—it is already transforming modern businesses. From automation to intelligent data analysis, AI is helping companies operate more efficiently and deliver better experiences to customers.
        </p>
        <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 text-center">
          <p className="text-lg font-medium mb-0">Organizations that invest in AI technology today will be better prepared for the digital future.</p>
        </div>
      </>
    )
  },
  "why-fast-websites-matter": {
    title: "Why Fast Websites Matter for SEO",
    date: "March 10, 2026",
    author: "SEO Dept",
    readTime: "4 min read",
    content: (
      <>
        <p className="text-lg leading-relaxed mb-6">
          In today’s digital world, website speed is one of the most important factors that determine online success. A fast-loading website not only improves user experience but also plays a crucial role in search engine rankings.
        </p>
        <p className="text-lg leading-relaxed mb-8">
          Search engines like Google prioritize websites that load quickly because they provide a better experience for users. Businesses that focus on website performance often see higher traffic, better engagement, and increased conversions.
        </p>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">What is Website Speed?</h2>
        <p className="mb-6">
          Website speed refers to how quickly a webpage loads when a user visits it. Ideally, a website should load within 2–3 seconds. If a website takes longer than that, visitors are more likely to leave before the page fully loads.
        </p>
        <p className="mb-8 text-blue-400 font-medium">
          This behavior increases the bounce rate, which can negatively affect search engine rankings.
        </p>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">How Website Speed Affects SEO</h2>
        <div className="space-y-6 mb-12">
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-xl font-semibold text-white mb-2">1. Google Ranking Factor</h3>
            <p>Google officially considers page speed as a ranking factor. Faster websites are more likely to appear higher in search results compared to slower websites.</p>
          </div>
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-xl font-semibold text-white mb-2">2. Better User Experience</h3>
            <p>Users expect websites to load instantly. When a website is slow, visitors become frustrated and often leave the site.</p>
          </div>
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-xl font-semibold text-white mb-2">3. Lower Bounce Rate</h3>
            <p>If your website loads slowly, users may leave immediately. Faster websites reduce bounce rates and improve overall engagement.</p>
          </div>
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-xl font-semibold text-white mb-2">4. Higher Conversion Rates</h3>
            <p>Studies show that even a one-second delay in page loading can reduce conversions significantly. Fast websites help businesses convert visitors into customers effectively.</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Key Factors That Affect Website Speed</h2>
        <p className="mb-4">Several factors influence website performance, including:</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
          {[
            'Large image files',
            'Poor hosting services',
            'Unoptimized code',
            'Too many plugins',
            'Lack of caching',
            'Slow server response times'
          ].map(factor => (
            <li key={factor} className="flex items-center gap-3 text-white/70">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
              {factor}
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Tips to Improve Website Speed</h2>
        <div className="space-y-8 mb-12">
          {[
            { title: 'Optimize Images', desc: 'Use compressed images and modern formats such as WebP to reduce file size.' },
            { title: 'Use Fast Hosting', desc: 'Reliable hosting with strong server performance ensures faster loading times.' },
            { title: 'Minimize Code', desc: 'Reducing unnecessary CSS, JavaScript, and HTML improves performance.' },
            { title: 'Enable Caching', desc: 'Caching stores website data so that pages load faster for returning visitors.' },
            { title: 'Use a Content Delivery Network (CDN)', desc: 'CDNs distribute website content across multiple servers worldwide, reducing load time.' }
          ].map((tip, idx) => (
            <div key={idx} className="border-l-2 border-blue-500/30 pl-6">
              <h3 className="text-lg font-bold text-white mb-1">{tip.title}</h3>
              <p className="text-white/60">{tip.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Modern Technologies for Fast Websites</h2>
        <p className="mb-6">Many modern websites use advanced technologies to achieve high performance, such as:</p>
        <div className="flex flex-wrap gap-3 mb-12">
          {['React & Next.js', 'Tailwind CSS', 'Static Site Generation', 'Server-side Rendering'].map(tech => (
            <span key={tech} className="px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium">
              {tech}
            </span>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Conclusion</h2>
        <p className="mb-8 leading-relaxed text-white/70">
          Website speed is a critical factor for both SEO and user experience. Faster websites rank higher on search engines, keep visitors engaged, and generate more conversions.
        </p>
        <div className="p-8 rounded-3xl bg-blue-500/5 border border-blue-500/20 text-center">
          <p className="text-lg mb-6 leading-relaxed">Businesses that invest in performance optimization gain a competitive advantage and create better digital experiences for their customers.</p>
          <p className="text-white/50 text-sm">If you want to improve your website’s speed and performance, working with a professional development team can help you achieve faster and more efficient results.</p>
        </div>
      </>
    )
  },
  "web-design-trends-2026": {
    title: "Top Web Design Trends in 2026",
    date: "March 8, 2026",
    author: "Design Team",
    readTime: "8 min read",
    content: (
      <>
        <p className="text-lg leading-relaxed mb-6">
          Web design continues to evolve rapidly as technology advances and user expectations grow. In 2026, modern websites focus on performance, simplicity, and immersive user experiences. Businesses that adopt the latest web design trends can create more engaging digital platforms and stay ahead of their competitors.
        </p>
        <p className="text-lg leading-relaxed mb-12">
          In this article, we explore the most important UI/UX design trends shaping modern websites in 2026.
        </p>

        <div className="space-y-12 mb-16">
          <section>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-blue-400">01</span>
              <h2 className="text-2xl font-bold text-white font-heading">AI-Powered Personalization</h2>
            </div>
            <p className="mb-6">Artificial Intelligence is becoming a key part of modern web design. Websites can now analyze user behavior and provide personalized experiences.</p>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <p className="text-sm text-white/50 mb-4 uppercase tracking-wider font-semibold">Examples include:</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>Personalized product recommendations</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>Dynamic content based on user interests</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>Smart chatbots and assistants</span>
                </li>
              </ul>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-blue-400">02</span>
              <h2 className="text-2xl font-bold text-white font-heading">Minimalist and Clean Interfaces</h2>
            </div>
            <p className="mb-6">Minimalist design continues to dominate modern websites. Clean layouts with simple typography and plenty of white space make websites easier to navigate and visually appealing.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Faster loading speed', 'Better readability', 'Improved user experience'].map(benefit => (
                <div key={benefit} className="glass p-4 rounded-xl text-center border border-white/5">
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-blue-400">03</span>
              <h2 className="text-2xl font-bold text-white font-heading">Dark Mode and Modern Color Schemes</h2>
            </div>
            <p className="mb-4">Dark mode has become extremely popular across websites and applications. Many modern websites now offer dark-themed interfaces with gradient highlights and glowing elements.</p>
            <p className="text-blue-400 font-medium mb-6 italic">This design style is especially popular among technology and SaaS websites.</p>
            <ul className="space-y-3 p-6 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                </div>
                <span>Reduces eye strain for users</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                </div>
                <span>Creates a modern and premium look</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                </div>
                <span>Improves visual focus on content</span>
              </li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-blue-400">04</span>
              <h2 className="text-2xl font-bold text-white font-heading">Micro-Interactions and Animations</h2>
            </div>
            <p className="mb-6">Small animations and interactive elements make websites feel more dynamic and engaging. These subtle effects improve user experience and guide visitors through the interface.</p>
            <div className="flex flex-wrap gap-4">
              {['Button hover effects', 'Animated icons', 'Scroll transitions', 'Loading animations'].map(effect => (
                <span key={effect} className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-sm text-white/70">
                  {effect}
                </span>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-blue-400">05</span>
              <h2 className="text-2xl font-bold text-white font-heading">Mobile-First Design</h2>
            </div>
            <p className="mb-6">More than half of all web traffic comes from mobile devices. Because of this, designers now prioritize mobile-first design, ensuring websites work perfectly on smartphones and tablets.</p>
            <div className="p-6 rounded-2xl border border-dashed border-white/20">
              <p className="text-sm leading-relaxed text-white/60 text-center">Websites that perform well on mobile devices also rank better on search engines.</p>
            </div>
          </section>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">High Performance and Fast Loading</h2>
        <p className="mb-6 lead">Speed is becoming a major factor in both user experience and SEO. Modern websites use optimized code, advanced frameworks, and efficient hosting to achieve faster load times.</p>
        <p className="mb-12">
          Technologies like <strong>React, Next.js, and Tailwind CSS</strong> help developers build high-performance websites that load quickly and provide smooth interactions.
        </p>

        <h2 className="text-2xl font-bold mb-6 text-white font-heading">Conclusion</h2>
        <p className="mb-8 leading-relaxed text-white/70">
          Web design trends in 2026 focus on performance, personalization, and user experience. Businesses that adopt modern design practices can create websites that are faster, more engaging, and more effective at converting visitors into customers.
        </p>
        <div className="p-10 rounded-[2.5rem] bg-gradient-to-br from-blue-600/20 via-blue-900/10 to-transparent border border-blue-500/20 text-center">
          <h3 className="text-2xl font-bold text-white mb-4 font-heading">Stay Ahead of the Curve</h3>
          <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">
            Companies that invest in modern web design will be better positioned to succeed in the increasingly competitive online world.
          </p>
          <Link to="/#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-all duration-300">
            Start Your Project
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </>
    )
  }
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    return (
      <div className="min-h-screen bg-[#05060a] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-blue-400 hover:text-blue-300">Return to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05060a] text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-[-10vw] w-[50vw] h-[50vw] bg-blue-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-[-10vw] w-[50vw] h-[50vw] bg-blue-600/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative pt-32 pb-24 px-6 z-10">
        <div className="max-w-3xl mx-auto">
          {/* Back button */}
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 mb-8 text-white/40 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-blue-400" />
              {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              {post.readTime}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-12 leading-tight">
            {post.title}
          </h1>

          {/* Image placeholder or featured area */}
          <div className="w-full h-[400px] rounded-3xl bg-white/5 border border-white/10 mb-16 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
               {/* Could add a relevant image here if available */}
               <span className="text-white/20 font-heading text-2xl">Featured Article</span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert prose-lg max-w-none text-white/70">
            {post.content}
          </div>

          {/* Share / Tags section could go here */}
        </div>
      </div>

      <div className="relative z-10 border-t border-white/5">
        <Footer />
      </div>
    </div>
  );
}
