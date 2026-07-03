import React, { useState, useEffect } from "react";
import { ArrowRight, Sparkles, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function FeaturedProducts({ toggleWishlist, wishlist = [] }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("Failed to load products");
        const data = await response.json();
        // Limit to 6-8 products
        setProducts(data.slice(0, 8));
      } catch (err) {
        console.error("Error fetching featured products:", err);
        setError("Could not load featured sweets.");
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  // Helper to determine unit suffix dynamically
  const getUnitSuffix = (product) => {
    const name = product.name.toLowerCase();
    const category = product.category.toLowerCase();
    if (name.includes("box") || category.includes("box") || name.includes("gift")) {
      return "/ Box";
    }
    if (name.includes("piece") || name.includes("pack")) {
      return "/ Piece";
    }
    return "/ Kg";
  };

  if (loading) {
    return (
      <div className="py-16 text-center">
        <div className="w-8 h-8 border-4 border-[#DDB743] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="font-serif text-xs text-[#EADBB6]/70 uppercase tracking-widest">Loading Featured Sweets...</p>
      </div>
    );
  }

  if (error || products.length === 0) {
    return null; // Gracefully hide section if API fails or is empty
  }

  return (
    <section className="w-full py-16 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-24 border-t border-[#DDB743]/10">
      
      {/* Section Header */}
      <div className="text-center mb-12 space-y-2">
        <div className="inline-flex items-center space-x-2 text-[#DDB743]">
          <Sparkles size={14} className="animate-pulse" />
          <span className="font-serif text-xs font-semibold tracking-widest uppercase">ROYAL CATALOG HIGHLIGHTS</span>
        </div>
        <h2 className="font-cinzel text-3xl font-bold tracking-widest text-white uppercase">
          Featured Sweets
        </h2>
        <div className="w-16 h-0.5 bg-[#DDB743] mx-auto mt-3"></div>
      </div>

      {/* Responsive Grid (4 columns on desktop, 2 on tablet, 1 on mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          const isOutOfStock = product.stock === 0 || !product.is_available;
          return (
            <div
              key={product.id}
              className="bg-[#2C052B]/40 backdrop-blur-sm border border-[#DDB743]/15 rounded-2xl p-4 overflow-hidden relative flex flex-col justify-between shadow-lg hover:border-[#DDB743]/40 transition-all duration-300 gold-glow-hover text-left"
            >
              {/* Wishlist toggle button overlay */}
              <button
                onClick={() => toggleWishlist && toggleWishlist(product.id)}
                className="absolute top-6 left-6 z-20 bg-[#3C0A3B]/85 hover:bg-[#3C0A3B] border border-[#DDB743]/30 p-1.5 rounded-full transition-transform duration-200 hover:scale-110 active:scale-95 text-white cursor-pointer"
                title={wishlist.includes(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                aria-label={`Toggle wishlist for ${product.name}`}
              >
                <Heart 
                  size={12} 
                  className={wishlist.includes(product.id) ? "fill-[#DDB743] text-[#DDB743]" : "text-white"} 
                />
              </button>

              {/* Product Image */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#3C0A3B]/80 relative border border-[#DDB743]/10 mb-4">
                <img
                  src={product.image_url}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = "/sweet_box.png";
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-2.5 right-2.5 bg-[#3C0A3B]/95 border border-[#DDB743]/30 rounded-full px-2.5 py-0.5 text-[9px] tracking-widest text-[#DDB743] font-serif uppercase">
                  {product.category}
                </span>

                {isOutOfStock && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex items-center justify-center">
                    <span className="bg-red-600 text-white font-cinzel font-bold text-[10px] tracking-widest uppercase px-3 py-1.5 rounded border border-red-500">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              {/* Product Metadata */}
              <div className="flex-grow flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-cinzel text-sm font-bold text-white tracking-wide line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="font-serif text-xs text-[#F4EFE3]/70 line-clamp-2 leading-relaxed min-h-[2rem]">
                    {product.description}
                  </p>
                </div>

                {/* Price & CTA Action */}
                <div className="flex items-center justify-between pt-3 border-t border-[#DDB743]/10 mt-1">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-[#EADBB6]/50 font-serif tracking-widest uppercase">Price</span>
                    <span className="font-serif text-sm font-bold text-[#DDB743]">
                      ₹ {parseFloat(product.price).toFixed(2)}
                      <span className="text-[10px] text-[#EADBB6]/70 font-normal ml-0.5">
                        {getUnitSuffix(product)}
                      </span>
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-full border border-[#DDB743] hover:bg-[#DDB743] hover:text-[#3C0A3B] text-[#DDB743] font-serif text-[10px] font-bold tracking-wider uppercase transition-all duration-300"
                  >
                    <span>Explore</span>
                    <ArrowRight size={10} />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* View All Products Button */}
      <div className="text-center mt-12">
        <button
          onClick={() => navigate("/products")}
          className="gold-button-gradient inline-flex items-center space-x-2 px-8 py-3.5 rounded-full text-[#3C0A3B] font-serif font-bold text-xs tracking-widest uppercase shadow-md transition-transform hover:scale-105 active:scale-95 duration-200"
        >
          <span>View All Products</span>
          <ArrowRight size={14} />
        </button>
      </div>

    </section>
  );
}
