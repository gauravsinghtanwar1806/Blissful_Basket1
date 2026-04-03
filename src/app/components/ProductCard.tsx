import { Link } from "react-router";
import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`} className="block group">
        <div className="relative">
          {/* Card Container */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative rounded-[2rem] overflow-hidden"
            style={{
              background: 'var(--card-bg)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--card-border)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />

              {/* Gradient Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(180deg, transparent 0%, var(--gradient-glow) 100%)`,
                }}
              />

              {/* Category Badge */}
              <div
                className="absolute top-4 right-4 px-4 py-2 rounded-full text-sm"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(10px)',
                  color: 'var(--brand)',
                  border: '1px solid var(--card-border)',
                }}
              >
                {product.category}
              </div>

              {/* Favorite Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 left-4 p-3 rounded-full"
                style={{
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Heart className="w-4 h-4" style={{ color: 'var(--brand)' }} />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3
                  className="text-lg transition-colors"
                  style={{ fontWeight: 500, color: 'var(--text-primary)' }}
                >
                  {product.name}
                </h3>
                <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--brand)' }} />
              </div>

              <p className="text-sm mb-4 line-clamp-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <span
                  className="text-2xl"
                  style={{ fontWeight: 500, color: 'var(--brand)' }}
                >
                  ₹{product.price.toLocaleString("en-IN")}
                </span>

                <motion.span
                  className="text-sm flex items-center gap-1"
                  style={{ color: 'var(--brand)' }}
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  View Details
                  <span className="text-xl">→</span>
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* Hover Shadow Effect */}
          <motion.div
            className="absolute inset-0 -z-10 rounded-[2rem]"
            style={{
              background: 'var(--gradient-glow)',
              filter: 'blur(20px)',
            }}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        </div>
      </Link>
    </motion.div>
  );
}
