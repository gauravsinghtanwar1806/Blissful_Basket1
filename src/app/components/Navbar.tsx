import { Link, useLocation } from "react-router";
import { Heart, Sparkles, Sun, Moon } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="relative rounded-[2rem] px-8 py-4 flex items-center justify-between"
          style={{
            background: 'var(--card-bg)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--card-border)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Sparkles className="w-6 h-6 transition-transform group-hover:scale-110" style={{ color: 'var(--brand)' }} />
              <motion.div
                className="absolute inset-0 rounded-full opacity-20"
                style={{ background: 'var(--brand)' }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
            <span className="text-xl tracking-wide" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
              Blissfull Basket
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { path: "/", label: "Home" },
              { path: "/products", label: "Shop" },
            ].map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className="relative transition-colors"
                style={{ color: isActive(path) ? 'var(--brand)' : 'var(--text-secondary)' }}
                onMouseEnter={(e) => { if (!isActive(path)) e.currentTarget.style.color = 'var(--brand)'; }}
                onMouseLeave={(e) => { if (!isActive(path)) e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                {label}
                {isActive(path) && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: 'var(--brand)' }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2.5 rounded-full transition-colors"
              style={{
                background: 'var(--brand-soft)',
                border: '1px solid var(--card-border)',
              }}
              aria-label="Toggle theme"
            >
              {theme === "pink" ? (
                <Moon className="w-4 h-4" style={{ color: 'var(--brand)' }} />
              ) : (
                <Sun className="w-4 h-4" style={{ color: 'var(--brand)' }} />
              )}
            </motion.button>

            {/* CTA Button */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-2.5 rounded-full overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)`,
                  color: 'white',
                  boxShadow: `0 4px 20px var(--gradient-glow)`,
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  <span>Order Now</span>
                </span>
              </motion.button>
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
