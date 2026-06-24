import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold mb-4">Terms & Conditions</h1>
      <p className="text-white/40 mb-10">Last updated: June 1, 2025</p>
      <div className="space-y-8 text-white/60 leading-relaxed text-sm">
        {[
          { title: "1. Acceptance of Terms", body: "By accessing or using nexovar.ai, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services." },
          { title: "2. Services", body: "Nexovar.ai provides AI data collection, annotation, AI agent development, and automation services. Specific service terms are outlined in individual service agreements and statements of work." },
          { title: "3. User Responsibilities", body: "You agree to use our services only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account." },
          { title: "4. Intellectual Property", body: "All content on this website, including text, graphics, and code, is the property of Nexovar.ai or its licensors. Deliverables produced under service agreements are governed by the terms of those agreements." },
          { title: "5. Data and Confidentiality", body: "We take data confidentiality seriously. All client data is handled in accordance with our Privacy Policy and any applicable data processing agreements. We execute NDAs upon request." },
          { title: "6. Payment Terms", body: "Payment terms for services are specified in individual service agreements. All fees are non-refundable unless otherwise agreed in writing." },
          { title: "7. Limitation of Liability", body: "To the maximum extent permitted by law, Nexovar.ai shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services." },
          { title: "8. Governing Law", body: "These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in India." },
          { title: "9. Changes to Terms", body: "We may update these Terms from time to time. We will notify you of significant changes via email or prominent notice on our website. Continued use constitutes acceptance of the revised Terms." },
          { title: "10. Contact", body: "Questions about these Terms? Contact us at contact@nexovar.ai." },
        ].map((s) => (
          <div key={s.title}>
            <h2 className="text-white text-xl font-semibold mb-3">{s.title}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
