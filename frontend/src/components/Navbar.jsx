import React from "react";
import { Search, User, Heart, ShoppingBag } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar({ 
  setActiveCategory, 
  cartCount = 0, 
  wishlistCount = 0, 
  onCartClick, 
  onOrdersClick, 
  user, 
  onLogout, 
  onLoginClick,
  language,
  setLanguage,
  t,
  searchQuery,
  setSearchQuery
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuLinks = [
    { label: t("home"), link: "Home" },
    { label: t("aboutUs"), link: "About Us" },
    { label: t("products"), link: "Products" },
    { label: t("giftBoxes"), link: "Gift Boxes" },
    { label: t("specialOrders"), link: "Special Orders" },
    { label: t("gallery"), link: "Gallery" },
    { label: t("reviews"), link: "Reviews" },
    { label: t("contact"), link: "Contact" },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    if (link === "Home") {
      if (location.pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        navigate("/");
      }
    } else if (link === "About Us") {
      navigate("/#about-us");
    } else if (link === "Products") {
      if (setActiveCategory) {
        setActiveCategory("All");
      }
      navigate("/products");
    } else if (link === "Gift Boxes") {
      if (setActiveCategory) {
        setActiveCategory("Gift Boxes");
      }
      navigate("/products");
    } else if (link === "Special Orders") {
      navigate("/#dumroot-special");
    } else if (link === "Gallery") {
      navigate("/#gallery-section");
    } else if (link === "Reviews") {
      navigate("/#reviews-section");
    } else if (link === "Contact") {
      navigate("/#contact-footer");
    }
  };

  return (
    <header className="w-full bg-[#3C0A3B]/90 backdrop-blur-md border-b border-[#DDB743]/20 sticky top-0 z-50">
      
      {/* ⚠️ PROMINENT MINIMUM ORDER VALUE BANNER */}
      <div className="w-full bg-[#DDB743] text-[#3C0A3B] text-center py-2 font-serif text-xs md:text-sm font-black tracking-wider uppercase animate-pulse select-none border-b border-[#3C0A3B]/25">
        {t("minOrderBanner") || "Minimum Order Value: ₹1499"}
      </div>

      <div className="px-4 md:px-8 py-3">
        {/* Top Header Row: Logo, Brand Stack, Ribbon Badge */}
        <div className="max-w-7xl mx-auto flex justify-between items-center relative">
          
          {/* Left: Brand Logo image */}
          <div className="flex-1 flex justify-start">
            <a 
              href="#" 
              onClick={(e) => handleNavClick(e, "Home")}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png" 
                alt="Sri Manjunatha Sweets Logo" 
                className="h-10 md:h-14 w-auto object-contain"
              />
            </a>
          </div>

          {/* Center: Stacked Brand Header */}
          <div className="flex flex-col items-center text-center py-1">
            {/* Line 1: Kannada Script */}
            <span className="font-kannada text-xs md:text-sm font-semibold tracking-wider text-[#DDB743]">
              {t("kannadaBrand")}
            </span>
            {/* Line 2: English Brand Title */}
            <h1 className="font-cinzel text-lg md:text-2xl font-bold tracking-widest text-white mt-0.5">
              {t("brandName")}
            </h1>
            {/* Line 3: Small Subtitle */}
            <span className="font-serif text-[9px] md:text-xs tracking-wider text-[#EADBB6]/80 italic mt-0.5">
              {t("tagline")}
            </span>
          </div>

          {/* Right: Since 1922 and 100 Years Badges */}
          <div className="flex-1 flex justify-end items-center space-x-2 md:space-x-3">
            <img 
              src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812968/ChatGPT_Image_Jun_30_2026_03_18_10_PM_wqkzti.png" 
              alt={t("since1922")} 
              className="h-8 md:h-12 w-auto object-contain bg-white/5 rounded border border-[#DDB743]/20 p-0.5"
              title={t("since1922")}
            />
            <img 
              src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812880/ChatGPT_Image_Jun_30_2026_03_13_55_PM_whotma.png" 
              alt="100 Years Anniversary Logo" 
              className="h-8 md:h-12 w-auto object-contain bg-white/5 rounded border border-[#DDB743]/20 p-0.5"
              title="100 Years of Purity"
            />
          </div>
        </div>

        {/* Underneath Menu Row: Navigation Links & Utility Icons */}
        <div className="max-w-7xl mx-auto mt-4 pt-3 border-t border-[#DDB743]/10 flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
          {/* Empty placeholder for alignment spacing */}
          <div className="hidden md:block w-32"></div>

          {/* Centered Main Menu Links */}
          <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
            {menuLinks.map((link) => (
              <a
                key={link.link}
                href={`#${link.link.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={(e) => handleNavClick(e, link.link)}
                className="font-serif text-sm tracking-wider text-[#F4EFE3]/80 hover:text-[#DDB743] hover:underline underline-offset-8 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Side Utility Icons - Enforced on a single line and responsive */}
          <div className="flex items-center space-x-3.5 text-white flex-nowrap shrink-0 overflow-x-auto max-w-full">
            
            {/* Active Search Bar Input */}
            <div className="relative flex items-center bg-[#2C052B]/60 border border-[#DDB743]/30 rounded-full px-3 py-1 text-white shrink-0">
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (location.pathname !== "/products") {
                    navigate("/products");
                  }
                }}
                className="bg-transparent border-none text-xs text-white focus:outline-none w-24 md:w-36 placeholder-[#EADBB6]/50"
              />
              <Search size={28} className="text-[#DDB743] ml-1 shrink-0" />
            </div>

            {/* Language Switcher Dropdown */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-[#2C052B]/60 border border-[#DDB743]/30 rounded-full px-2 py-1 text-xs text-white focus:outline-none cursor-pointer shrink-0"
            >
              <option value="en" className="bg-[#3C0A3B]">EN</option>
              <option value="hi" className="bg-[#3C0A3B]">HI</option>
              <option value="kn" className="bg-[#3C0A3B]">KN</option>
            </select>
            
            <button onClick={onOrdersClick} className="hover:text-[#DDB743] transition-colors relative shrink-0" aria-label="My Orders" title={t("myOrders")}>
              <User size={28} strokeWidth={2} />
            </button>
            
            {user ? (
              <div className="flex items-center space-x-2 border-l border-[#DDB743]/20 pl-3 shrink-0">
                <span className="text-[10px] uppercase font-serif font-bold text-[#DDB743] tracking-wider max-w-[70px] truncate" title={user.name}>
                  {t("welcomeHi")}, {user.name.split(" ")[0]}
                </span>
                <button 
                  onClick={onLogout} 
                  className="text-[9px] font-bold uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors font-serif border border-red-500/30 rounded px-2 py-0.5 cursor-pointer"
                  title={t("logOut")}
                >
                  {t("logOut")}
                </button>
              </div>
            ) : (
              <button 
                onClick={onLoginClick} 
                className="text-[9px] font-bold uppercase tracking-wider text-[#DDB743] hover:text-[#EADBB6] transition-colors font-serif border border-[#DDB743]/30 rounded px-2 py-0.5 cursor-pointer shrink-0"
              >
                {t("logIn")}
              </button>
            )}

            <button 
              onClick={() => navigate("/wishlist")} 
              className="hover:text-[#DDB743] transition-colors relative shrink-0" 
              aria-label="Wishlist"
            >
              <Heart size={28} strokeWidth={2} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#DDB743] text-[#3C0A3B] text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center font-serif">
                  {wishlistCount}
                </span>
              )}
            </button>
            
            <button onClick={onCartClick} className="hover:text-[#DDB743] transition-colors relative shrink-0" aria-label="Cart">
              <ShoppingBag size={28} strokeWidth={2} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#DDB743] text-[#3C0A3B] text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center font-serif">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
