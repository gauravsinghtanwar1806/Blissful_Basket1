import { Link } from "react-router";
import { motion } from "motion/react";
import { Heart, Gift, Sparkles, Instagram, Star, ShieldCheck, Truck, Users } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "The Midnight Chocolate Box was absolutely divine! My husband was thrilled. The packaging alone made it feel like a luxury experience.",
    product: "Midnight Chocolate Box",
  },
  {
    name: "Arjun Mehta",
    location: "Delhi",
    rating: 5,
    text: "Ordered the Corporate Premium hamper for my team and they loved it. Professional, classy, and the quality was top-notch. Will order again!",
    product: "Corporate Premium",
  },
  {
    name: "Sneha Patel",
    location: "Bangalore",
    rating: 5,
    text: "Gifted the Wellness Retreat to my mom on her birthday. She called it the most thoughtful gift she's ever received. Thank you Blissfull Basket!",
    product: "Wellness Retreat",
  },
  {
    name: "Rohit Verma",
    location: "Jaipur",
    rating: 5,
    text: "The Golden Elegance hamper for our anniversary was spectacular. My wife was speechless. Every item inside was handpicked perfection.",
    product: "Golden Elegance",
  },
  {
    name: "Ananya Reddy",
    location: "Hyderabad",
    rating: 5,
    text: "Ordered the Tea Time Delights for my grandmother. She loved the vintage teacup! Such attention to detail. Highly recommend.",
    product: "Tea Time Delights",
  },
  {
    name: "Karan Singh",
    location: "Chandigarh",
    rating: 4,
    text: "The Festive Celebrations hamper was the star of our Diwali party. Great variety and impeccable packaging. Worth every rupee!",
    product: "Festive Celebrations",
  },
];

const stats = [
  { number: "5,000+", label: "Happy Customers", icon: Users },
  { number: "17", label: "Curated Hampers", icon: Gift },
  { number: "4.9★", label: "Average Rating", icon: Star },
  { number: "Free", label: "Premium Packaging", icon: ShieldCheck },
];

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ========== HERO SECTION ========== */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.15, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full"
            style={{ background: `radial-gradient(circle, var(--gradient-glow) 0%, transparent 70%)` }}
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
            style={{ background: `radial-gradient(circle, var(--gradient-glow) 0%, transparent 70%)` }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Small Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8"
            style={{
              background: 'var(--card-bg)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--card-border)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: 'var(--brand)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Curated with Love & Care</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-7xl lg:text-8xl mb-6 leading-tight"
            style={{ fontWeight: 500, color: 'var(--text-primary)' }}
          >
            <span className="block">Gift</span>
            <span
              className="block bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(135deg, var(--gradient-start), var(--gradient-end), var(--gradient-start))` }}
            >
              Moments
            </span>
            <span className="block">of Joy</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Thoughtfully curated gift hampers that transform ordinary moments into
            extraordinary memories. Each basket tells a story of love, care, and celebration.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-10 py-4 rounded-full text-white overflow-hidden group"
                style={{
                  background: `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)`,
                  boxShadow: `0 8px 32px var(--gradient-glow)`,
                }}
              >
                <span className="relative z-10 flex items-center gap-2 text-lg" style={{ fontWeight: 500 }}>
                  <Gift className="w-5 h-5" />
                  Browse Collection
                </span>
              </motion.button>
            </Link>

            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 rounded-full text-lg"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                  boxShadow: 'var(--card-shadow)',
                  fontWeight: 500,
                  color: 'var(--brand)',
                }}
              >
                <span className="flex items-center gap-2">
                  <Instagram className="w-5 h-5" />
                  Follow Our Journey
                </span>
              </motion.button>
            </a>
          </motion.div>

          {/* Floating Hearts */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: `${20 + i * 15}%`, top: `${30 + (i % 2) * 20}%` }}
              animate={{ y: [0, -20, 0], opacity: [0.15, 0.35, 0.15], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
            >
              <Heart className="w-8 h-8" style={{ color: 'var(--floating-heart)', fill: 'var(--floating-heart)' }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========== STATS SECTION ========== */}
      <section className="relative px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-[1.5rem]"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                }}
              >
                <stat.icon className="w-6 h-6 mx-auto mb-3" style={{ color: 'var(--brand)' }} />
                <div className="text-3xl mb-1" style={{ fontWeight: 600, color: 'var(--brand)' }}>
                  {stat.number}
                </div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS SECTION ========== */}
      <section className="relative px-6 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6"
              style={{
                background: 'var(--card-bg)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--card-border)',
              }}
            >
              <Sparkles className="w-4 h-4" style={{ color: 'var(--brand)' }} />
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Handpicked Favorites</span>
            </div>

            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
              Featured Collections
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Our most beloved hampers, chosen for their ability to create unforgettable moments
            </p>
          </motion.div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* View All Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                  boxShadow: 'var(--card-shadow)',
                  fontWeight: 500,
                  color: 'var(--brand)',
                }}
              >
                View All Collections →
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ========== HAPPY CUSTOMERS SECTION ========== */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6"
              style={{
                background: 'var(--card-bg)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--card-border)',
              }}
            >
              <Heart className="w-4 h-4" style={{ color: 'var(--brand)', fill: 'var(--brand)' }} />
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Real Love from Real People</span>
            </div>

            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
              Happy Customers
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Don't just take our word for it — hear from the people who've experienced the Blissfull Basket magic
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative p-8 rounded-[2rem]"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4" style={{ color: 'var(--brand)', fill: 'var(--brand)' }} />
                  ))}
                  {[...Array(5 - testimonial.rating)].map((_, i) => (
                    <Star key={`empty-${i}`} className="w-4 h-4" style={{ color: 'var(--card-border)' }} />
                  ))}
                </div>

                {/* Quote */}
                <p className="mb-6 leading-relaxed italic" style={{ color: 'var(--text-secondary)' }}>
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm"
                    style={{
                      background: `linear-gradient(135deg, var(--gradient-start), var(--gradient-end))`,
                      fontWeight: 600,
                    }}
                  >
                    {testimonial.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                      {testimonial.name}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {testimonial.location} · {testimonial.product}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US SECTION ========== */}
      <section className="relative px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
              Why Choose Blissfull Basket
            </h2>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Every detail matters when it comes to creating joy
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Curated with Love",
                description:
                  "Each item is hand-selected to create a harmonious and thoughtful experience",
              },
              {
                icon: Sparkles,
                title: "Premium Quality",
                description:
                  "We partner with artisans and premium brands to ensure exceptional quality",
              },
              {
                icon: Truck,
                title: "Delivered with Care",
                description:
                  "Beautiful packaging included — safely delivered to your doorstep with love",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="relative p-8 rounded-[2rem] text-center"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'var(--icon-bg)' }}
                >
                  <feature.icon className="w-8 h-8" style={{ color: 'var(--brand)' }} />
                </div>
                <h3 className="text-xl mb-3" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  {feature.title}
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INSTAGRAM CTA BANNER ========== */}
      <section className="relative px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-12 rounded-[2.5rem] text-center overflow-hidden"
            style={{
              background: `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)`,
              boxShadow: `0 20px 60px var(--gradient-glow)`,
            }}
          >
            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 opacity-20">
              <Sparkles className="w-24 h-24 text-white" />
            </div>
            <div className="absolute bottom-4 left-4 opacity-20">
              <Gift className="w-20 h-20 text-white" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl mb-4 text-white" style={{ fontWeight: 500 }}>
                Let's Create Something Special
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                Custom hampers? Corporate gifting? We'd love to hear from you.
                DM us on Instagram and let's craft the perfect gift together.
              </p>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-full text-lg"
                  style={{
                    background: 'white',
                    color: 'var(--gradient-start)',
                    fontWeight: 600,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                  }}
                >
                  <span className="flex items-center gap-2">
                    <Instagram className="w-5 h-5" />
                    Message Us on Instagram
                  </span>
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
