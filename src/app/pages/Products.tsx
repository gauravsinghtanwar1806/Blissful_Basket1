import { useState } from "react";
import { motion } from "motion/react";
import { Filter, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header Section */}
      <section className="relative px-6 pt-40 pb-16">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8"
            style={{
              background: 'var(--card-bg)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--card-border)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: 'var(--brand)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Discover Our Collection</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl mb-6"
            style={{ fontWeight: 500 }}
          >
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(135deg, var(--gradient-start), var(--gradient-end), var(--gradient-start))` }}
            >
              All Collections
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Browse our complete range of thoughtfully curated gift hampers,
            each designed to create memorable moments
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="relative px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12"
          >
            {/* Filter Label */}
            <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
              <Filter className="w-5 h-5" style={{ color: 'var(--brand)' }} />
              <span style={{ fontWeight: 500 }}>Filter by Category:</span>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className="px-6 py-2.5 rounded-full transition-all"
                  style={{
                    background:
                      selectedCategory === category
                        ? `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)`
                        : 'var(--card-bg)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${selectedCategory === category ? 'transparent' : 'var(--card-border)'}`,
                    boxShadow:
                      selectedCategory === category
                        ? `0 8px 32px var(--gradient-glow)`
                        : 'var(--shadow-soft)',
                    fontWeight: 500,
                    color: selectedCategory === category ? 'white' : 'var(--brand)',
                  }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Products Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-8"
            style={{ color: 'var(--text-secondary)' }}
          >
            Showing {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "hamper" : "hampers"}
          </motion.div>

          {/* Products Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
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
            <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
              <Sparkles className="w-full h-full text-white" />
            </div>
            <div className="absolute bottom-0 left-0 w-24 h-24 opacity-20">
              <Sparkles className="w-full h-full text-white" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl mb-4 text-white" style={{ fontWeight: 500 }}>
                Can't Find What You're Looking For?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                We love creating custom hampers! Reach out on Instagram and let's craft
                something uniquely special together.
              </p>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-full"
                  style={{
                    background: 'white',
                    color: 'var(--gradient-start)',
                    fontWeight: 600,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                  }}
                >
                  Message Us on Instagram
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
