"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Globe, DollarSign, Clock, CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const perks = [
  { icon: DollarSign, title: "Fair Compensation", desc: "Competitive pay for every task you complete" },
  { icon: Clock, title: "Flexible Hours", desc: "Work when you want, from anywhere in the world" },
  { icon: Globe, title: "Global Community", desc: "Join contributors from 50+ countries" },
  { icon: Users, title: "Skill Growth", desc: "Learn AI concepts while contributing to real projects" },
];

export default function JoinPage() {
  const [form, setForm] = useState({
    fullName: "", age: "", gender: "", city: "", country: "",
    nativeLanguage: "", secondaryLanguage: "", email: "", phone: "",
    whatsapp: "", consent: false,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("sent");
  };

  const update = (k: string, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 hero-gradient grid-pattern text-center">
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-purple-400 text-sm font-semibold uppercase tracking-widest block mb-4">
            Join Our Network
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-5xl sm:text-6xl font-bold mb-6">
            Send Us Your <span className="gradient-text">Details</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/50 text-xl leading-relaxed">
            Become part of our contributor network and receive future AI data collection opportunities that match your skills and language background.
          </motion.p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {perks.map((p, i) => (
            <motion.div
              key={p.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="glass-card p-5 text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center mx-auto mb-3">
                <p.icon className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-white font-semibold mb-1">{p.title}</h3>
              <p className="text-white/40 text-sm">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="py-12 pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-2">Contributor Application</h2>
            <p className="text-white/40 text-sm mb-8">Fill in your details and we&apos;ll reach out when projects matching your profile are available.</p>

            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">You&apos;re on the list!</h3>
                <p className="text-white/40">We&apos;ll notify you when relevant projects become available.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { id: "fullName", label: "Full Name", type: "text", placeholder: "Your full name" },
                    { id: "age", label: "Age", type: "number", placeholder: "25" },
                    { id: "city", label: "City", type: "text", placeholder: "Your city" },
                    { id: "country", label: "Country", type: "text", placeholder: "Your country" },
                    { id: "nativeLanguage", label: "Native Language", type: "text", placeholder: "e.g. Hindi" },
                    { id: "secondaryLanguage", label: "Secondary Language", type: "text", placeholder: "e.g. English" },
                    { id: "email", label: "Email Address", type: "email", placeholder: "you@email.com" },
                    { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXXXXXXX" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label className="block text-white/60 text-sm mb-2">{f.label}</label>
                      <input
                        type={f.type}
                        required={f.id !== "secondaryLanguage"}
                        placeholder={f.placeholder}
                        value={form[f.id as keyof typeof form] as string}
                        onChange={(e) => update(f.id, e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
                      />
                    </div>
                  ))}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-white/60 text-sm mb-2">Gender</label>
                  <select
                    required
                    value={form.gender}
                    onChange={(e) => update("gender", e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-all text-sm"
                  >
                    <option value="" className="bg-[#020208]">Select gender</option>
                    <option value="male" className="bg-[#020208]">Male</option>
                    <option value="female" className="bg-[#020208]">Female</option>
                    <option value="nonbinary" className="bg-[#020208]">Non-binary</option>
                    <option value="prefer_not" className="bg-[#020208]">Prefer not to say</option>
                  </select>
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-white/60 text-sm mb-2">WhatsApp Number</label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXXXXXXX"
                    value={form.whatsapp}
                    onChange={(e) => update("whatsapp", e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
                  />
                </div>

                {/* Consent */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div
                    onClick={() => update("consent", !form.consent)}
                    className={`w-5 h-5 rounded border mt-0.5 shrink-0 flex items-center justify-center transition-all ${
                      form.consent ? "bg-purple-600 border-purple-600" : "border-white/20 group-hover:border-purple-500/50"
                    }`}
                  >
                    {form.consent && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                  <span className="text-white/50 text-sm leading-relaxed">
                    I agree to participate in future AI data collection projects conducted by Nexovar.ai. I understand my data will be stored securely and used only for project matching purposes.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!form.consent || status === "sending"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Join Our Database"
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
