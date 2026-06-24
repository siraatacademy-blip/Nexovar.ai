import Link from "next/link";
import { Zap, Link2, ExternalLink, GitBranch, Play, MessageCircle } from "lucide-react";
// Note: Using X/Twitter icon fallback

const footerLinks = {
  Company: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "AI Data Collection", href: "/services#data-collection" },
    { label: "Data Annotation", href: "/services#annotation" },
    { label: "AI Agents", href: "/services#ai-agents" },
    { label: "AI Automation", href: "/services#automation" },
    { label: "Join Database", href: "/join" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

const social = [
  { Icon: Link2, href: "#", label: "Twitter" },
  { Icon: ExternalLink, href: "#", label: "LinkedIn" },
  { Icon: GitBranch, href: "#", label: "GitHub" },
  { Icon: Play, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#020208]">
      {/* Top gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="white" />
              </div>
              <span className="text-white font-bold text-xl">
                Nexovar<span className="text-purple-400">.ai</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Premium AI data collection, annotation, and intelligent automation solutions for enterprises worldwide.
            </p>
            <div className="flex items-center gap-3">
              {social.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-purple-500/20 hover:border-purple-500/30 border border-white/5 flex items-center justify-center text-white/50 hover:text-purple-400 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-white/80 font-semibold text-sm mb-4">{group}</p>
              <ul className="space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-white/40 text-sm hover:text-white/70 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Nexovar.ai. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-white/30 text-sm">
            <a href="mailto:contact@nexovar.ai" className="hover:text-white/60 transition-colors">
              contact@nexovar.ai
            </a>
            <span>·</span>
            <a href="https://wa.me/917985518104" className="hover:text-white/60 transition-colors">
              +91 7985518104
            </a>
          </div>
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/917985518104"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-400 flex items-center justify-center shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" fill="white" />
      </a>
    </footer>
  );
}
