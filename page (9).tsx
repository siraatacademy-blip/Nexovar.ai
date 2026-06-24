import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
      <p className="text-white/40 mb-10">Last updated: June 1, 2025</p>
      <div className="space-y-8 text-white/60 leading-relaxed text-sm">
        {[
          { title: "What Are Cookies?", body: "Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work efficiently and to provide information to website owners." },
          { title: "How We Use Cookies", body: "We use cookies to: remember your preferences, analyze how our site is used so we can improve it, understand where our visitors come from, and provide a more personalized experience." },
          { title: "Types of Cookies We Use", body: "Essential cookies: required for the website to function. These cannot be disabled. Analytics cookies: help us understand how visitors interact with our site (e.g., Google Analytics). Preference cookies: remember your settings and preferences." },
          { title: "Third-Party Cookies", body: "We may use third-party services like Google Analytics that set their own cookies. These services have their own privacy policies governing the use of those cookies." },
          { title: "Managing Cookies", body: "You can control and delete cookies through your browser settings. Note that disabling certain cookies may affect the functionality of our website. Most browsers allow you to refuse or delete cookies." },
          { title: "Contact", body: "If you have questions about our use of cookies, please contact us at contact@nexovar.ai." },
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
