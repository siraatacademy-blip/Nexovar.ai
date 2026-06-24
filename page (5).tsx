"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight, Globe, Heart, Zap, Coffee, CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const openings = [
  { title: "Senior ML Data Engineer", dept: "Engineering", type: "Full-time", location: "Remote", tag: "Engineering" },
  { title: "Data Quality Analyst", dept: "Operations", type: "Full-time", location: "Remote / India", tag: "Operations" },
  { title: "AI Annotation Specialist", dept: "Annotation", type: "Contract", location: "Remote", tag: "Annotation" },
  { title: "NLP Research Engineer", dept: "AI Research", type: "Full-time", location: "Remote", tag: "Research" },
  { title: "Enterprise Account Executive", dept: "Sales", type: "Full-time", location: "Remote / US", tag: "Sales" },
  { title: "Operations Program Manager", dept: "Operations", type: "Full-time", location: "Remote / India", tag: "Operations" },
];

const benefits = [
  { icon: Globe, title: "Remote-first", desc: "Work from anywhere in the world — always." },
  { icon: Heart, title: "Health coverage", desc: "Comprehensive health insurance for you and your family." },
  { icon: Zap, title: "Learning budget", desc: "$1,500/year for courses, books, and conferences." },
  { icon: Coffee, title: "Flexible hours", desc: "Async-first culture — work when you do your best thinking." },
];

export default function CareersPage() {
  const [form, setForm] = useState({ name: "", email: "", country: "", linkedin: "", skills: "", message: "" });
  const [resume, setResume] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
  };

  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="relative py-28 hero-gradient grid-pattern text-center">
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-4">
            Careers at Nexovar
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-5xl sm:text-6xl font-bold mb-6">
            Build AI that matters, <span className="gradient-text">from anywhere</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/50 text-xl leading-relaxed">
            We&apos;re a remote-first team of builders, researchers, and operators on a mission to make AI more human.
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold">Why join Nexovar?</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b, i) => (
              <motion.div key={b.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="glass-card p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-purple-500/15 flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{b.title}</h3>
                <p className="text-white/40 text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="py-16 bg-gradient-to-b from-transparent to-purple-950/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-3">Open Roles</span>
            <h2 className="text-4xl font-bold">Current openings</h2>
          </motion.div>
          <div className="space-y-3">
            {openings.map((job, i) => (
              <motion.div
                key={job.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:-translate-y-0.5 transition-transform group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 font-medium">{job.tag}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${job.type === "Full-time" ? "bg-green-500/15 text-green-400" : "bg-blue-500/15 text-blue-400"}`}>
                      {job.type}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-lg">{job.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-white/40 text-sm">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {job.dept}</span>
                  </div>
                </div>
                <button className="flex items-center gap-1 text-purple-400 text-sm font-medium group-hover:gap-2 transition-all shrink-0">
                  Apply <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Don&apos;t see the right role?</h2>
            <p className="text-white/40">Send us your details and we&apos;ll keep you in mind for future openings.</p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="glass-card p-8">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Application received!</h3>
                <p className="text-white/40">We&apos;ll be in touch when a matching role opens up.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { id: "name", label: "Full Name", type: "text", placeholder: "Jane Smith" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "jane@email.com" },
                  { id: "country", label: "Country", type: "text", placeholder: "United States" },
                  { id: "linkedin", label: "LinkedIn URL", type: "url", placeholder: "https://linkedin.com/in/..." },
                  { id: "skills", label: "Key Skills", type: "text", placeholder: "Python, NLP, Data Annotation..." },
                ].map((f) => (
                  <div key={f.id}>
                    <label className="block text-white/60 text-sm mb-2">{f.label}</label>
                    <input
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      value={form[f.id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-white/60 text-sm mb-2">Resume / CV</label>
                  <label className="flex items-center justify-center gap-2 w-full border border-dashed border-white/15 rounded-xl px-4 py-4 cursor-pointer hover:border-purple-500/40 transition-colors text-sm text-white/40 hover:text-white/60">
                    <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => setResume(e.target.files?.[0] ?? null)} />
                    {resume ? resume.name : "Click to upload PDF or Word doc"}
                  </label>
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us a bit about yourself and what you're looking for..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 transition-all text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition-all disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                  ) : "Submit Application"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
