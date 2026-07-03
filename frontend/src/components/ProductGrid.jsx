import React, { useEffect, useState } from "react";
import { ShoppingCart, Info } from "lucide-react";

export default function ProductGrid({ activeCategory, setActiveCategory }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = ["All", "Mysore Sweets", "Festival Specials", "Gift Boxes"];

  useEffect(() => {
    fetchProducts();
  }, [activeCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = "/api/products";
      if (activeCategory !== "All") {
        url += `?category=${encodeURIComponent(activeCategory)}`;
      }
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please check if the server is running.");
    } finally {
      setLoading(false);
    }
  };

  // Helper to determine the correct unit suffix based on name/category
  const getUnitSuffix = (product) => {
    const name = product.name.toLowerCase();
    const category = product.category.toLowerCase();
    if (name.includes("box") || category.includes("box") || name.includes("gift")) {
      return "₹ / Box";
    }
    if (name.includes("piece") || name.includes("pack")) {
      return "₹ / Piece";
    }
    return "₹ / Kg";
  };

  return (
    <section id="products-section" className="w-full py-16 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-24">
      
      {/* Catalog Title */}
      <div className="text-center mb-12">
        <h2 className="font-cinzel text-3xl md:text-4xl font-bold tracking-widest text-[#DDB743]">
          OUR HANDCRAFTED SWEETS
        </h2>
        <div className="w-24 h-0.5 bg-[#DDB743] mx-auto mt-3 mb-4"></div>
        <p className="font-serif text-[#F4EFE3]/80 max-w-xl mx-auto text-sm md:text-base">
          Experience pure heritage and authentic taste, hand-selected from our traditional sweet kitchens.
        </p>
      </div>

      {/* Category Navigation Bar */}
      <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`font-serif px-6 py-2 rounded-full border text-xs md:text-sm tracking-wider uppercase transition-all duration-300 ${
              activeCategory === category
                ? "bg-[#DDB743] border-[#DDB743] text-[#3C0A3B] font-bold shadow-md"
                : "border-[#DDB743]/30 text-[#F4EFE3]/80 hover:border-[#DDB743] hover:text-white bg-[#3C0A3B]/40"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-[#DDB743] border-t-transparent rounded-full animate-spin"></div>
          <span className="font-serif text-sm tracking-widest text-[#EADBB6]">Loading sweets catalog...</span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-[#3C0A3B]/80 border border-red-500/50 rounded-2xl p-6 text-center max-w-lg mx-auto py-12">
          <Info className="mx-auto text-red-500 mb-3" size={32} />
          <h3 className="font-cinzel text-lg font-bold text-red-400 mb-2">Connection Error</h3>
          <p className="font-serif text-sm text-[#F4EFE3]/70 mb-4">{error}</p>
          <button
            onClick={fetchProducts}
            className="font-serif px-6 py-2 rounded-full bg-red-500/20 border border-red-500/50 text-red-300 hover:bg-red-500/30 text-xs tracking-wider uppercase transition-colors"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && products.length === 0 && (
        <div className="text-center py-20">
          <p className="font-serif text-lg text-[#EADBB6]/80">No products found in this category.</p>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#3C0A3B]/50 backdrop-blur-sm border border-[#DDB743]/20 rounded-2xl p-4 overflow-hidden relative flex flex-col justify-between gold-glow-hover"
            >
              
              {/* Product Image Frame */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#3C0A3B]/90 relative border border-[#DDB743]/10 mb-4">
                <img
                  src={product.image_url}
                  alt={product.name}
                  onError={(e) => {
                    // Fallback to our premium generated sweet box image
                    e.target.src = "/sweet_box.png";
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                
                {/* Category Badge overlay */}
                <span className="absolute top-2.5 right-2.5 bg-[#3C0A3B]/80 backdrop-blur-md border border-[#DDB743]/30 rounded-full px-3 py-1 text-[10px] tracking-widest text-[#DDB743] font-serif uppercase">
                  {product.category}
                </span>
              </div>

              {/* Product Content */}
              <div className="flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Title (Mapped to 'name') */}
                  <h3 className="font-cinzel text-lg font-bold text-white tracking-wide leading-tight">
                    {product.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="font-serif text-xs md:text-sm text-[#F4EFE3]/70 line-clamp-3 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Price (Mapped to 'price') & CTA Action */}
                <div className="flex items-center justify-between pt-2 border-t border-[#DDB743]/10">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#EADBB6]/60 font-serif tracking-widest uppercase">Price</span>
                    <span className="font-serif text-lg font-bold text-[#DDB743]">
                      ₹ {parseFloat(product.price).toFixed(2)}
                      <span className="text-xs text-[#EADBB6]/80 font-normal ml-1">
                        {getUnitSuffix(product).replace("₹ ", "")}
                      </span>
                    </span>
                  </div>

                  <button
                    className="gold-button-gradient p-2.5 rounded-full text-[#3C0A3B] shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
                    title="Add to Cart"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingCart size={16} strokeWidth={2.5} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </section>
  );
}
