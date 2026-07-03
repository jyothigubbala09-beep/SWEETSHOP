import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Trash2, Heart, Mail } from "lucide-react";

export default function WishlistPage({ addToCart, wishlist = [], toggleWishlist, customerEmail, setCustomerEmail, t }) {
  const [emailInput, setEmailInput] = useState(customerEmail || "");
  const [syncMessage, setSyncMessage] = useState("");
  const [dbWishlist, setDbWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // Maintain selected weight options per product ID
  const [selectedWeights, setSelectedWeights] = useState({});

  useEffect(() => {
    if (customerEmail) {
      fetchDbWishlist(customerEmail);
    }
  }, [customerEmail, wishlist]);

  const fetchDbWishlist = async (email) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/wishlist?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const data = await res.json();
        setDbWishlist(data);
      }
    } catch (err) {
      console.error("Failed to fetch database wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSyncEmailSubmit = async (e) => {
    e.preventDefault();
    if (!emailInput) return;
    setCustomerEmail(emailInput);
    localStorage.setItem("customerEmail", emailInput);
    setSyncMessage("Wishlist synced successfully!");
    
    // Sync all current local wishlist items to the DB
    try {
      for (const prodId of wishlist) {
        await fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: emailInput, productId: prodId })
        });
      }
      fetchDbWishlist(emailInput);
    } catch (err) {
      console.error("Failed to sync wishlist items to DB:", err);
    }
    
    setTimeout(() => setSyncMessage(""), 3000);
  };

  // Determine which items to display
  const [allProducts, setAllProducts] = useState([]);
  
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          setAllProducts(data);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    };
    fetchAllProducts();
  }, []);

  const displayedProducts = customerEmail 
    ? dbWishlist 
    : allProducts.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-[#3C0A3B] text-white">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"50\" height=\"50\" viewBox=\"0 0 50 50\" xmlns=\"http://www.w3.org/2000/svg%3E%3Cpath d=\"M24 14h2v10h10v2H26v10h-2V26H14v-2h10V14z\" fill=\"%23DDB743\" fill-opacity=\"0.02\" fill-rule=\"evenodd\"/%3E%3C/svg%3E')" }}></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-10 text-left">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-[#DDB743]/15 pb-6">
          <div className="space-y-2">
            <Link 
              to="/" 
              className="inline-flex items-center space-x-1.5 text-[#DDB743] hover:text-[#F4EFE3] text-sm font-serif transition-colors mb-2"
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
            <h1 className="font-cinzel text-3xl md:text-5xl font-bold tracking-widest text-white">
              MY WISHLIST
            </h1>
            <p className="font-serif text-[#F4EFE3]/70 text-xs md:text-sm">
              Your favorite traditional sweets, saved for your next celebration.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-[#DDB743] bg-[#DDB743]/10 border border-[#DDB743]/30 rounded-2xl px-4 py-2">
            <Heart className="fill-[#DDB743] animate-pulse" size={16} />
            <span className="font-serif text-xs font-bold tracking-widest uppercase">Saved Sweets</span>
          </div>
        </div>

        {/* Database Sync Form */}
        <div className="bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-6 mb-8 max-w-2xl">
          <div className="flex items-start space-x-3 mb-4">
            <Mail className="text-[#DDB743] shrink-0 mt-0.5" size={18} />
            <div>
              <h3 className="font-cinzel text-xs font-bold text-white tracking-wider uppercase">Sync Wishlist Across Devices</h3>
              <p className="font-serif text-xs text-[#F4EFE3]/60 mt-0.5">
                Enter your email address below to securely save and access your favorite sweets on any browser.
              </p>
            </div>
          </div>
          
          <form onSubmit={handleSyncEmailSubmit} className="flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              required
              value={emailInput}
              onChange={e => setEmailInput(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-grow bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-xl p-3 text-white text-xs focus:border-[#DDB743] focus:outline-none placeholder:text-gray-500 font-serif"
            />
            <button type="submit" className="gold-button-gradient text-[#3C0A3B] px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs font-serif active:scale-95 transition-transform shrink-0">
              Save & Sync
            </button>
          </form>

          {syncMessage && <p className="text-green-400 font-serif text-xs mt-3">✅ {syncMessage}</p>}
        </div>

        {/* Wishlist Items Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-10 h-10 border-4 border-[#DDB743] border-t-transparent rounded-full animate-spin"></div>
            <span className="font-serif text-xs tracking-widest text-[#EADBB6]">Syncing with database...</span>
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#2C052B]/20 border border-[#DDB743]/10 rounded-3xl">
            <Heart size={40} className="mx-auto text-[#DDB743]/20 mb-3" />
            <p className="font-serif text-sm text-[#F4EFE3]/50">Your wishlist is empty.</p>
            <Link to="/products" className="inline-block mt-4 text-[#DDB743] hover:underline font-serif text-xs uppercase tracking-widest">
              Browse Sweet Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {displayedProducts.map((product) => {
              const isOutOfStock = product.stock === 0 || !product.is_available;
              
              const selectedWeight = selectedWeights[product.id] || 1000;
              let displayedPrice;
              if (selectedWeight === 250) {
                displayedPrice = product.price_250g !== null && product.price_250g !== undefined ? Number(product.price_250g) : Number(product.price) * 0.25;
              } else if (selectedWeight === 500) {
                displayedPrice = product.price_500g !== null && product.price_500g !== undefined ? Number(product.price_500g) : Number(product.price) * 0.50;
              } else if (selectedWeight === 750) {
                displayedPrice = product.price_750g !== null && product.price_750g !== undefined ? Number(product.price_750g) : Number(product.price) * 0.75;
              } else {
                displayedPrice = product.price_1000g !== null && product.price_1000g !== undefined ? Number(product.price_1000g) : Number(product.price);
              }

              return (
                <div
                  key={product.id}
                  className="bg-[#2C052B]/40 backdrop-blur-sm border border-[#DDB743]/20 rounded-3xl p-6 overflow-hidden flex flex-col justify-between hover:border-[#DDB743]/40 transition-all duration-300 gold-glow-hover relative"
                >
                  {/* Remove Button overlay */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-6 left-6 z-20 bg-[#3C0A3B]/80 hover:bg-red-600 hover:text-white text-red-400 border border-red-500/30 p-2 rounded-full transition-colors duration-200 cursor-pointer"
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={14} />
                  </button>

                  {/* Product Image Frame */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#3C0A3B]/80 relative border border-[#DDB743]/10 mb-6">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      onError={(e) => {
                        e.target.src = "/sweet_box.png";
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Category Badge overlay */}
                    <span className="absolute top-2.5 right-2.5 bg-[#3C0A3B]/95 border border-[#DDB743]/30 rounded-full px-3 py-1 text-[10px] tracking-widest text-[#DDB743] font-serif uppercase">
                      {product.category}
                    </span>

                    {isOutOfStock && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex items-center justify-center">
                        <span className="bg-red-600 text-white font-cinzel font-bold text-xs tracking-widest uppercase px-4 py-1.5 rounded-lg border border-red-500">
                          {t("outOfStock")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-cinzel text-lg font-bold text-white tracking-wide leading-tight">
                        {product.name}
                      </h3>
                      <p className="font-serif text-xs md:text-sm text-[#F4EFE3]/70 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Weight Selector */}
                    <div className="flex items-center justify-between gap-4 bg-[#3C0A3B]/40 border border-[#DDB743]/10 p-2 rounded-xl">
                      <span className="text-[10px] text-[#EADBB6]/60 font-serif tracking-widest uppercase">Weight:</span>
                      <select
                        value={selectedWeight}
                        onChange={(e) => {
                          const w = Number(e.target.value);
                          setSelectedWeights(prev => ({ ...prev, [product.id]: w }));
                        }}
                        className="bg-[#2C052B] border border-[#DDB743]/30 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-[#DDB743] cursor-pointer"
                      >
                        <option value={250}>250g</option>
                        <option value={500}>500g</option>
                        <option value={750}>750g</option>
                        <option value={1000}>1000g</option>
                      </select>
                    </div>

                    {/* Price & CTA Action */}
                    <div className="flex items-center justify-between pt-3 border-t border-[#DDB743]/10 mt-2">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-[#EADBB6]/50 font-serif tracking-widest uppercase">{t("priceLabel")}</span>
                        <span className="font-serif text-lg font-bold text-[#DDB743]">
                          ₹ {displayedPrice.toFixed(2)}
                          <span className="text-xs text-[#EADBB6]/80 font-normal ml-1">
                            ({selectedWeight}g)
                          </span>
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          if (isOutOfStock) return;
                          if (addToCart) {
                            addToCart({
                              ...product,
                              selectedWeight,
                              adjustedPrice: displayedPrice
                            });
                          }
                        }}
                        disabled={isOutOfStock}
                        className={`p-2.5 rounded-full shadow-sm transition-all duration-200 ${
                          isOutOfStock 
                            ? "bg-gray-700/50 text-gray-500 cursor-not-allowed border border-gray-600" 
                            : "gold-button-gradient text-[#3C0A3B] hover:scale-110 active:scale-95"
                        }`}
                        title={isOutOfStock ? t("outOfStock") : t("addToCart")}
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingCart size={16} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
