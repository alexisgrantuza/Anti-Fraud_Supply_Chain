import { motion } from "framer-motion";
import InView from "@/components/common/InView";
import { Github, Twitter, Linkedin, Mail, QrCode } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#", label: "Email" },
];

const footerLinks = {
  Product: [
    { name: "Features", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "API", href: "#" },
    { name: "Pricing", href: "#" },
  ],
  Company: [
    { name: "About", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "#" },
  ],
  Support: [
    { name: "Help Center", href: "#" },
    { name: "Community", href: "#" },
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black/95 border-t border-neutral-900/60">
      {/* Subtle grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      <div className="container mx-auto max-w-7xl px-6 py-12 relative z-10">
        <InView
          from={{ opacity: 0, y: 24 }}
          to={{ opacity: 1, y: 0 }}
          duration={0.6}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10"
        >
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-9 w-9 rounded-full bg-white grid place-items-center">
                <QrCode className="h-5 w-5 text-[rgb(255,144,0)]" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-white">
                Anti‑Fraud Supply Chain
              </h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Secure, transparent, and verifiable material tracking for public infrastructure.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="w-9 h-9 rounded-full border border-neutral-800/60 bg-neutral-900/50 hover:bg-orange-500/80 text-gray-300 hover:text-white transition-colors duration-200 flex items-center justify-center backdrop-blur-sm"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-3 tracking-wide">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </InView>

        {/* Bottom Section */}
        <InView
          from={{ opacity: 0, y: 20 }}
          to={{ opacity: 1, y: 0 }}
          duration={0.6}
          className="pt-6 border-t border-neutral-900/60"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Anti‑Fraud Supply Chain. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-xs">
                Privacy
              </a>
              <span className="w-1 h-1 rounded-full bg-neutral-700" />
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-xs">
                Terms
              </a>
            </div>
          </div>
        </InView>
      </div>
    </footer>
  );
}
