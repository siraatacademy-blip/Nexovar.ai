import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-white/40 mb-10">Last updated: June 1, 2025</p>
      <div className="prose prose-invert prose-sm max-w-none space-y-8 text-white/60 leading-relaxed">
        {[
          { title: "1. Information We Collect", body: "We collect information you provide directly to us, such as when you fill out a contact form, join our contributor database, or apply for a role. This includes name, email address, phone number, language information, and any other details you voluntarily submit. We also collect usage data through cookies and similar technologies when you visit our website." },
          { title: "2. How We Use Your Information", body: "We use the information we collect to operate and improve our services, communicate with you about projects and opportunities, send you relevant updates (with your consent), process applications and inquiries, and comply with legal obligations." },
          { title: "3. Information Sharing", body: "We do not sell your personal information to third parties. We may share data with trusted service providers who assist us in operating our platform, subject to confidentiality obligations. We may disclose information if required by law or to protect our legal rights." },
          { title: "4. Data Security", body: "We implement industry-standard security measures including encryption in transit and at rest, access controls, and regular security audits. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security." },
          { title: "5. Data Retention", body: "We retain your personal data for as long as necessary to provide our services and comply with legal obligations. Contributor database records are retained for up to 3 years. You may request deletion of your data at any time." },
          { title: "6. Your Rights", body: "Depending on your location, you may have the right to access, correct, or delete your personal data; object to or restrict processing; request data portability; and withdraw consent at any time. To exercise these rights, contact us at contact@nexovar.ai." },
          { title: "7. Cookies", body: "We use cookies to improve your browsing experience, analyze site traffic, and personalize content. You can control cookies through your browser settings. See our Cookie Policy for more details." },
          { title: "8. Contact Us", body: "If you have questions about this Privacy Policy, please contact us at contact@nexovar.ai or via WhatsApp at +91 7985518104." },
        ].map((section) => (
          <div key={section.title}>
            <h2 className="text-white text-xl font-semibold mb-3">{section.title}</h2>
            <p>{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
