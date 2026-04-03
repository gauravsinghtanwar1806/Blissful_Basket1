import { useState } from "react";
import { motion } from "motion/react";
import { Plus, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Admin() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "Luxury",
    items: [""],
    whyLoveIt: [""]
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Product submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    // Reset form
    setFormData({
      name: "",
      price: "",
      description: "",
      image: "",
      category: "Luxury",
      items: [""],
      whyLoveIt: [""]
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleArrayChange = (field: "items" | "whyLoveIt", index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({
      ...formData,
      [field]: newArray
    });
  };

  const addArrayItem = (field: "items" | "whyLoveIt") => {
    setFormData({
      ...formData,
      [field]: [...formData[field], ""]
    });
  };

  const removeArrayItem = (field: "items" | "whyLoveIt", index: number) => {
    if (formData[field].length > 1) {
      const newArray = formData[field].filter((_, i) => i !== index);
      setFormData({
        ...formData,
        [field]: newArray
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-40 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 500 }}>
              Add New Product
            </h1>
            <p className="text-[#AAAAAA]">
              Create a new gift hamper for your collection
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div 
              className="p-8 rounded-[2rem] space-y-6"
              style={{
                background: 'rgba(25, 25, 25, 0.7)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                boxShadow: '0 8px 32px rgba(212, 175, 55, 0.1)'
              }}
            >
              {/* Product Name */}
              <div>
                <label className="block mb-2 text-sm" style={{ fontWeight: 500 }}>
                  Product Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(212, 175, 55,0.2)] focus:outline-none focus:border-[#D4AF37] transition-colors"
                  style={{
                    background: 'rgba(35, 35, 35, 0.8)',
                  }}
                  placeholder="e.g., Blossom Dreams"
                />
              </div>

              {/* Price and Category Row */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm" style={{ fontWeight: 500 }}>
                    Price *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    step="0.01"
                    min="0"
                    className="w-full px-4 py-3 rounded-xl border border-[rgba(212, 175, 55,0.2)] focus:outline-none focus:border-[#D4AF37] transition-colors"
                    style={{
                      background: 'rgba(35, 35, 35, 0.8)',
                    }}
                    placeholder="99.99"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm" style={{ fontWeight: 500 }}>
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[rgba(212, 175, 55,0.2)] focus:outline-none focus:border-[#D4AF37] transition-colors"
                    style={{
                      background: 'rgba(35, 35, 35, 0.8)',
                    }}
                  >
                    <option value="Luxury">Luxury</option>
                    <option value="Gourmet">Gourmet</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Sweet Treats">Sweet Treats</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block mb-2 text-sm" style={{ fontWeight: 500 }}>
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(212, 175, 55,0.2)] focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                  style={{
                    background: 'rgba(35, 35, 35, 0.8)',
                  }}
                  placeholder="A thoughtful description of your hamper..."
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block mb-2 text-sm" style={{ fontWeight: 500 }}>
                  Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(212, 175, 55,0.2)] focus:outline-none focus:border-[#D4AF37] transition-colors"
                  style={{
                    background: 'rgba(35, 35, 35, 0.8)',
                  }}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Items Included */}
              <div>
                <label className="block mb-2 text-sm" style={{ fontWeight: 500 }}>
                  Items Included *
                </label>
                <div className="space-y-3">
                  {formData.items.map((item, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => handleArrayChange("items", index, e.target.value)}
                        required
                        className="flex-1 px-4 py-3 rounded-xl border border-[rgba(212, 175, 55,0.2)] focus:outline-none focus:border-[#D4AF37] transition-colors"
                        style={{
                          background: 'rgba(35, 35, 35, 0.8)',
                        }}
                        placeholder={`Item ${index + 1}`}
                      />
                      {formData.items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayItem("items", index)}
                          className="p-3 rounded-xl hover:bg-[#1A1A1A] transition-colors"
                        >
                          <X className="w-5 h-5 text-[#D4AF37]" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayItem("items")}
                    className="flex items-center gap-2 text-[#D4AF37] hover:text-[#B89326] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="text-sm">Add Item</span>
                  </button>
                </div>
              </div>

              {/* Why You'll Love It */}
              <div>
                <label className="block mb-2 text-sm" style={{ fontWeight: 500 }}>
                  Why You'll Love It *
                </label>
                <div className="space-y-3">
                  {formData.whyLoveIt.map((reason, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={reason}
                        onChange={(e) => handleArrayChange("whyLoveIt", index, e.target.value)}
                        required
                        className="flex-1 px-4 py-3 rounded-xl border border-[rgba(212, 175, 55,0.2)] focus:outline-none focus:border-[#D4AF37] transition-colors"
                        style={{
                          background: 'rgba(35, 35, 35, 0.8)',
                        }}
                        placeholder={`Reason ${index + 1}`}
                      />
                      {formData.whyLoveIt.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayItem("whyLoveIt", index)}
                          className="p-3 rounded-xl hover:bg-[#1A1A1A] transition-colors"
                        >
                          <X className="w-5 h-5 text-[#D4AF37]" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayItem("whyLoveIt")}
                    className="flex items-center gap-2 text-[#D4AF37] hover:text-[#B89326] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="text-sm">Add Reason</span>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl text-white"
                  style={{
                    background: 'linear-gradient(135deg, #D4AF37 0%, #B89326 100%)',
                    boxShadow: '0 8px 32px rgba(212, 175, 55, 0.3)',
                    fontWeight: 500
                  }}
                >
                  Add Product
                </motion.button>
              </div>
            </div>
          </form>

          {/* Success Message */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6 p-4 rounded-xl text-center text-white"
              style={{
                background: 'linear-gradient(135deg, #D4AF37 0%, #B89326 100%)',
              }}
            >
              Product added successfully! ✨
            </motion.div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
