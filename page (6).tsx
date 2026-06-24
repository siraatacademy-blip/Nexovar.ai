"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const posts = [
  {
    category: "AI Data Collection",
    title: "Why Data Diversity Is the Hidden Superpower of Modern AI",
    excerpt: "Most AI failures aren't model failures — they're data failures. We explore how diverse, representative training data is the single biggest lever for building AI that works in the real world.",
    author: "Arjun Mehta",
    date: "Jun 18, 2025",
    readTime: "8 min read",
    featured: true,
    color: "from-purple-600 to-violet-700",
  },
  {
    category: "AI Agents",
    title: "The Agent Era: How AI Is Replacing Entire Workflows, Not Just Tasks",
    excerpt: "We're moving from AI that answers questions to AI that completes missions. Here's what the shift to autonomous agents means for your business.",
    author: "Sofia Ramirez",
    date: "Jun 10, 2025",
    readTime: "6 min read",
    featured: false,
    color: "from-blue-600 to-cyan-700",
  },
  {
    category: "Automation",
    title: "10 Business Processes You Should Have Automated Yesterday",
    excerpt: "From invoice processing to lead qualification, the ROI on AI automation is staggering. We break down the highest-impact starting points for enterprise teams.",
    author: "James Okonkwo",
    date: "May 30, 2025",
    readTime: "7 min read",
    featured: false,
    color: "from-violet-600 to-purple-700",
  },
  {
    category: "Future of AI",
    title: "Multimodal AI: The Next Frontier in Machine Perception",
    excerpt: "When AI can see, hear, read, and reason simultaneously, everything changes. We explore the data challenges — and opportunities — in building multimodal systems.",
    author: "Li Wei",
    date: "May 22, 2025",
    readTime: "9 min read",
    featured: false,
    color: "from-cyan-600 to-blue-700",
  },
  {
    category: "Data Annotation",
    title: "RLHF Demystified: What Human Feedback Actually Teaches Your LLM",
    excerpt: "Reinforcement learning from human feedback has become the secret sauce behind the world's best language models. Here's what the annotation process really involves.",
    author: "Fatima Al-Hassan",
    date: "May 14, 2025",
    readTime: "10 min read",
    featured: false,
    color: "from-rose-600 to-pink-700",
  },
  {
    category: "AI Data Collection",
    title: "Collecting Rare Language Data: Lessons From 50+ Languages",
    excerpt: "Low-resource languages are underrepresented in AI training data — and that creates models that fail billions of users. Here's what we've learned from collecting data across 50+ languages.",
    author: "Arjun Mehta",
    date: "May 5, 2025",
    readTime: "7 min read",
    featured: false,
    color: "from-green-600 to-emerald-700",
  },
];

const categories = ["All", "AI Data Collection", "Data Annotation", "AI Agents", "Automation", "Future of AI"];

export default function BlogPage() {
  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 hero-gradient grid-pattern text-center">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-4">
            Nexovar Blog
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-5xl sm:text-6xl font-bold mb-6">
            Insights on <span className="gradient-text">AI & Data</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/50 text-xl">
            Research, guides, and perspectives from the Nexovar team.
          </motion.p>
        </div>
      </section>

      {/* Categories */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-4">
            {categories.map((cat) => (
              <button
                key={cat}
                className="shrink-0 px-4 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured */}
        {featured && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10 mb-10 group hover:-translate-y-1 transition-transform relative overflow-hidden"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${featured.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs px-3 py-1 rounded-full bg-purple-500/15 text-purple-400 font-medium">{featured.category}</span>
                <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-400 font-medium">Featured</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 max-w-3xl">{featured.title}</h2>
              <p className="text-white/40 text-lg leading-relaxed max-w-3xl mb-6">{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-white/30 text-sm">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {featured.author}</span>
                  <span>{featured.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {featured.readTime}</span>
                </div>
                <button className="flex items-center gap-1 text-purple-400 text-sm font-medium group-hover:gap-2 transition-all">
                  Read more <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <motion.div
              key={post.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="glass-card p-6 group hover:-translate-y-1 transition-transform relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${post.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
              <div className="relative">
                <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/50 font-medium">{post.category}</span>
                <h3 className="text-white font-semibold text-lg mt-3 mb-3 leading-snug">{post.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="text-white/30 text-xs">
                    {post.author} · {post.readTime}
                  </div>
                  <button className="flex items-center gap-1 text-purple-400 text-xs group-hover:gap-2 transition-all">
                    Read <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
