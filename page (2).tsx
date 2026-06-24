"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mic, Video, Image, FileText, Bot, Zap, Languages, Brain, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const sections = [
  {
    id: "data-collection",
    badge: "Data Collection",
    title: "Raw data, refined to perfection",
    desc: "Our global contributor network collects authentic, domain-specific data in any format your model needs.",
    color: "from-purple-500 to-violet-600",
    items: [
      { icon: Mic, title: "Audio Data Collection", desc: "Speech recordings, ambient audio, accents, dialects, and multilingual voice data from verified native speakers." },
      { icon: Video, title: "Video Data Collection", desc: "Real-world video scenarios, screen recordings, dashcam footage, and behavioral capture for vision AI." },
      { icon: FileText, title: "Text Collection", desc: "Web scraping, custom text generation, conversation datasets, QA pairs, and RLHF preference data." },
      { icon: Image, title: "Image Collection", desc: "Photo datasets for computer vision — controlled studio shots, natural scenes, medical imaging, and more." },
      { icon: Languages, title: "Multilingual Data", desc: "50+ languages including rare dialects, regional accents, and code-switching scenarios." },
      { icon: Brain, title: "Speech Data", desc: "Text-to-speech corpora, emotion recognition data, speaker diarization, and prosody-labeled datasets." },
    ],
  },
  {
    id: "annotation",
    badge: "Data Annotation",
    title: "Labels that machines actually learn from",
    color: "from-blue-500 to-cyan-600",
    desc: "Precision annotation across every modality with multi-stage quality review and domain expert oversight.",
    items: [
      { icon: FileText, title: "Text Annotation", desc: "NER, sentiment, intent classification, summarization, relation extraction, and custom taxonomy labeling." },
      { icon: Image, title: "Image Annotation", desc: "Bounding boxes, segmentation masks, keypoint detection, instance labeling, and 3D point clouds." },
      { icon: Mic, title: "Audio Annotation", desc: "Transcription, speaker diarization, emotion tagging, phoneme labeling, and timestamp alignment." },
      { icon: Video, title: "Video Annotation", desc: "Object tracking, action recognition, scene segmentation, temporal labeling, and event detection." },
    ],
  },
  {
    id: "ai-agents",
    badge: "AI Agents",
    title: "Agents that actually work, in production",
    color: "from-violet-500 to-purple-600",
    desc: "Custom AI agents designed for your specific workflows — deployed, monitored, and continuously improved.",
    items: [
      { icon: Bot, title: "Customer Support Agents", desc: "24/7 AI agents that resolve tickets, escalate intelligently, and learn from every interaction." },
      { icon: Zap, title: "Sales Agents", desc: "Lead qualification, outreach automation, CRM update agents, and intelligent follow-up workflows." },
      { icon: Brain, title: "Research Agents", desc: "Autonomous research agents that gather, synthesize, and summarize information from any source." },
      { icon: Bot, title: "Workflow Agents", desc: "End-to-end process automation agents that connect your tools and eliminate repetitive tasks." },
    ],
  },
  {
    id: "automation",
    badge: "AI Automation",
    title: "Automate the work, amplify the people",
    color: "from-cyan-500 to-blue-600",
    desc: "Intelligent automation that integrates with your existing stack and scales with your business.",
    items: [
      { icon: Zap, title: "Business Automation", desc: "End-to-end process automation across HR, finance, operations, and customer service functions." },
      { icon: Brain, title: "CRM Automation", desc: "Automated data entry, lead scoring, pipeline management, and customer journey orchestration." },
      { icon: Bot, title: "Lead Generation", desc: "AI-powered prospecting, enrichment, personalization, and multi-channel outreach automation." },
      { icon: Zap, title: "Workflow Integration", desc: "Connect your entire tool stack — CRM, ERP, support desk, marketing platform — into one intelligent flow." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="relative py-28 hero-gradient grid-pattern text-center">
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-4"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl sm:text-6xl font-bold mb-6"
          >
            The full AI data stack, <span className="gradient-text">under one roof</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-xl leading-relaxed"
          >
            From raw data collection to intelligent automation — every service your AI pipeline needs, delivered by experts.
          </motion.p>
        </div>
      </section>

      {/* Quick nav */}
      <div className="sticky top-16 z-30 bg-[#020208]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="shrink-0 px-4 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
              >
                {s.badge}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Service sections */}
      {sections.map((section, si) => (
        <section
          key={section.id}
          id={section.id}
          className={`py-24 ${si % 2 === 1 ? "bg-gradient-to-b from-transparent to-purple-950/5" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-12"
            >
              <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-3">{section.badge}</span>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">{section.title}</h2>
              <p className="text-white/40 text-lg max-w-2xl">{section.desc}</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {section.items.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  className="glass-card p-6 hover:-translate-y-1 transition-transform group"
                >
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10" />
            <div className="relative">
              <h2 className="text-3xl font-bold mb-4">Not sure which service you need?</h2>
              <p className="text-white/40 mb-8">Talk to our team and we&apos;ll help you design the right data pipeline for your AI project.</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition-all"
              >
                Talk to an Expert <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
