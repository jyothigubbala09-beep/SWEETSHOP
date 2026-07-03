import React, { useState, useEffect } from "react";
import { ShoppingCart, Info, ArrowLeft, Heart, Sparkles, Clock } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function ProductsPage({ 
  addToCart, 
  toggleWishlist, 
  wishlist = [],
  activeCategory = "All",
  setActiveCategory,
  searchQuery = "",
  t
}) {
  const { productId } = useParams();
  const [highlightedProductId, setHighlightedProductId] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Maintain selected weight options per product ID
  const [selectedWeights, setSelectedWeights] = useState({});

  // Categories displayed in the filter bar
  const categoriesList = [
    { label: t("all"), value: "All" },
    { label: t("mysoreSweets"), value: "Mysore Sweets" },
    { label: t("specialOrders"), value: "Special Orders" },
    { label: t("giftBoxes"), value: "Gift Boxes" }
  ];

  // Map user-facing categories to database categories
  const getDatabaseCategoryName = (category) => {
    if (category === "Special Orders") {
      return "Festival Specials"; // Maps "Special Orders" to database category
    }
    return category;
  };

  useEffect(() => {
    fetchProducts();
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    if (productId && products.length > 0) {
      setHighlightedProductId(productId);
      
      const timer = setTimeout(() => {
        const element = document.getElementById(`product-card-${productId}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 300);

      const resetTimer = setTimeout(() => {
        setHighlightedProductId(null);
      }, 3000);

      return () => {
        clearTimeout(timer);
        clearTimeout(resetTimer);
      };
    }
  }, [productId, products]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = "/api/products?";
      const dbCat = getDatabaseCategoryName(activeCategory);
      const params = [];
      if (dbCat && dbCat !== "All") {
        params.push(`category=${encodeURIComponent(dbCat)}`);
      }
      if (searchQuery) {
        params.push(`search=${encodeURIComponent(searchQuery)}`);
      }
      url += params.join("&");
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products from database. Please check if the server is running.");
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen bg-[#3C0A3B] text-white">
      {/* Dynamic Background pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"50\" height=\"50\" viewBox=\"0 0 50 50\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M24 14h2v10h10v2H26v10h-2V26H14v-2h10V14z\" fill=\"%23DDB743\" fill-opacity=\"0.02\" fill-rule=\"evenodd\"/%3E%3C/svg%3E')" }}></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-10">
        
        {/* Back Link & Header */}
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
              {t("brandName")}
            </h1>
            <p className="font-serif text-[#F4EFE3]/70 text-xs md:text-sm">
              {t("tagline")}
            </p>
          </div>

          {/* Sparkles Icon Decor */}
          <div className="hidden md:flex items-center space-x-2 text-[#DDB743] bg-[#DDB743]/10 border border-[#DDB743]/30 rounded-2xl px-4 py-2">
            <Sparkles size={16} className="animate-spin-slow" />
            <span className="font-serif text-xs font-semibold tracking-widest uppercase">{t("pureGhee")}</span>
          </div>
        </div>

        {/* Category Selection Filter Bar */}
        <div className="flex flex-wrap items-center justify-start gap-3 mb-10 bg-[#2C052B]/40 border border-[#DDB743]/10 p-3 rounded-2xl">
          <span className="font-serif text-xs text-[#EADBB6]/60 tracking-wider uppercase px-2">{t("filterCatalog")}</span>
          {categoriesList.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`font-serif px-6 py-2 rounded-full border text-xs md:text-sm tracking-wider uppercase transition-all duration-300 ${
                activeCategory === cat.value
                  ? "bg-[#DDB743] border-[#DDB743] text-[#3C0A3B] font-bold shadow-md"
                  : "border-[#DDB743]/20 text-[#F4EFE3]/80 hover:border-[#DDB743] hover:text-white bg-[#3C0A3B]/60"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-4 border-[#DDB743] border-t-transparent rounded-full animate-spin"></div>
            <span className="font-serif text-xs tracking-widest text-[#EADBB6]">Accessing database products...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-[#2C052B]/60 border border-red-500/50 rounded-2xl p-8 text-center max-w-lg mx-auto py-16">
            <Info className="mx-auto text-red-500 mb-3" size={36} />
            <h3 className="font-cinzel text-lg font-bold text-red-400 mb-2">Database Connection Failed</h3>
            <p className="font-serif text-sm text-[#F4EFE3]/70 mb-6">{error}</p>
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
          <div className="text-center py-32">
            <p className="font-serif text-lg text-[#EADBB6]/80">No products found.</p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {products.map((product) => {
              const isOutOfStock = product.stock === 0 || !product.is_available;
              
              // Dumroot Special restricts Saturday after 12:00 PM
              const isDumroot = product.name.toLowerCase().includes("dumroot") || product.id === "prod-dumroot-special";
              
              // Date checks
              const now = new Date();
              const isSaturday = now.getDay() === 6;
              const isAfter12PM = now.getHours() >= 12;
              const canOrderDumroot = isSaturday && isAfter12PM;
              const dumrootOrderDisabled = isDumroot && !canOrderDumroot;

              const isButtonDisabled = isOutOfStock || dumrootOrderDisabled;

              // Pricing calculation by weight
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
                  id={`product-card-${product.id}`}
                  className={`bg-[#2C052B]/40 backdrop-blur-sm border rounded-3xl p-6 overflow-hidden relative flex flex-col justify-between transition-all duration-500 ${
                    product.id === highlightedProductId
                      ? "border-[#DDB743] shadow-[0_0_25px_rgba(221,183,67,0.5)] ring-2 ring-[#DDB743] scale-[1.02] bg-[#2C052B]/80"
                      : "border-[#DDB743]/20 hover:border-[#DDB743]/40 gold-glow-hover"
                  }`}
                >
                  
                  {/* Wishlist toggle button overlay */}
                  <button
                    onClick={() => toggleWishlist && toggleWishlist(product.id)}
                    className="absolute top-6 left-6 z-20 bg-[#3C0A3B]/85 hover:bg-[#3C0A3B] border border-[#DDB743]/30 p-2 rounded-full transition-transform duration-200 hover:scale-110 active:scale-95 text-white cursor-pointer"
                    title={wishlist.includes(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    aria-label={`Toggle wishlist for ${product.name}`}
                  >
                    <Heart 
                      size={14} 
                      className={wishlist.includes(product.id) ? "fill-[#DDB743] text-[#DDB743]" : "text-white"} 
                    />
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

                    {!isOutOfStock && dumrootOrderDisabled && (
                      <div className="absolute inset-0 bg-black/75 backdrop-blur-[1px] flex flex-col items-center justify-center p-3 text-center">
                        <Clock size={20} className="text-red-400 mb-1" />
                        <span className="text-[10px] text-red-300 font-bold uppercase tracking-wider bg-red-950/40 border border-red-800 rounded px-2 py-1">
                          Saturday Special Only
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Content */}
                  <div className="flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-cinzel text-lg font-bold text-white tracking-wide leading-tight">
                        {product.name}
                      </h3>
                      
                      {/* Dumroot Schedule alert message */}
                      {isDumroot && (
                        <p className="text-[10px] text-amber-300 font-serif bg-amber-950/20 border border-amber-500/20 p-2 rounded-xl flex items-center space-x-1.5">
                          <Clock size={12} className="shrink-0 animate-pulse text-[#DDB743]" />
                          <span>{t("dumrootTimeMessage")}</span>
                        </p>
                      )}

                      <p className="font-serif text-xs md:text-sm text-[#F4EFE3]/70 line-clamp-3 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Weight Dropdown Option Selector */}
                    <div className="flex items-center justify-between gap-4 bg-[#3C0A3B]/40 border border-[#DDB743]/10 p-2 rounded-xl">
                      <span className="text-[10px] text-[#EADBB6]/60 font-serif tracking-widest uppercase">Select Weight:</span>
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
                          if (isButtonDisabled) return;
                          if (isDumroot && !canOrderDumroot) {
                            alert(t("dumrootScheduleError"));
                            return;
                          }
                          if (addToCart) {
                            addToCart({
                              ...product,
                              selectedWeight: selectedWeight,
                              adjustedPrice: displayedPrice
                            });
                          }
                        }}
                        disabled={isButtonDisabled}
                        className={`p-2.5 rounded-full shadow-sm transition-all duration-200 ${
                          isButtonDisabled 
                            ? "bg-gray-700/50 text-gray-500 cursor-not-allowed border border-gray-600" 
                            : "gold-button-gradient text-[#3C0A3B] hover:scale-110 active:scale-95"
                        }`}
                        title={isOutOfStock ? t("outOfStock") : dumrootOrderDisabled ? t("dumrootScheduleError") : t("addToCart")}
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
