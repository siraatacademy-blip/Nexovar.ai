"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Database, Cpu, Bot, Zap, Globe, Shield, Clock, Users, Star,
  ChevronDown, ArrowRight, Check, Play, Mic, Video, Image, FileText,
  Building2, ShoppingCart, TrendingUp, GraduationCap, Car, Code2
} from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const services = [
  {
    icon: Database,
    color: "from-purple-500 to-violet-600",
    glow: "group-hover:shadow-purple-500/20",
    title: "AI Data Collection",
    desc: "Audio, video, text, and image data collection with scalable global teams delivering enterprise-grade quality.",
  },
  {
    icon: Image,
    color: "from-blue-500 to-cyan-600",
    glow: "group-hover:shadow-blue-500/20",
    title: "Data Annotation",
    desc: "High-quality labeling and human-in-the-loop workflows that train your models to perfection.",
  },
  {
    icon: Bot,
    color: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-violet-500/20",
    title: "AI Agents",
    desc: "Custom AI agents for customer support, operations, and productivity — deployed in days, not months.",
  },
  {
    icon: Zap,
    color: "from-cyan-500 to-blue-600",
    glow: "group-hover:shadow-cyan-500/20",
    title: "AI Automation",
    desc: "Automate repetitive business processes with intelligent workflows that learn and adapt over time.",
  },
];

const whyUs = [
  { icon: Globe, label: "Global Workforce", desc: "Contributors across 50+ countries" },
  { icon: Star, label: "High-Quality Data", desc: "Multi-stage quality review" },
  { icon: Clock, label: "Fast Turnaround", desc: "Delivery within 24–72 hours" },
  { icon: Users, label: "Human-in-the-Loop", desc: "Expert human review at every step" },
  { icon: Shield, label: "Enterprise Security", desc: "SOC 2 compliant infrastructure" },
  { icon: Cpu, label: "Scalable Operations", desc: "From 100 to 10M+ data points" },
];

const industries = [
  { icon: Building2, label: "Healthcare", color: "text-rose-400" },
  { icon: ShoppingCart, label: "E-Commerce", color: "text-orange-400" },
  { icon: TrendingUp, label: "Finance", color: "text-green-400" },
  { icon: GraduationCap, label: "Education", color: "text-yellow-400" },
  { icon: Car, label: "Automotive", color: "text-blue-400" },
  { icon: Code2, label: "Technology", color: "text-purple-400" },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of AI, DataScale Inc.",
    avatar: "SC",
    text: "Nexovar delivered 500K annotated images in under a week. The quality blew our internal benchmarks away. We've made them our exclusive data partner.",
    stars: 5,
  },
  {
    name: "Marcus Rivera",
    role: "CTO, FinBrain AI",
    avatar: "MR",
    text: "Their human-in-the-loop pipeline caught edge cases our automated tools missed entirely. Nexovar is the gold standard for financial AI data.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "ML Engineering Lead, TechGiant",
    avatar: "PN",
    text: "From multilingual speech data to complex video annotation, Nexovar handles it all. Incredibly responsive team, world-class output.",
    stars: 5,
  },
];

const faqs = [
  {
    q: "What types of data does Nexovar collect?",
    a: "We collect audio, video, image, and text data across 50+ languages and domains including healthcare, finance, e-commerce, automotive, and more. Our global contributor network handles everything from speech recordings to complex real-world scenarios.",
  },
  {
    q: "How do you ensure data quality?",
    a: "We use a multi-stage quality pipeline: contributor screening, task-specific guidelines, peer review, expert QA, and automated validation checks. Every dataset goes through at least three quality gates before delivery.",
  },
  {
    q: "What is your typical turnaround time?",
    a: "For standard projects (up to 50K data points), we typically deliver in 24–72 hours. For larger enterprise projects, we provide a custom timeline during scoping. Rush delivery is available for an additional fee.",
  },
  {
    q: "How do your AI Agents work?",
    a: "Our AI agents are custom-built for your specific workflows using the latest LLMs and your company's data. We handle design, training, deployment, and ongoing optimization — you get a production-ready agent without needing an in-house AI team.",
  },
  {
    q: "Is my data secure with Nexovar?",
    a: "Absolutely. We use end-to-end encryption, signed NDAs with all contributors, role-based access controls, and secure data transfer protocols. Our infrastructure meets enterprise security standards and we can accommodate custom data residency requirements.",
  },
  {
    q: "Can you handle multilingual data collection?",
    a: "Yes. We have native speakers and domain experts across 50+ languages including rare dialects. We specialize in multilingual speech, text, and transcription projects with authentic accent and regional variety.",
  },
  {
    q: "What annotation formats do you support?",
    a: "We deliver in COCO, Pascal VOC, YOLO, JSON, CSV, WebAnno, and custom formats as required. Our platform integrates directly with most MLOps pipelines including AWS, GCP, Azure, and Hugging Face.",
  },
  {
    q: "Do you offer a free pilot project?",
    a: "Yes! We offer a free pilot for qualified enterprise clients — typically 500–1,000 data points — so you can evaluate our quality before committing to a larger engagement. Contact us to get started.",
  },
  {
    q: "How is Nexovar different from other annotation companies?",
    a: "We combine a global human workforce with AI-assisted tooling, giving you the accuracy of expert humans at near-automated speed. We also offer AI agent and automation services that most pure-play annotation companies don't.",
  },
  {
    q: "What industries do you serve?",
    a: "Healthcare, autonomous vehicles, finance, retail, education, robotics, government, media, and more. Our team has domain experts in each vertical who understand the specific data requirements.",
  },
];

const stats = [
  { value: "50M+", label: "Data Points Delivered" },
  { value: "200+", label: "Enterprise Clients" },
  { value: "50+", label: "Languages Supported" },
  { value: "99.2%", label: "Quality Score" },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="overflow-hidden">
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center hero-gradient grid-pattern pt-16">
        {/* Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Trusted by 200+ AI companies worldwide
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
          >
            Scale AI With{" "}
            <span className="gradient-text">High-Quality</span>
            <br />
            Human Data
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Nexovar.ai delivers premium AI data collection, annotation, and intelligent automation solutions for enterprises and AI companies worldwide.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/join"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-base hover:opacity-90 transition-all shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02]"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/5 font-medium text-base transition-all"
            >
              Contact Us
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass-card p-5 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">{s.value}</div>
                <div className="text-white/40 text-sm">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3 block">What We Do</span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Everything your AI needs to{" "}
            <span className="gradient-text">succeed</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            From raw data collection to intelligent automation — we cover every layer of the AI stack.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className={`group glass-card p-6 hover:glow-purple transition-all duration-300 hover:-translate-y-1 ${s.glow}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-lg`}>
                <s.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-purple-400 text-sm mt-4 hover:gap-2 transition-all"
              >
                Learn more <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── WHY NEXOVAR ─── */}
      <section className="py-24 bg-gradient-to-b from-transparent to-purple-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3 block">Why Us</span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Built for the demands of{" "}
              <span className="gradient-text">modern AI</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="flex items-start gap-4 glass-card p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/15 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{item.label}</h3>
                  <p className="text-white/40 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DATA TYPES ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3 block">Data Types</span>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Every format your model needs
              </h2>
              <p className="text-white/40 text-lg mb-8 leading-relaxed">
                From conversational audio to complex video scenarios, we collect and annotate every modality your AI pipeline requires.
              </p>
              <div className="space-y-3">
                {[
                  "Speech & audio recordings in 50+ languages",
                  "Video with temporal & scene annotations",
                  "Images with bounding boxes, masks & keypoints",
                  "Text corpora, QA pairs & RLHF datasets",
                  "Multilingual & dialect-specific datasets",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-purple-400" />
                    </div>
                    <span className="text-white/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-purple-600/20 text-purple-300 hover:bg-purple-600/30 border border-purple-500/20 transition-all font-medium"
              >
                View all services <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Visual grid */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Mic, label: "Audio", count: "10M+ samples", color: "from-purple-500 to-violet-600" },
                { icon: Video, label: "Video", count: "5M+ clips", color: "from-blue-500 to-cyan-600" },
                { icon: Image, label: "Image", count: "50M+ images", color: "from-cyan-500 to-blue-600" },
                { icon: FileText, label: "Text", count: "100M+ tokens", color: "from-violet-500 to-purple-600" },
              ].map((item) => (
                <div key={item.label} className="glass-card p-6 text-center hover:-translate-y-1 transition-transform">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white font-semibold">{item.label}</div>
                  <div className="text-white/40 text-sm mt-1">{item.count}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES ─── */}
      <section className="py-24 bg-gradient-to-b from-transparent to-blue-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3 block">Industries</span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Serving AI across every{" "}
              <span className="gradient-text">sector</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="glass-card p-6 flex flex-col items-center text-center hover:-translate-y-1 transition-transform cursor-default"
              >
                <ind.icon className={`w-8 h-8 ${ind.color} mb-3`} />
                <span className="text-white/70 text-sm font-medium">{ind.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3 block">Testimonials</span>
            <h2 className="text-4xl sm:text-5xl font-bold">
              Trusted by AI teams{" "}
              <span className="gradient-text">worldwide</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="glass-card p-7"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-white/40 text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 bg-gradient-to-b from-transparent to-purple-950/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3 block">FAQ</span>
            <h2 className="text-4xl sm:text-5xl font-bold">
              Frequently asked{" "}
              <span className="gradient-text">questions</span>
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.05}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-white font-medium pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/40 shrink-0 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180 text-purple-400" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card p-12 md:p-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />
            <div className="relative">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Ready to scale your <span className="gradient-text">AI pipeline?</span>
              </h2>
              <p className="text-white/40 text-lg mb-10 max-w-xl mx-auto">
                Join 200+ enterprises using Nexovar to power their AI models with the world&apos;s best human data.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/join"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition-all shadow-2xl shadow-purple-500/30 hover:scale-[1.02]"
                >
                  Start Free Pilot
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/5 font-medium transition-all"
                >
                  Talk to Sales
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
