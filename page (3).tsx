"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, MapPin, Send, CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
  };

  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 hero-gradient grid-pattern text-center">
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-4">
            Contact Us
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-5xl sm:text-6xl font-bold mb-6">
            Let&apos;s build something <span className="gradient-text">remarkable</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/50 text-xl">
            Tell us about your AI project and we&apos;ll get back to you within 24 hours.
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-3xl font-bold mb-8">Get in touch</h2>

            <div className="space-y-5 mb-10">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "contact@nexovar.ai",
                  href: "mailto:contact@nexovar.ai",
                  color: "from-purple-500 to-violet-600",
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "+91 7985518104",
                  href: "https://wa.me/917985518104",
                  color: "from-green-500 to-emerald-600",
                },
                {
                  icon: MapPin,
                  label: "Headquarters",
                  value: "Remote-first · Global operations",
                  href: "#",
                  color: "from-blue-500 to-cyan-600",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass-card p-5 hover:-translate-y-0.5 transition-transform"
                >
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs mb-0.5">{item.label}</div>
                    <div className="text-white font-medium">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="glass-card p-4 h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                <p className="text-white/40 text-sm">Remote-first company · Serving clients globally</p>
                <p className="text-white/20 text-xs mt-1">India · USA · Europe · Asia Pacific</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>

              {status === "sent" ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message received!</h3>
                  <p className="text-white/40">We&apos;ll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {[
                    { id: "name", label: "Full Name", type: "text", placeholder: "Jane Smith" },
                    { id: "email", label: "Email Address", type: "email", placeholder: "jane@company.com" },
                    { id: "company", label: "Company Name", type: "text", placeholder: "Acme AI Inc." },
                  ].map((field) => (
                    <div key={field.id}>
                      <label className="block text-white/60 text-sm mb-2">{field.label}</label>
                      <input
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        value={form[field.id as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all text-sm"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-white/60 text-sm mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us about your AI project and data needs..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition-all disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
