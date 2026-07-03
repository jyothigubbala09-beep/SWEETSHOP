import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductsPage from "./pages/ProductsPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import FeaturedProducts from "./components/FeaturedProducts";
import WishlistPage from "./pages/WishlistPage";
import { translations } from "./i18n.js";
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Clock, 
  Mail, 
  Star, 
  Quote, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag, 
  CheckCircle,
  Loader,
  CreditCard,
  QrCode,
  Globe,
  Wallet
} from "lucide-react";



// Helper component to watch URL hash transitions and execute smooth scrolling
function ScrollToHashElement() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const elementId = hash.replace("#", "");
      const timer = setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [hash, pathname]);

  return null;
}

// Home View Layout
function Home({ setActiveCategory, toggleWishlist, wishlist, t }) {
  const localReviews = [
    {
      id: 1,
      name: t("revName1"),
      rating: 5,
      comment: t("revComment1"),
      date: t("revDate1")
    },
    {
      id: 2,
      name: t("revName2"),
      rating: 5,
      comment: t("revComment2"),
      date: t("revDate2")
    },
    {
      id: 3,
      name: t("revName3"),
      rating: 5,
      comment: t("revComment3"),
      date: t("revDate3")
    }
  ];

  return (
    <>
      <Hero setActiveCategory={setActiveCategory} />
      
      {/* About Us Section */}
      <section id="about-us" className="w-full py-16 md:py-24 bg-[#2E052D]/40 border-t border-b border-[#DDB743]/10 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#DDB743]">
              <Sparkles size={14} />
              <span className="font-serif text-xs font-semibold tracking-widest uppercase">{t("heritage")}</span>
            </div>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold tracking-wider text-white">
              {t("heritageTitle")}
            </h2>
            <div className="w-16 h-0.5 bg-[#DDB743]"></div>
            <p className="font-serif text-sm md:text-base leading-relaxed text-[#F4EFE3]/80">
              {t("aboutPara1")}
            </p>
            <p className="font-serif text-sm md:text-base leading-relaxed text-[#F4EFE3]/80">
              {t("aboutPara2")}
            </p>
          </div>
          
          <div className="relative p-6 rounded-3xl border border-[#DDB743]/20 bg-[#3C0A3B]/50 overflow-hidden shadow-xl max-w-md mx-auto flex flex-col items-center justify-center text-center space-y-4 py-8">
            <div className="absolute inset-0 bg-cover bg-center opacity-10 filter blur-sm" style={{ backgroundImage: "url('/sweet_box.png')" }}></div>
            
            <div className="relative z-10 flex items-center justify-center space-x-4">
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812968/ChatGPT_Image_Jun_30_2026_03_18_10_PM_wqkzti.png" 
                alt="Since 1922 Heritage Logo" 
                className="h-14 w-auto object-contain bg-white/5 rounded-xl p-1.5 border border-[#DDB743]/20"
              />
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812880/ChatGPT_Image_Jun_30_2026_03_13_55_PM_whotma.png" 
                alt="100 Years Anniversary Logo" 
                className="h-14 w-auto object-contain bg-white/5 rounded-xl p-1.5 border border-[#DDB743]/20"
              />
            </div>
            
            <div className="relative z-10 space-y-1">
              <span className="font-cinzel text-[#DDB743] text-sm font-bold tracking-widest block">{t("brandName")}</span>
              <span className="font-script text-[#DDB743] text-3xl block">{t("purityBite")}</span>
              <p className="text-[10px] text-[#F4EFE3]/60 tracking-wider font-serif uppercase pt-2">
                {t("tradition100")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Highlights Section */}
      <FeaturedProducts toggleWishlist={toggleWishlist} wishlist={wishlist} />

      {/* Special Orders Section */}
      <section id="dumroot-special" className="w-full py-16 md:py-24 bg-[#2C052B] border-t border-b border-[#DDB743]/10 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#DDB743]">
              <Sparkles size={14} className="animate-bounce" />
              <span className="font-serif text-xs font-semibold tracking-widest uppercase">{t("signatureSpecial")}</span>
            </div>
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold tracking-wider text-white leading-tight">
              {t("dumrootTitle")}
            </h2>
            <div className="w-20 h-0.5 bg-[#DDB743]"></div>
            <p className="font-serif text-sm md:text-base leading-relaxed text-[#F4EFE3]/80">
              {t("dumrootPara1")}
            </p>
            <p className="font-serif text-sm md:text-base leading-relaxed text-[#F4EFE3]/80">
              {t("dumrootPara2")}
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div>
                <span className="text-xs text-[#EADBB6]/60 font-serif tracking-widest block uppercase">{t("specialPricing")}</span>
                <span className="font-serif text-2xl font-bold text-[#DDB743]">₹ 550.00 / Kg</span>
              </div>
              <a
                href="#contact-footer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact-footer")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-serif inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#DDB743] text-[#DDB743] hover:bg-[#DDB743] hover:text-[#3C0A3B] transition-colors text-xs font-bold tracking-wider uppercase"
              >
                {t("placeSpecialBtn")}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-2 rounded-3xl border border-[#DDB743]/20 bg-[#3C0A3B]/40 max-w-sm w-full overflow-hidden shadow-2xl gold-glow-hover">
              <div className="border border-[#DDB743]/30 rounded-2xl overflow-hidden aspect-video bg-[#3C0A3B]/90 relative flex items-center justify-center">
                <img
                  src="/sweet_box.png"
                  alt="Dumroot Showcase Box"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-[#3C0A3B]/40 flex flex-col items-center justify-center text-center p-4">
                  <span className="font-cinzel text-white text-lg font-bold tracking-widest bg-[#3C0A3B]/80 px-4 py-2 border border-[#DDB743]/40 rounded-lg">
                    {t("dumrootTitle")}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery-section" className="w-full py-16 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="text-center mb-12">
          <h2 className="font-cinzel text-3xl font-bold tracking-widest text-[#DDB743]">
            {t("kitchenGallery")}
          </h2>
          <div className="w-16 h-0.5 bg-[#DDB743] mx-auto mt-3"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="aspect-square rounded-2xl overflow-hidden border border-[#DDB743]/10 bg-[#3C0A3B]/60 relative group gold-glow-hover">
              <img
                src="/sweet_box.png"
                alt={`Kitchen Gallery ${idx}`}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3C0A3B] via-transparent to-transparent opacity-80"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews-section" className="w-full py-16 bg-[#2E052D]/40 border-t border-[#DDB743]/10 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="font-cinzel text-3xl font-bold tracking-widest text-[#DDB743]">
              {t("reviewsTitle")}
            </h2>
            <div className="w-16 h-0.5 bg-[#DDB743] mx-auto mt-3 mb-4"></div>
            <p className="font-serif text-[#F4EFE3]/85 max-w-lg mx-auto text-xs md:text-sm">
              {t("reviewsSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {localReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#3C0A3B]/60 border border-[#DDB743]/15 rounded-2xl p-6 relative flex flex-col justify-between space-y-4 shadow-md gold-glow-hover"
              >
                <Quote className="absolute top-4 right-4 text-[#DDB743]/10 w-12 h-12" />
                
                <div className="space-y-3 text-left">
                  <div className="flex items-center space-x-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#DDB743] text-[#DDB743]" />
                    ))}
                  </div>
                  <p className="font-serif text-sm italic text-[#F4EFE3]/80 leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-[#DDB743]/10 pt-3">
                  <span className="font-cinzel text-xs font-bold text-white tracking-wider">{rev.name}</span>
                  <span className="font-serif text-[10px] text-[#F4EFE3]/50">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// Master Layout Wrapper
function MainLayout({ 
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
  setSearchQuery,
  children 
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#DDB743]/30 selection:text-white">
      <Navbar 
        setActiveCategory={setActiveCategory} 
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        onCartClick={onCartClick}
        onOrdersClick={onOrdersClick}
        user={user}
        onLogout={onLogout}
        onLoginClick={onLoginClick}
        language={language}
        setLanguage={setLanguage}
        t={t}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <main className="flex-grow">
        {children}
      </main>
      
      {/* Contact Footer */}
      <footer id="contact-footer" className="w-full bg-[#2C052B] border-t border-[#DDB743]/15 py-12 px-4 md:px-8 text-white scroll-mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">
          
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-3">
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png" 
                alt="Sri Manjunatha Sweets Logo" 
                className="h-10 w-auto object-contain"
              />
              <span className="font-cinzel text-lg font-bold tracking-widest text-[#DDB743]">SMS</span>
            </div>
            <p className="font-serif text-xs md:text-sm text-[#F4EFE3]/70 leading-relaxed">
              Sri Manjunatha Sweets represents the timeless tradition of pure cow ghee confectionery. Handcrafting Karnataka's rich sweet heritage since 1922.
            </p>
            {/* Heritage badges inside footer */}
            <div className="flex items-center space-x-3 pt-2">
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812968/ChatGPT_Image_Jun_30_2026_03_18_10_PM_wqkzti.png" 
                alt="Since 1922 Logo" 
                className="h-8 w-auto object-contain bg-white/5 rounded p-0.5 border border-[#DDB743]/10"
              />
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812880/ChatGPT_Image_Jun_30_2026_03_13_55_PM_whotma.png" 
                alt="100 Years Anniversary Logo" 
                className="h-8 w-auto object-contain bg-white/5 rounded p-0.5 border border-[#DDB743]/10"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-cinzel text-sm font-bold tracking-wider text-[#DDB743] uppercase">Get in Touch</h4>
            <div className="space-y-2.5 font-serif text-xs md:text-sm text-[#F4EFE3]/80">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-[#DDB743] shrink-0 mt-0.5" />
                <span>K G PRAKASH TOWN, HALL CIRCLE OPP, CHIKKABALLAPUR, KARNATAKA, 562101</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-[#DDB743] shrink-0" />
                <span>9448846778</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-[#DDB743] shrink-0" />
                <span>prakasha.kg22@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-cinzel text-sm font-bold tracking-wider text-[#DDB743] uppercase">Kitchen Hours</h4>
            <div className="space-y-2.5 font-serif text-xs md:text-sm text-[#F4EFE3]/80">
              <div className="flex items-start space-x-3">
                <Clock size={16} className="text-[#DDB743] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Daily Catalog Orders</p>
                  <p className="text-xs text-[#F4EFE3]/60">9:00 AM – 9:30 PM (Mon - Sun)</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Sparkles size={16} className="text-[#DDB743] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Dumroot Special Timings</p>
                  <p className="text-xs text-[#F4EFE3]/60">Saturdays & Sundays (From 11:30 AM onwards)</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-[#DDB743]/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[#F4EFE3]/40 text-[10px] md:text-xs font-serif tracking-widest">
          <span>© 2026 Sri Manjunatha Sweets. All Rights Reserved. | <Link to="/admin" className="hover:text-[#DDB743] hover:underline font-semibold">Admin Portal</Link></span>
          <span className="text-[#DDB743]">Tradition of Purity, Taste of Heritage</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("appLanguage") || "en";
  });
  
  const t = (key) => {
    return translations[language]?.[key] || translations["en"]?.[key] || key;
  };

  useEffect(() => {
    localStorage.setItem("appLanguage", language);
  }, [language]);

  const [searchQuery, setSearchQuery] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const handleApplyCoupon = () => {
    const list = JSON.parse(localStorage.getItem("coupons") || "[]");
    const found = list.find(c => c.code === couponCode && c.active);
    if (!found) {
      alert(t("couponInvalid"));
      return;
    }
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    if (subtotal < found.minOrder) {
      alert(`Minimum order value of ₹${found.minOrder} is required for this coupon.`);
      return;
    }
    setAppliedCoupon(found);
    alert(`${t("couponApplied")} (-₹${found.value})`);
  };

  // Shopping Cart States
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  
  // My Orders State
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [trackEmail, setTrackEmail] = useState(() => {
    return localStorage.getItem("trackEmail") || "";
  });
  const [customerOrders, setCustomerOrders] = useState([]);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState("");

  // Authentication States
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authTab, setAuthTab] = useState("login"); // 'login' | 'signup' | 'otp'
  const [authForm, setAuthForm] = useState({ name: "", phone: "", email: "", password: "", otp: "" });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSuccessMessage, setAuthSuccessMessage] = useState("");
  const [pendingAction, setPendingAction] = useState(null);

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("userData");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => {
    return localStorage.getItem("userToken") || "";
  });

  const logoutCustomer = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    setUser(null);
    setToken("");
    alert("Logged out successfully.");
  };

  const handleCheckoutClick = () => {
    if (!token || !user) {
      setAuthError("");
      setAuthSuccessMessage("");
      setAuthForm({ name: "", phone: "", email: "", password: "", otp: "" });
      setAuthTab("login");
      setPendingAction(() => () => {
        setShowCheckout(true);
      });
      setShowAuthModal(true);
      alert("Please log in or create an account to place an order.");
      return;
    }
    
    // Prefill billing fields
    setCheckoutForm(prev => ({
      ...prev,
      name: user.name,
      email: user.email || "",
      phone: user.phone || ""
    }));
    setShowCheckout(true);
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccessMessage("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrPhone: authForm.email || authForm.phone, password: authForm.password })
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.unverified) {
          setAuthForm(prev => ({ ...prev, phone: data.phone_number }));
          setAuthTab("otp");
          setAuthSuccessMessage(data.message);
          return;
        }
        throw new Error(data.message || "Login failed");
      }
      localStorage.setItem("userToken", data.token);
      localStorage.setItem("userData", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setShowAuthModal(false);
      
      setCheckoutForm(prev => ({
        ...prev,
        name: data.user.name,
        email: data.user.email || "",
        phone: data.user.phone || ""
      }));

      if (pendingAction) {
        // Evaluate the callback
        pendingAction();
        setPendingAction(null);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccessMessage("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: authForm.name,
          phone_number: authForm.phone,
          email: authForm.email || undefined,
          password: authForm.password
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
      
      setAuthSuccessMessage(data.message);
      setAuthTab("otp");
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccessMessage("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone_number: authForm.phone,
          otp_code: authForm.otp
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "OTP verification failed");

      localStorage.setItem("userToken", data.token);
      localStorage.setItem("userData", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setShowAuthModal(false);
      
      setCheckoutForm(prev => ({
        ...prev,
        name: data.user.name,
        email: data.user.email || "",
        phone: data.user.phone || ""
      }));

      if (pendingAction) {
        pendingAction();
        setPendingAction(null);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Payment Method Selection State
  const [paymentMethod, setPaymentMethod] = useState("Cash"); // 'Cash' or 'Online'

  // Checkout form fields
  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // Mock Razorpay Modal States
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [razorpayOrderInfo, setRazorpayOrderInfo] = useState(null); // { orderId, amount, razorpayOrderId }
  const [razorpayPaymentMethod, setRazorpayPaymentMethod] = useState("UPI"); // UPI, Card, Net Banking, Wallet
  const [razorpaySimDetails, setRazorpaySimDetails] = useState("");

  // Wishlist State (stored as array of product IDs)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [customerEmail, setCustomerEmail] = useState(() => {
    return localStorage.getItem("customerEmail") || "";
  });

  // Load wishlist from database if email exists
  useEffect(() => {
    if (customerEmail) {
      const fetchWishlist = async () => {
        try {
          const res = await fetch(`/api/wishlist?email=${encodeURIComponent(customerEmail)}`);
          if (res.ok) {
            const data = await res.json();
            const ids = data.map(item => item.id);
            setWishlist(ids);
            localStorage.setItem("wishlist", JSON.stringify(ids));
          }
        } catch (err) {
          console.error("Failed to fetch database wishlist:", err);
        }
      };
      fetchWishlist();
    }
  }, [customerEmail]);

  // Toggle wishlist item
  const toggleWishlist = async (productId) => {
    let newWishlist;
    const isAdded = !wishlist.includes(productId);
    
    if (isAdded) {
      newWishlist = [...wishlist, productId];
    } else {
      newWishlist = wishlist.filter(id => id !== productId);
    }
    
    setWishlist(newWishlist);
    localStorage.setItem("wishlist", JSON.stringify(newWishlist));

    if (customerEmail) {
      try {
        if (isAdded) {
          await fetch("/api/wishlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: customerEmail, productId })
          });
        } else {
          await fetch("/api/wishlist", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: customerEmail, productId })
          });
        }
      } catch (err) {
        console.error("Failed to sync wishlist action to DB:", err);
      }
    }
  };

  const addToCart = (product) => {
    const isOutOfStock = product.stock === 0 || !product.is_available;
    if (isOutOfStock) {
      alert(`Sorry, '${product.name}' is currently out of stock.`);
      return;
    }

    const weight = product.selectedWeight || 1000;
    const adjustedPrice = product.adjustedPrice || Number(product.price);
    const cartItemId = `${product.id}_${weight}`;

    setCart((prev) => {
      const existing = prev.find(item => item.cartItemId === cartItemId);
      const currentQty = existing ? existing.quantity : 0;
      
      if (product.stock <= currentQty) {
        alert(`Cannot add more. Only ${product.stock} units of '${product.name}' are in stock.`);
        return prev;
      }

      if (existing) {
        return prev.map(item => 
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { 
        ...product, 
        cartItemId, 
        selectedWeight: weight, 
        price: adjustedPrice, 
        quantity: 1 
      }];
    });
    setShowCart(true); 
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, amount) => {
    setCart((prev) => 
      prev.map(item => {
        if (item.cartItemId === cartItemId) {
          const nextQty = item.quantity + amount;
          if (amount > 0 && item.stock < nextQty) {
            alert(`Cannot add more. Only ${item.stock} units of '${item.name}' are in stock.`);
            return item;
          }
          return { ...item, quantity: nextQty };
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!checkoutForm.name || !checkoutForm.email || !checkoutForm.phone || !checkoutForm.address) {
      alert("Please fill out all billing details.");
      return;
    }

    const minOrderVal = Number(localStorage.getItem("minOrderValue")) || 1499;
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    if (subtotal < minOrderVal) {
      alert(`${t("minOrderMsg")} (Current: ₹${subtotal.toFixed(2)})`);
      return;
    }

    let finalPrice = subtotal;
    if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
      finalPrice = Math.max(0, subtotal - appliedCoupon.value);
    }

    const orderData = {
      customer: {
        name: checkoutForm.name,
        email: checkoutForm.email,
        phone: checkoutForm.phone,
        address: checkoutForm.address
      },
      items: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        price: Number(item.price),
        weight: item.selectedWeight || 1000
      })),
      totalPrice: finalPrice,
      paymentMethod: paymentMethod
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Checkout failed");
      }
      const data = await res.json();

      if (paymentMethod === "Online") {
        setRazorpayOrderInfo({
          orderId: data.orderId,
          amount: data.totalPrice,
          razorpayOrderId: data.razorpayOrderId
        });
        setRazorpaySimDetails("");
        setShowRazorpayModal(true);
      } else {
        setConfirmedOrder({
          orderId: data.orderId,
          totalAmount: data.totalPrice,
          customerName: checkoutForm.name
        });
        clearCart();
        setCheckoutForm({ name: "", email: "", phone: "", address: "" });
        setAppliedCoupon(null);
        setCouponCode("");
        setShowCheckout(false);
        setShowCart(false);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const verifyOnlinePayment = async (status) => {
    if (!razorpayOrderInfo) return;

    try {
      const res = await fetch("/api/orders/razorpay-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: razorpayOrderInfo.orderId,
          paymentMethod: razorpayPaymentMethod,
          razorpayPaymentId: status === "success" ? `pay_rzp_${Math.random().toString(36).substring(2, 10).toUpperCase()}` : null,
          status: status
        })
      });

      await res.json();

      if (status === "success") {
        setConfirmedOrder({
          orderId: razorpayOrderInfo.orderId,
          totalAmount: razorpayOrderInfo.amount,
          customerName: checkoutForm.name
        });
        clearCart();
        setCheckoutForm({ name: "", email: "", phone: "", address: "" });
        setAppliedCoupon(null);
        setCouponCode("");
        setShowCheckout(false);
        setShowCart(false);
      } else {
        alert(`Payment Failed or Cancelled. Order saved under status 'Pending'. You can retry payment in the 'Track Orders' panel.`);
        setShowCheckout(false);
        setShowCart(false);
      }
      setShowRazorpayModal(false);
      setRazorpayOrderInfo(null);
    } catch (err) {
      alert("Verification connection error: " + err.message);
    }
  };

  const handleTrackOrders = async (e) => {
    e.preventDefault();
    if (!trackEmail) return;
    setTrackingLoading(true);
    setTrackingError("");
    try {
      const res = await fetch(`/api/orders/customer?email=${encodeURIComponent(trackEmail)}`);
      if (!res.ok) throw new Error("Connection failed");
      const data = await res.json();
      setCustomerOrders(data);
      if (data.length === 0) {
        setTrackingError("No orders found for this email address.");
      }
    } catch (err) {
      setTrackingError(err.message || "Query failed");
      setCustomerOrders([]);
    } finally {
      setTrackingLoading(false);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  return (
    <BrowserRouter>
      <ScrollToHashElement />
      
      <Routes>
        <Route 
          path="/" 
          element={
            <MainLayout 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory}
              cartCount={cartCount}
              wishlistCount={wishlist.length}
              onCartClick={() => setShowCart(true)}
              onOrdersClick={() => {
                setTrackEmail("");
                setCustomerOrders([]);
                setTrackingError("");
                setShowOrdersModal(true);
              }}
              user={user}
              onLogout={logoutCustomer}
              onLoginClick={() => {
                setAuthError("");
                setAuthSuccessMessage("");
                setAuthForm({ name: "", phone: "", email: "", password: "", otp: "" });
                setAuthTab("login");
                setShowAuthModal(true);
              }}
              language={language}
              setLanguage={setLanguage}
              t={t}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            >
              <Home setActiveCategory={setActiveCategory} toggleWishlist={toggleWishlist} wishlist={wishlist} t={t} />
            </MainLayout>
          } 
        />
        
        <Route 
          path="/products" 
          element={
            <MainLayout 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory}
              cartCount={cartCount}
              wishlistCount={wishlist.length}
              onCartClick={() => setShowCart(true)}
              onOrdersClick={() => {
                setTrackEmail("");
                setCustomerOrders([]);
                setTrackingError("");
                setShowOrdersModal(true);
              }}
              user={user}
              onLogout={logoutCustomer}
              onLoginClick={() => {
                setAuthError("");
                setAuthSuccessMessage("");
                setAuthForm({ name: "", phone: "", email: "", password: "", otp: "" });
                setAuthTab("login");
                setShowAuthModal(true);
              }}
              language={language}
              setLanguage={setLanguage}
              t={t}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            >
              <ProductsPage 
                addToCart={addToCart} 
                toggleWishlist={toggleWishlist} 
                wishlist={wishlist} 
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                searchQuery={searchQuery}
                t={t}
              />
            </MainLayout>
          } 
        />

        <Route 
          path="/products/:productId" 
          element={
            <MainLayout 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory}
              cartCount={cartCount}
              wishlistCount={wishlist.length}
              onCartClick={() => setShowCart(true)}
              onOrdersClick={() => {
                setTrackEmail("");
                setCustomerOrders([]);
                setTrackingError("");
                setShowOrdersModal(true);
              }}
              user={user}
              onLogout={logoutCustomer}
              onLoginClick={() => {
                setAuthError("");
                setAuthSuccessMessage("");
                setAuthForm({ name: "", phone: "", email: "", password: "", otp: "" });
                setAuthTab("login");
                setShowAuthModal(true);
              }}
              language={language}
              setLanguage={setLanguage}
              t={t}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            >
              <ProductsPage 
                addToCart={addToCart} 
                toggleWishlist={toggleWishlist} 
                wishlist={wishlist} 
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                searchQuery={searchQuery}
                t={t}
              />
            </MainLayout>
          } 
        />

        <Route 
          path="/wishlist" 
          element={
            <MainLayout 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory}
              cartCount={cartCount}
              wishlistCount={wishlist.length}
              onCartClick={() => setShowCart(true)}
              onOrdersClick={() => {
                setTrackEmail("");
                setCustomerOrders([]);
                setTrackingError("");
                setShowOrdersModal(true);
              }}
              user={user}
              onLogout={logoutCustomer}
              onLoginClick={() => {
                setAuthError("");
                setAuthSuccessMessage("");
                setAuthForm({ name: "", phone: "", email: "", password: "", otp: "" });
                setAuthTab("login");
                setShowAuthModal(true);
              }}
              language={language}
              setLanguage={setLanguage}
              t={t}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            >
              <WishlistPage 
                addToCart={addToCart} 
                wishlist={wishlist} 
                toggleWishlist={toggleWishlist} 
                customerEmail={customerEmail}
                setCustomerEmail={setCustomerEmail}
                t={t}
              />
            </MainLayout>
          } 
        />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/login" element={<AdminLogin />} />
      </Routes>

      {/* 🛒 SHOPPING CART SLIDE DRAWER */}
      {showCart && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-[#3C0A3B] border-l border-[#DDB743]/30 h-full p-6 flex flex-col justify-between shadow-2xl relative text-left">
            <div>
              <div className="flex justify-between items-center border-b border-[#DDB743]/20 pb-4 mb-4">
                <div className="flex items-center space-x-2 text-[#DDB743]">
                  <ShoppingBag size={18} />
                  <h3 className="font-cinzel text-base font-bold tracking-widest uppercase">Your Sweet Cart</h3>
                </div>
                <button onClick={() => setShowCart(false)} className="p-1 rounded-full border border-[#DDB743]/20 text-[#F4EFE3] hover:text-[#DDB743]">
                  <X size={16} />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-20 font-serif text-sm text-[#F4EFE3]/50">
                  <p>{t("cartEmpty")}</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.cartItemId} className="flex items-center justify-between bg-[#2C052B]/40 border border-[#DDB743]/10 p-3 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={item.image_url} 
                          alt={item.name}
                          onError={e => e.target.src = "/sweet_box.png"}
                          className="w-12 h-12 object-cover rounded-lg border border-[#DDB743]/20"
                        />
                        <div>
                          <h4 className="font-serif text-xs font-bold text-white max-w-[150px] line-clamp-1">
                            {item.name} ({item.selectedWeight}g)
                          </h4>
                          <span className="font-serif text-[10px] text-[#DDB743]">₹ {parseFloat(item.price).toFixed(2)}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2 border border-[#DDB743]/30 rounded-lg p-1 bg-[#3C0A3B]/60 text-xs">
                          <button onClick={() => updateQuantity(item.cartItemId, -1)} className="text-[#DDB743] hover:text-white hover:scale-115 transition-transform p-0.5 cursor-pointer"><Minus size={10} /></button>
                          <span className="font-bold text-white w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.cartItemId, 1)} className="text-[#DDB743] hover:text-white hover:scale-115 transition-transform p-0.5 cursor-pointer"><Plus size={10} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.cartItemId)} className="text-red-400 hover:text-red-300 transition-colors p-1 cursor-pointer" title="Remove sweet item">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#DDB743]/20 pt-4 space-y-4">
                <div className="flex justify-between items-center font-serif text-sm">
                  <span className="text-[#EADBB6]/80 uppercase tracking-widest text-xs">Total Subtotal</span>
                  <span className="text-lg font-bold text-[#DDB743]">₹ {cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={clearCart} className="border border-red-500/30 text-red-400 hover:bg-red-500/10 py-2.5 rounded-full font-serif text-xs uppercase transition-colors">
                    Clear Cart
                  </button>
                  <button onClick={handleCheckoutClick} className="gold-button-gradient text-[#3C0A3B] font-bold py-2.5 rounded-full font-serif text-xs uppercase tracking-wider">
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 📝 SECURE CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#3C0A3B] border border-[#DDB743]/35 rounded-3xl p-6 max-w-md w-full relative shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowCheckout(false)} className="absolute top-4 right-4 p-1 rounded-full border border-[#DDB743]/20 text-[#F4EFE3] hover:text-[#DDB743]">
              <X size={16} />
            </button>

            <div className="text-center mb-5">
              <span className="font-kannada text-xs font-semibold text-[#DDB743] block">ಶ್ರೀ ಮಂಜುನಾಥ ಸ್ವೀಟ್ಸ್</span>
              <h3 className="font-cinzel text-lg font-bold text-white tracking-widest uppercase mt-0.5">Billing Information</h3>
              <div className="w-12 h-0.5 bg-[#DDB743] mx-auto mt-2"></div>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-4 font-serif text-xs">
              <div className="space-y-1">
                <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Full Name</label>
                <input 
                  type="text" required value={checkoutForm.name}
                  onChange={e => setCheckoutForm({...checkoutForm, name: e.target.value})}
                  className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                  placeholder="Ramesh Kumar"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Email Address</label>
                <input 
                  type="email" required value={checkoutForm.email}
                  onChange={e => setCheckoutForm({...checkoutForm, email: e.target.value})}
                  className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                  placeholder="ramesh@gmail.com"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Phone Number</label>
                <input 
                  type="tel" required pattern="[0-9]{10}" value={checkoutForm.phone}
                  onChange={e => setCheckoutForm({...checkoutForm, phone: e.target.value})}
                  className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                  placeholder="9876543210 (10 digits)"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Delivery Address</label>
                <textarea 
                  required rows="2" value={checkoutForm.address}
                  onChange={e => setCheckoutForm({...checkoutForm, address: e.target.value})}
                  className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                  placeholder="Vasanth Nagar, Bengaluru, Karnataka"
                />
              </div>

              {/* Payment Method Option Selector */}
              <div className="space-y-2 border-t border-[#DDB743]/10 pt-3">
                <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Select Payment Gateway</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex items-center space-x-2 border rounded-xl p-2.5 cursor-pointer transition-colors ${
                    paymentMethod === "Cash" ? "border-[#DDB743] bg-[#DDB743]/10 text-white" : "border-[#DDB743]/15 text-[#F4EFE3]/70 hover:border-[#DDB743]/50"
                  }`}>
                    <input 
                      type="radio" name="checkoutPayment" value="Cash" checked={paymentMethod === "Cash"} 
                      onChange={() => setPaymentMethod("Cash")} className="accent-[#DDB743]"
                    />
                    <span className="text-[11px]">Cash (COD)</span>
                  </label>
                  
                  <label className={`flex items-center space-x-2 border rounded-xl p-2.5 cursor-pointer transition-colors ${
                    paymentMethod === "Online" ? "border-[#DDB743] bg-[#DDB743]/10 text-white" : "border-[#DDB743]/15 text-[#F4EFE3]/70 hover:border-[#DDB743]/50"
                  }`}>
                    <input 
                      type="radio" name="checkoutPayment" value="Online" checked={paymentMethod === "Online"} 
                      onChange={() => setPaymentMethod("Online")} className="accent-[#DDB743]"
                    />
                    <span className="text-[11px]">Online (Razorpay)</span>
                  </label>
                </div>
              </div>

              {/* Coupon Code Panel */}
              <div className="space-y-1.5 border-t border-[#DDB743]/10 pt-3">
                <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">{t("couponCode")}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-grow bg-white border border-[#DDB743]/20 rounded-xl p-2 text-black focus:outline-none focus:border-[#DDB743] font-mono text-xs uppercase"
                    placeholder="e.g. WELCOME100"
                    disabled={!!appliedCoupon}
                  />
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={() => setAppliedCoupon(null)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xl text-[10px] uppercase font-serif cursor-pointer"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="gold-button-gradient text-[#3C0A3B] font-bold px-4 py-2 rounded-xl text-[10px] uppercase font-serif cursor-pointer"
                    >
                      {t("applyBtn")}
                    </button>
                  )}
                </div>
                {appliedCoupon && (
                  <p className="text-green-400 text-[10px] font-semibold mt-1">
                    ✓ {t("couponApplied")} (-₹{appliedCoupon.value})
                  </p>
                )}
              </div>

              {/* Pricing breakdown summary */}
              <div className="space-y-1 border-t border-[#DDB743]/10 pt-3 font-serif text-xs">
                <div className="flex justify-between text-[#F4EFE3]/70">
                  <span>{t("subtotal")}:</span>
                  <span>₹ {cartSubtotal.toFixed(2)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-green-400">
                    <span>{t("discount")}:</span>
                    <span>-₹ {appliedCoupon.value.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#DDB743] font-bold text-sm pt-1 border-t border-[#DDB743]/5">
                  <span>{t("grandTotal")}:</span>
                  <span>₹ {Math.max(0, cartSubtotal - (appliedCoupon ? appliedCoupon.value : 0)).toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full gold-button-gradient text-[#3C0A3B] font-bold py-3 rounded-full uppercase tracking-wider text-xs cursor-pointer">
                  {t("placeOrder")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==============================================
          💳 DYNAMIC COMPONENT 4: MOCK RAZORPAY GATEWAY CHECKOUT SIMULATOR
         ============================================== */}
      {showRazorpayModal && razorpayOrderInfo && (
        <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#1A1829] border-t-4 border-[#DDB743] rounded-3xl p-6 max-w-sm w-full shadow-2xl text-left text-white relative">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-gray-800 pb-3 mb-4">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Secure Payment Gateway</span>
                <h3 className="text-sm font-bold tracking-wider font-cinzel text-[#DDB743]">Razorpay Sandbox Checkout</h3>
              </div>
              <span className="text-xs bg-[#DDB743]/10 border border-[#DDB743]/30 px-2 py-0.5 rounded text-[#DDB743] font-serif font-bold">
                ₹ {parseFloat(razorpayOrderInfo.amount).toFixed(2)}
              </span>
            </div>

            <div className="space-y-4 font-sans text-xs">
              <p className="text-[10px] text-gray-400">Order ID: <span className="text-white font-mono">{razorpayOrderInfo.razorpayOrderId}</span></p>

              {/* Payment Methods */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "UPI", label: "UPI (GPay/PhonePe)", icon: QrCode },
                  { id: "Card", label: "Card Payment", icon: CreditCard },
                  { id: "Net Banking", label: "NetBanking", icon: Globe },
                  { id: "Wallet", label: "Wallets", icon: Wallet }
                ].map((m) => {
                  const Icon = m.icon;
                  const active = razorpayPaymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        setRazorpayPaymentMethod(m.id);
                        setRazorpaySimDetails("");
                      }}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all text-center space-y-1.5 ${
                        active 
                          ? "border-[#DDB743] bg-[#DDB743]/10 text-white font-bold" 
                          : "border-gray-800 hover:border-gray-700 bg-gray-900/30 text-gray-400"
                      }`}
                    >
                      <Icon size={14} className={active ? "text-[#DDB743]" : "text-gray-400"} />
                      <span className="text-[9px] uppercase tracking-wider">{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Context inputs details */}
              <div className="bg-black/40 border border-gray-800 rounded-xl p-3 space-y-2">
                {razorpayPaymentMethod === "UPI" && (
                  <div>
                    <label className="text-[9px] uppercase text-gray-500 block mb-1">Enter UPI VPA Address</label>
                    <input 
                      type="text" required value={razorpaySimDetails}
                      onChange={e => setRazorpaySimDetails(e.target.value)}
                      placeholder="e.g. name@okhdfcbank"
                      className="w-full bg-gray-950 border border-gray-800 rounded p-2 text-white placeholder-gray-600 focus:outline-none focus:border-[#DDB743]"
                    />
                  </div>
                )}
                {razorpayPaymentMethod === "Card" && (
                  <div className="space-y-2">
                    <div>
                      <label className="text-[9px] uppercase text-gray-500 block mb-0.5">Card Number</label>
                      <input 
                        type="text" required placeholder="XXXX XXXX XXXX XXXX"
                        className="w-full bg-gray-950 border border-gray-800 rounded p-2 text-white placeholder-gray-600 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input type="text" placeholder="MM/YY" className="bg-gray-950 border border-gray-800 rounded p-2 text-white text-center placeholder-gray-600" />
                      <input type="password" placeholder="CVV" className="bg-gray-950 border border-gray-800 rounded p-2 text-white text-center placeholder-gray-600" />
                    </div>
                  </div>
                )}
                {razorpayPaymentMethod !== "UPI" && razorpayPaymentMethod !== "Card" && (
                  <p className="text-[10px] text-gray-400 py-2 text-center">Redirect simulation will occur upon confirmation.</p>
                )}
              </div>

              {/* Simulation triggers */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={() => verifyOnlinePayment("success")}
                  className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-bold py-2.5 rounded-full uppercase tracking-wider text-[10px] transition-colors"
                >
                  🟢 Simulate Payment Success (Verify API)
                </button>
                <button
                  onClick={() => verifyOnlinePayment("failed")}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-full uppercase tracking-wider text-[10px] transition-colors"
                >
                  🔴 Simulate Payment Failure (Abort)
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* 👤 MY ORDERS STATUS TRACKER MODAL */}
      {showOrdersModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#3C0A3B] border border-[#DDB743]/30 rounded-3xl p-6 max-w-lg w-full relative shadow-2xl text-left max-h-[85vh] flex flex-col">
            <button onClick={() => setShowOrdersModal(false)} className="absolute top-4 right-4 p-1 rounded-full border border-[#DDB743]/20 text-[#F4EFE3] hover:text-[#DDB743]">
              <X size={16} />
            </button>

            <div className="text-center mb-6">
              <h3 className="font-cinzel text-lg font-bold text-[#DDB743] tracking-widest uppercase">Track My Orders</h3>
              <p className="font-serif text-[10px] text-[#F4EFE3]/60 mt-0.5">Check the live preparation status of your sweets</p>
            </div>

            <form onSubmit={handleTrackOrders} className="flex gap-2.5 font-serif text-xs mb-6 shrink-0">
              <input 
                type="email" required value={trackEmail}
                onChange={e => setTrackEmail(e.target.value)}
                placeholder="Enter order email address..."
                className="flex-grow bg-[#2C052B]/40 border border-[#DDB743]/30 rounded-xl p-2.5 focus:border-[#DDB743] focus:outline-none text-white text-xs"
              />
              <button type="submit" disabled={trackingLoading} className="gold-button-gradient text-[#3C0A3B] px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs flex items-center space-x-1">
                {trackingLoading ? <Loader size={12} className="animate-spin" /> : null}
                <span>{trackingLoading ? "Querying" : "Track"}</span>
              </button>
            </form>

            <div className="flex-grow overflow-y-auto space-y-4 pr-1">
              {trackingError && <p className="text-center font-serif text-xs text-red-400 py-6">{trackingError}</p>}
              
              {!trackingLoading && customerOrders.length > 0 && customerOrders.map((o) => (
                <div key={o.id} className="bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center border-b border-[#DDB743]/10 pb-2">
                    <span className="font-serif text-[10px] font-bold text-white">ID: {o.id}</span>
                    
                    <div className="flex items-center space-x-2">
                      {/* Payment status badge */}
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border ${
                        o.payment_status === "Paid"
                          ? "bg-green-500/10 border-green-500/30 text-green-400"
                          : o.payment_status === "Failed"
                          ? "bg-red-500/10 border-red-500/30 text-red-400"
                          : "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
                      }`}>
                        Pay: {o.payment_status}
                      </span>
                      
                      {/* Order status badge */}
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border ${
                        o.order_status === "Completed" || o.order_status === "Delivered"
                          ? "bg-green-500/10 border-green-500/30 text-green-400"
                          : o.order_status === "Cancelled"
                          ? "bg-red-500/10 border-red-500/30 text-red-400"
                          : "bg-[#DDB743]/10 border-[#DDB743]/30 text-[#DDB743]"
                      }`}>
                        {o.order_status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 text-[10px] font-serif">
                    {o.items && o.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-[#F4EFE3]/80">
                        <span>{it.name} x {it.quantity}</span>
                        <span>₹{parseFloat(it.price * it.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-serif pt-2 border-t border-[#DDB743]/5 text-[#F4EFE3]/40">
                    <span>{new Date(o.created_at).toLocaleDateString()}</span>
                    
                    <div className="flex items-center space-x-3">
                      {o.payment_status !== "Paid" && o.order_status !== "Cancelled" && (
                        <button
                          onClick={() => {
                            setRazorpayOrderInfo({
                              orderId: o.id,
                              amount: o.total_amount,
                              razorpayOrderId: `rzp_order_retry_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
                            });
                            setShowRazorpayModal(true);
                          }}
                          className="bg-[#DDB743] text-[#3C0A3B] px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-transform"
                        >
                          Pay Now (Razorpay)
                        </button>
                      )}
                      <span className="font-bold text-white text-xs">Total: ₹ {parseFloat(o.total_amount).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      {/* 👤 CUSTOMER AUTHENTICATION MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#3C0A3B] border border-[#DDB743]/35 rounded-3xl p-6 max-w-sm w-full relative shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => {
                setShowAuthModal(false);
                setPendingAction(null);
              }} 
              className="absolute top-4 right-4 p-1 rounded-full border border-[#DDB743]/20 text-[#F4EFE3] hover:text-[#DDB743]"
            >
              <X size={16} />
            </button>

            <div className="text-center mb-6">
              <span className="font-kannada text-xs font-semibold text-[#DDB743] block">ಶ್ರೀ ಮಂಜುನಾಥ ಸ್ವೀಟ್ಸ್</span>
              <h3 className="font-cinzel text-base font-bold text-white tracking-widest uppercase mt-0.5">
                {authTab === "login" && "Sign In"}
                {authTab === "signup" && "Create Account"}
                {authTab === "otp" && "OTP Verification"}
              </h3>
              <div className="w-12 h-0.5 bg-[#DDB743] mx-auto mt-2"></div>
            </div>

            {authError && (
              <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-2.5 rounded-xl text-center text-[11px] font-serif mb-4">
                {authError}
              </p>
            )}

            {authSuccessMessage && (
              <p className="bg-green-500/10 border border-green-500/30 text-green-400 p-2.5 rounded-xl text-center text-[11px] font-serif mb-4">
                {authSuccessMessage}
              </p>
            )}

            {authTab === "login" && (
              <form onSubmit={handleSignIn} className="space-y-4 font-serif text-xs">
                <div className="space-y-1">
                  <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Email or Phone</label>
                  <input 
                    type="text" required value={authForm.email || authForm.phone}
                    onChange={e => setAuthForm({ ...authForm, email: e.target.value, phone: e.target.value })}
                    className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                    placeholder="email@example.com or 9876543210"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Password</label>
                  <input 
                    type="password" required value={authForm.password}
                    onChange={e => setAuthForm({ ...authForm, password: e.target.value })}
                    className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                    placeholder="••••••••"
                  />
                </div>

                <button 
                  type="submit" disabled={authLoading}
                  className="w-full gold-button-gradient text-[#3C0A3B] font-bold py-3 rounded-full uppercase tracking-wider text-xs transition-transform active:scale-95 cursor-pointer"
                >
                  {authLoading ? "Signing In..." : "Sign In"}
                </button>

                <p className="text-center text-[10px] text-[#F4EFE3]/60 pt-2">
                  New Customer?{" "}
                  <button 
                    type="button" 
                    onClick={() => {
                      setAuthError("");
                      setAuthSuccessMessage("");
                      setAuthTab("signup");
                    }} 
                    className="text-[#DDB743] font-bold hover:underline cursor-pointer"
                  >
                    Create Account
                  </button>
                </p>
              </form>
            )}

            {authTab === "signup" && (
              <form onSubmit={handleSignUp} className="space-y-4 font-serif text-xs">
                <div className="space-y-1">
                  <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Full Name</label>
                  <input 
                    type="text" required value={authForm.name}
                    onChange={e => setAuthForm({ ...authForm, name: e.target.value })}
                    className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                    placeholder="Ramesh Kumar"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Phone Number</label>
                  <input 
                    type="tel" required pattern="[0-9]{10}" value={authForm.phone}
                    onChange={e => setAuthForm({ ...authForm, phone: e.target.value })}
                    className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                    placeholder="9876543210 (10 digits)"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Email Address (Optional)</label>
                  <input 
                    type="email" value={authForm.email}
                    onChange={e => setAuthForm({ ...authForm, email: e.target.value })}
                    className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                    placeholder="ramesh@gmail.com"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold">Password</label>
                  <input 
                    type="password" required value={authForm.password}
                    onChange={e => setAuthForm({ ...authForm, password: e.target.value })}
                    className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none"
                    placeholder="Minimum 6 characters"
                    minLength="6"
                  />
                </div>

                <button 
                  type="submit" disabled={authLoading}
                  className="w-full gold-button-gradient text-[#3C0A3B] font-bold py-3 rounded-full uppercase tracking-wider text-xs transition-transform active:scale-95 cursor-pointer"
                >
                  {authLoading ? "Creating Account..." : "Create Account & Send OTP"}
                </button>

                <p className="text-center text-[10px] text-[#F4EFE3]/60 pt-2">
                  Already have an account?{" "}
                  <button 
                    type="button" 
                    onClick={() => {
                      setAuthError("");
                      setAuthSuccessMessage("");
                      setAuthTab("login");
                    }} 
                    className="text-[#DDB743] font-bold hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              </form>
            )}

            {authTab === "otp" && (
              <form onSubmit={handleVerifyOtp} className="space-y-4 font-serif text-xs">
                <p className="text-[10.5px] text-[#F4EFE3]/80 leading-relaxed text-center pb-2">
                  We have sent a 6-digit verification code to <strong className="text-white">{authForm.phone}</strong>. 
                  Please check the terminal server logs to copy the simulated code.
                </p>

                <div className="space-y-1">
                  <label className="text-[#EADBB6]/80 uppercase text-[10px] tracking-widest block font-bold text-center">Enter OTP Code</label>
                  <input 
                    type="text" required pattern="[0-9]{6}" maxLength="6" value={authForm.otp}
                    onChange={e => setAuthForm({ ...authForm, otp: e.target.value })}
                    className="w-full bg-white border border-[#DDB743]/20 rounded-xl p-2.5 text-black focus:border-[#DDB743] focus:outline-none text-center text-lg font-mono tracking-widest"
                    placeholder="000000"
                  />
                </div>

                <button 
                  type="submit" disabled={authLoading}
                  className="w-full gold-button-gradient text-[#3C0A3B] font-bold py-3 rounded-full uppercase tracking-wider text-xs transition-transform active:scale-95 cursor-pointer"
                >
                  {authLoading ? "Verifying..." : "Verify OTP"}
                </button>

                <div className="flex justify-between items-center text-[10px] pt-2">
                  <button 
                    type="button" 
                    onClick={() => {
                      setAuthError("");
                      setAuthSuccessMessage("");
                      setAuthTab("login");
                    }} 
                    className="text-[#F4EFE3]/50 hover:text-white cursor-pointer"
                  >
                    ← Back to Sign In
                  </button>
                  
                  <button 
                    type="button" 
                    onClick={handleSignUp}
                    className="text-[#DDB743] font-bold hover:underline cursor-pointer"
                  >
                    Resend Code
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* 🎉 ORDER CONFIRMATION SUCCESS MODAL */}
      {confirmedOrder && (
        <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#2C052B] border border-[#DDB743]/40 rounded-3xl p-8 max-w-sm w-full text-center relative shadow-2xl">
            <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t-2 border-l-2 border-[#DDB743]/40"></div>
            <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t-2 border-r-2 border-[#DDB743]/40"></div>
            <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b-2 border-l-2 border-[#DDB743]/40"></div>
            <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b-2 border-r-2 border-[#DDB743]/40"></div>
            
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                <CheckCircle size={36} className="animate-bounce" />
              </div>
              
              <div className="space-y-1">
                <h3 className="font-cinzel text-lg font-bold text-[#DDB743] tracking-widest uppercase">
                  {t("paymentSuccess")}
                </h3>
                <p className="font-serif text-xs text-[#F4EFE3]/80 leading-relaxed">
                  {t("confirmationMsg")}
                </p>
              </div>
              
              <div className="bg-[#3C0A3B] border border-[#DDB743]/20 rounded-2xl p-4 w-full text-center space-y-1 font-serif">
                <span className="text-[10px] text-[#EADBB6]/50 uppercase tracking-widest block font-bold">
                  {t("orderIdText")}
                </span>
                <span className="text-sm font-bold text-white font-mono block select-all">
                  {confirmedOrder.orderId}
                </span>
              </div>
              
              <p className="text-[9px] text-[#F4EFE3]/50 font-serif leading-relaxed">
                {t("saveOrderIdNote")}
              </p>
              
              <button
                onClick={() => {
                  setTrackEmail(checkoutForm.email || trackEmail);
                  localStorage.setItem("trackEmail", checkoutForm.email || trackEmail);
                  setConfirmedOrder(null);
                  setShowOrdersModal(true);
                }}
                className="w-full gold-button-gradient text-[#3C0A3B] font-bold py-3 rounded-full uppercase tracking-wider text-xs transition-transform active:scale-95 cursor-pointer font-serif"
              >
                {t("closeBtn")}
              </button>
            </div>
          </div>
        </div>
      )}

    </BrowserRouter>
  );
}
