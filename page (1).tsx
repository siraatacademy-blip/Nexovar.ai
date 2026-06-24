"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Rocket, Users, Globe } from "lucide-react";
import type { Metadata } from "next";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const values = [
  { icon: Target, title: "Precision", desc: "We hold ourselves to the highest standards of data accuracy and quality, because bad data builds bad AI." },
  { icon: Heart, title: "Empathy", desc: "We treat our contributors like partners — fair pay, flexible work, and meaningful opportunities worldwide." },
  { icon: Users, title: "Collaboration", desc: "The best AI is built together. We embed ourselves in your team's workflow, not just deliver files." },
  { icon: Globe, title: "Inclusion", desc: "Diversity in data means diversity in voices. We actively recruit from underrepresented communities and languages." },
  { icon: Rocket, title: "Innovation", desc: "We're constantly exploring new collection methods, annotation techniques, and AI tools to stay ahead." },
  { icon: Eye, title: "Transparency", desc: "No black boxes. You see exactly where your data comes from, how it's annotated, and what QA steps it passes through." },
];

const team = [
  { name: "Arjun Mehta", role: "CEO & Co-Founder", initials: "AM", bg: "from-purple-500 to-violet-600" },
  { name: "Sofia Ramirez", role: "CTO & Co-Founder", initials: "SR", bg: "from-blue-500 to-cyan-600" },
  { name: "James Okonkwo", role: "Head of Data Operations", initials: "JO", bg: "from-violet-500 to-purple-600" },
  { name: "Li Wei", role: "Head of AI Research", initials: "LW", bg: "from-cyan-500 to-blue-600" },
  { name: "Fatima Al-Hassan", role: "Head of Quality", initials: "FA", bg: "from-rose-500 to-pink-600" },
  { name: "Tom Eriksson", role: "Head of Enterprise Sales", initials: "TE", bg: "from-orange-500 to-amber-600" },
];

export default function AboutPage() {
  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="relative py-28 hero-gradient grid-pattern text-center">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-4"
          >
            About Nexovar.ai
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl sm:text-6xl font-bold mb-6"
          >
            We exist to make <span className="gradient-text">AI more human</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-xl leading-relaxed"
          >
            Nexovar.ai was founded with a singular belief: the best artificial intelligence is built on the best human insight. We bridge the gap between machine potential and real-world complexity.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Target,
              color: "from-purple-500 to-violet-600",
              title: "Our Mission",
              text: "To accelerate AI development worldwide by providing the highest-quality human data, annotation services, and intelligent automation — while creating meaningful, fairly compensated opportunities for contributors across the globe.",
            },
            {
              icon: Eye,
              color: "from-blue-500 to-cyan-600",
              title: "Our Vision",
              text: "A world where every AI company, from a two-person startup to a Fortune 500 enterprise, has access to the expert human intelligence it needs to build AI that is accurate, fair, and genuinely useful.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="glass-card p-8"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
              <p className="text-white/50 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Nexovar */}
      <section className="py-16 bg-gradient-to-b from-transparent to-purple-950/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-3">Why Nexovar</span>
            <h2 className="text-4xl font-bold mb-6">More than a data vendor</h2>
            <p className="text-white/40 text-lg leading-relaxed">
              Most data companies hand you a CSV and disappear. We embed with your team, learn your model architecture, understand your edge cases, and iterate until your AI actually works the way you designed it. We&apos;re your data partner, not just your data supplier.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-3">Our Values</span>
            <h2 className="text-4xl sm:text-5xl font-bold">What drives every decision we make</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="glass-card p-6 hover:-translate-y-1 transition-transform"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/15 flex items-center justify-center mb-4">
                  <v.icon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-gradient-to-b from-transparent to-blue-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-3">Our Team</span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">The humans <span className="gradient-text">behind the AI</span></h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">A global team of AI researchers, engineers, linguists, and operations experts passionate about data quality.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="glass-card p-6 flex items-center gap-4"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${member.bg} flex items-center justify-center text-white font-bold text-lg shrink-0`}>
                  {member.initials}
                </div>
                <div>
                  <div className="text-white font-semibold">{member.name}</div>
                  <div className="text-white/40 text-sm mt-0.5">{member.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future of AI */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card p-10 md:p-14 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10" />
            <div className="relative">
              <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-3">The Future</span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-5">
                AI that truly understands the <span className="gradient-text">human world</span>
              </h2>
              <p className="text-white/40 leading-relaxed">
                The next decade of AI will be defined not by which model architecture wins, but by which companies built their models on the richest, most diverse, most carefully curated human data. Nexovar exists to make sure the right answer wins — AI that is accurate, unbiased, and genuinely aligned with human values.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
