import { Heart, Instagram, Mail, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="relative mt-32 pt-20 pb-12 px-6">
      {/* Decorative gradient background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `linear-gradient(180deg, transparent 0%, var(--brand-soft) 100%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5" style={{ color: 'var(--brand)', fill: 'var(--brand)' }} />
              <span className="text-lg" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                Blissfull Basket
              </span>
            </div>
            <p className="leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
              Thoughtfully curated gift hampers that speak the language of love,
              gratitude, and celebration.
            </p>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white"
              style={{
                background: `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)`,
                boxShadow: `0 4px 15px var(--gradient-glow)`,
              }}
            >
              <Instagram className="w-4 h-4" />
              <span>Follow Us</span>
            </motion.a>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Get in Touch</h3>
            <div className="space-y-3">
              <a
                href="mailto:hello@blissfullbasket.com"
                className="flex items-center gap-3 transition-colors group"
                style={{ color: 'var(--text-secondary)' }}
              >
                <div className="p-2 rounded-full transition-colors" style={{ background: 'var(--brand-soft)' }}>
                  <Mail className="w-4 h-4" style={{ color: 'var(--brand)' }} />
                </div>
                <span>hello@blissfullbasket.com</span>
              </a>

              <div className="flex items-center gap-3" style={{ color: 'var(--text-secondary)' }}>
                <div className="p-2 rounded-full" style={{ background: 'var(--brand-soft)' }}>
                  <MapPin className="w-4 h-4" style={{ color: 'var(--brand)' }} />
                </div>
                <span>Made with love, delivered with care</span>
              </div>
            </div>
          </div>

          {/* Emotional Note */}
          <div>
            <h3 className="mb-4" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Our Promise</h3>
            <p className="leading-relaxed italic" style={{ color: 'var(--text-secondary)' }}>
              "Every basket we create is a small act of love. We believe in the power
              of thoughtful gifting to brighten someone's day and create lasting memories."
            </p>
            <div className="mt-6 flex gap-2">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut",
                  }}
                >
                  <Heart className="w-4 h-4" style={{ color: 'var(--brand)', fill: 'var(--brand-muted)' }} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 mt-8 text-center text-sm"
          style={{
            borderTop: '1px solid var(--card-border)',
            color: 'var(--text-muted)',
          }}
        >
          <p>© 2026 Blissfull Basket. Crafted with love and care.</p>
          <p className="mt-2">Every gift tells a story. What's yours?</p>
        </div>
      </div>
    </footer>
  );
}
