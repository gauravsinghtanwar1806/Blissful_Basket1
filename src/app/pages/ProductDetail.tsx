import { useParams, Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Heart, Instagram, Check, Sparkles, Gift } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4" style={{ color: 'var(--text-primary)' }}>Product not found</h2>
          <Link to="/products" style={{ color: 'var(--brand)' }}>← Back to products</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-8">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 transition-colors"
          style={{ color: 'var(--text-secondary)' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--brand)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </motion.button>
      </div>

      {/* Product Detail Section */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div
                className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5]"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                  boxShadow: `0 20px 60px var(--gradient-glow)`,
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Favorite Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-6 right-6 p-4 rounded-full"
                  style={{
                    background: 'var(--card-bg)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: 'var(--card-shadow)',
                  }}
                >
                  <Heart className="w-6 h-6" style={{ color: 'var(--brand)' }} />
                </motion.button>

                {/* Category Badge */}
                <div
                  className="absolute bottom-6 left-6 px-6 py-3 rounded-full"
                  style={{
                    background: 'var(--card-bg)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid var(--card-border)',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                  }}
                >
                  {product.category}
                </div>
              </div>

              {/* Decorative Blur */}
              <div
                className="absolute -bottom-10 -right-10 w-64 h-64 rounded-full -z-10"
                style={{
                  background: `radial-gradient(circle, var(--gradient-glow) 0%, transparent 70%)`,
                  filter: 'blur(40px)',
                }}
              />
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col"
            >
              {/* Title & Price */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5" style={{ color: 'var(--brand)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Premium Gift Hamper</span>
                </div>

                <h1 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  {product.name}
                </h1>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl" style={{ fontWeight: 500, color: 'var(--brand)' }}>
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>Inclusive of packaging</span>
                </div>

                <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {product.description}
                </p>
              </div>

              {/* What's Inside Section */}
              <div
                className="p-8 rounded-[2rem] mb-8"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  <Gift className="w-5 h-5" style={{ color: 'var(--brand)' }} />
                  What's Inside
                </h3>
                <ul className="space-y-3">
                  {product.items.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-1 p-1 rounded-full" style={{ background: 'var(--brand-soft)' }}>
                        <Check className="w-4 h-4" style={{ color: 'var(--brand)' }} />
                      </div>
                      <span style={{ color: 'var(--text-primary)' }}>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Why You'll Love It Section */}
              <div
                className="p-8 rounded-[2rem] mb-8"
                style={{
                  background: `linear-gradient(135deg, var(--brand-light) 0%, var(--brand-soft) 100%)`,
                  boxShadow: 'var(--shadow-medium)',
                }}
              >
                <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                  <Heart className="w-5 h-5" style={{ color: 'var(--brand)', fill: 'var(--brand)' }} />
                  Why You'll Love It
                </h3>
                <ul className="space-y-3">
                  {product.whyLoveIt.map((reason, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <Sparkles className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: 'var(--brand)' }} />
                      <span style={{ color: 'var(--text-primary)' }}>{reason}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Order CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <a
                  href={`https://instagram.com/direct/new/?text=Hi! I'm interested in ordering "${product.name}" (₹${product.price.toLocaleString("en-IN")})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-5 rounded-[1.5rem] text-white text-lg relative overflow-hidden group"
                    style={{
                      background: `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)`,
                      boxShadow: `0 12px 40px var(--gradient-glow)`,
                      fontWeight: 500,
                    }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      <Instagram className="w-6 h-6" />
                      Order via Instagram
                    </span>
                  </motion.button>
                </a>
                <p className="text-center text-sm mt-4" style={{ color: 'var(--text-muted)' }}>
                  Send us a message and we'll take care of the rest ✨
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl mb-3" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                You Might Also Love
              </h2>
              <p style={{ color: 'var(--text-secondary)' }}>More beautiful hampers to explore</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedProducts.length === 0 && (
        <section className="px-6 py-12">
          <div className="text-center" style={{ color: 'var(--text-secondary)' }}>
            <Link to="/products" style={{ color: 'var(--brand)' }} className="hover:underline">
              Browse all products →
            </Link>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
