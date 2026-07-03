import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  Package, 
  ListOrdered, 
  Users, 
  TrendingUp, 
  Ticket, 
  Settings, 
  Bell, 
  Edit, 
  Trash2, 
  Printer, 
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Clock
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [pipelineFilter, setPipelineFilter] = useState("All");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Form states for Add/Edit Product
  const [productForm, setProductForm] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    price_250g: "",
    price_500g: "",
    price_750g: "",
    price_1000g: "",
    category: "Mysore Sweets",
    image_url: "",
    is_available: true,
    stock: ""
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productMessage, setProductMessage] = useState("");
  const [productError, setProductError] = useState("");
  
  // Selected order for Print Invoice
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Registered Customer Profiles States
  const [users, setUsers] = useState([]);
  const [customerSearch, setCustomerSearch] = useState("");

  // Settings Panel States
  const [minOrderValue, setMinOrderValue] = useState(() => {
    return Number(localStorage.getItem("minOrderValue")) || 1499;
  });
  const [supportEmail, setSupportEmail] = useState(() => {
    return localStorage.getItem("supportEmail") || "prakasha.kg22@gmail.com";
  });
  const [storeOpen, setStoreOpen] = useState(() => {
    return localStorage.getItem("storeOpen") !== "false";
  });

  // Coupons Manager States
  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem("coupons");
      return saved ? JSON.parse(saved) : [
        { id: "coupon-1", code: "WELCOME100", value: 100, minOrder: 1499, active: true },
        { id: "coupon-2", code: "FESTIVAL200", value: 200, minOrder: 2499, active: true },
      ];
    } catch {
      return [];
    }
  });
  const [newCoupon, setNewCoupon] = useState({ code: "", value: "", minOrder: "1499", active: true });

  // Sync Coupons to LocalStorage
  useEffect(() => {
    localStorage.setItem("coupons", JSON.stringify(coupons));
  }, [coupons]);

  // Categories list
  const categories = ["Mysore Sweets", "Festival Specials", "Gift Boxes"];

  const lastOrderIdsRef = React.useRef(new Set());

  // Synth chime note player using browser Web Audio API (no asset dependencies)
  const playChime = () => {
    try {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtxClass) return;
      const audioCtx = new AudioCtxClass();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5 note
      oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.12); // A5 note

      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (err) {
      console.warn("AudioContext chime muted:", err.message);
    }
  };

  // Guard redirection checks synchronously to avoid rendering layout flicker
  const isAdminLoggedIn = localStorage.getItem("adminLoggedIn") === "true";
  useEffect(() => {
    if (!isAdminLoggedIn) {
      navigate("/admin/login");
    }
  }, [isAdminLoggedIn, navigate]);

  useEffect(() => {
    if (!isAdminLoggedIn) return;

    // First load fetches
    fetchProducts();
    fetchOrders();
    fetchNotifications();
    fetchUsers();

    // Poll orders & notifications every 10 seconds for real-time tracking dashboard chimes
    const interval = setInterval(() => {
      fetchOrders();
      fetchNotifications();
    }, 10000);

    return () => clearInterval(interval);
  }, [isAdminLoggedIn]);

  if (!isAdminLoggedIn) {
    return null; // Return null to prevent layout flicker while redirecting
  }

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/auth/users");
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
        
        // Audio sound chime on new incoming pending order
        const pendingOrders = data.filter(o => o.order_status === "Pending");
        let hasNewOrder = false;
        
        pendingOrders.forEach(o => {
          if (!lastOrderIdsRef.current.has(o.id)) {
            hasNewOrder = true;
            lastOrderIdsRef.current.add(o.id);
          }
        });

        // Initialize set on first fetch, chime only on subsequent polls
        if (lastOrderIdsRef.current.size > 0 && hasNewOrder) {
          playChime();
        } else {
          // prefill existing order ids
          data.forEach(o => lastOrderIdsRef.current.add(o.id));
        }
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    }
  };

  const toggleNotificationRead = async (id, currentVal) => {
    try {
      await fetch(`/api/notifications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_read: !currentVal })
      });
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    try {
      await fetch("/api/notifications/read-all", { method: "PUT" });
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  // Product mutations handler
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setProductMessage("");
    setProductError("");
    
    if (!productForm.name || !productForm.price || productForm.stock === "") {
      setProductError("Please fill out name, price and stock fields.");
      return;
    }

    try {
      let url = "/api/products";
      let method = "POST";
      if (isEditing) {
        url += `/${productForm.id}`;
        method = "PUT";
      }

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productForm)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Mutation failed");
      }

      setProductMessage(`Sweet product updated successfully!`);
      setProductForm({
        id: "",
        name: "",
        description: "",
        price: "",
        price_250g: "",
        price_500g: "",
        price_750g: "",
        price_1000g: "",
        category: "Mysore Sweets",
        image_url: "",
        is_available: true,
        stock: ""
      });
      setIsEditing(false);
      setShowProductForm(false);
      fetchProducts();
    } catch (err) {
      setProductError(err.message || "An error occurred.");
    }
  };

  const handleEditClick = (product) => {
    setProductForm({
      id: product.id,
      name: product.name,
      description: product.description || "",
      price: product.price,
      price_250g: product.price_250g || "",
      price_500g: product.price_500g || "",
      price_750g: product.price_750g || "",
      price_1000g: product.price_1000g || "",
      category: product.category,
      image_url: product.image_url || "",
      is_available: product.is_available,
      stock: product.stock
    });
    setIsEditing(true);
    setShowProductForm(true);
  };

  const handleDeleteClick = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this sweet product?")) return;
    try {
      const res = await fetch(`/api/products/${productId}`, { method: "DELETE" });
      if (!res.ok) {
        const errData = await res.json();
        alert(errData.message || "Failed to delete product");
        return;
      }
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  // Order status mutations
  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error("Failed to update status");
      fetchOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleOrderPaymentStatusChange = async (orderId, newPaymentStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: newPaymentStatus })
      });
      if (!res.ok) throw new Error("Failed to update payment status");
      fetchOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  // Calculations for alerts
  const lowStockAlerts = products
    .filter(p => p.stock < 15)
    .map(p => ({
      id: `low-stock-${p.id}-${p.stock}`,
      title: "⚠️ Low Stock Warning",
      message: `'${p.name}' is down to ${p.stock} units!`,
      created_at: new Date().toISOString(),
      is_read: false
    }));

  const allAlerts = [
    ...lowStockAlerts,
    ...notifications
  ];

  const unreadAlertsCount = allAlerts.filter(a => !a.is_read).length;

  // Calculations for dashboard
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter(o => o.order_status === "Pending").length;
  const completedOrdersCount = orders.filter(o => o.order_status === "Completed" || o.order_status === "Delivered").length;
  const totalRevenue = orders
    .filter(o => o.payment_status === "Paid")
    .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);

  const handleAlertClick = async (alertItem) => {
    if (alertItem.id.startsWith("low-stock")) {
      return;
    }
    await toggleNotificationRead(alertItem.id, alertItem.is_read);
  };

  // Sales Analytics Metrics
  const confirmedSales = orders.filter(o => o.order_status !== "Cancelled");
  const salesAOV = confirmedSales.length > 0 
    ? confirmedSales.reduce((sum, o) => sum + Number(o.total_amount || 0), 0) / confirmedSales.length 
    : 0;

  // Group top sellers
  const productSalesMap = {};
  orders.forEach(o => {
    if (o.order_status !== "Cancelled" && o.items) {
      o.items.forEach(it => {
        const cleanName = it.name.split(" (")[0];
        productSalesMap[cleanName] = (productSalesMap[cleanName] || 0) + it.quantity;
      });
    }
  });
  const topSellers = Object.keys(productSalesMap)
    .map(name => ({ name, quantity: productSalesMap[name] }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-[#3C0A3B] text-white flex flex-col md:flex-row relative">
      
      {/* Top Background Pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M29 9h2v20h20v2H31v20h-2V31H9v-2h20V9z\" fill=\"%23DDB743\" fill-opacity=\"0.015\" fill-rule=\"evenodd\"/%3E%3C/svg%3E')" }}></div>

      {/* 1. Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#2C052B] border-r border-[#DDB743]/20 flex flex-col z-20 shrink-0">
        {/* Brand Header */}
        <div className="p-6 border-b border-[#DDB743]/20 text-center flex flex-col items-center">
          <Link to="/" className="hover:opacity-85 flex flex-col items-center space-y-2">
            <img 
              src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png" 
              alt="Sri Manjunatha Sweets Logo" 
              className="h-10 w-auto object-contain"
            />
            <span className="font-cinzel text-sm font-black tracking-widest text-[#DDB743]">SMS ADMIN</span>
          </Link>
          <span className="text-[10px] tracking-widest text-[#EADBB6]/60 font-serif block mt-1 uppercase">
            Internal Operations
          </span>
        </div>

        {/* Menu Links */}
        <nav className="flex-1 p-4 space-y-1.5 font-serif text-sm">
          {[
            { name: "Dashboard", icon: LayoutDashboard },
            { name: "Product Management", icon: Package },
            { name: "Inventory Tracker", icon: AlertTriangle },
            { name: "Order Pipeline", icon: ListOrdered },
            { name: "Customer Profiles", icon: Users },
            { name: "Sales Reports", icon: TrendingUp },
            { name: "Coupons & Offers", icon: Ticket },
            { name: "Settings", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all duration-300 text-left cursor-pointer ${
                  isActive 
                    ? "bg-[#DDB743]/15 border border-[#DDB743]/40 text-[#DDB743] font-bold"
                    : "text-[#F4EFE3]/80 hover:bg-[#3C0A3B]/40 hover:text-white border border-transparent"
                }`}
              >
                <Icon size={22} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Back Link */}
        <div className="p-4 border-t border-[#DDB743]/10">
          <button
            onClick={() => {
              localStorage.removeItem("adminLoggedIn");
              navigate("/");
            }}
            className="w-full block text-center py-2.5 rounded-lg border border-[#DDB743]/30 text-[#DDB743] hover:bg-[#DDB743] hover:text-[#3C0A3B] transition-colors text-xs font-bold font-serif tracking-widest uppercase cursor-pointer"
          >
            Exit Panel
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-h-screen relative z-10 overflow-x-hidden">
        
        {/* 2. Top Utility Bar */}
        <header className="w-full bg-[#2C052B]/80 backdrop-blur-md border-b border-[#DDB743]/25 px-6 py-4 flex items-center justify-between shrink-0 animate-fadeIn">
          <h2 className="font-cinzel text-lg font-bold text-white tracking-widest uppercase">{activeTab}</h2>
          
          <div className="flex items-center space-x-4">
            {/* Live Notification Bell Panel */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full border border-[#DDB743]/20 hover:bg-[#DDB743]/15 hover:text-[#DDB743] transition-all relative text-white cursor-pointer"
                aria-label="Toggle notifications"
              >
                <Bell size={24} />
                {unreadAlertsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white font-bold text-[9px] rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                    {unreadAlertsCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown Panel */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-[#2C052B] border border-[#DDB743]/30 rounded-2xl p-4 shadow-2xl z-50 text-left">
                  <div className="flex justify-between items-center border-b border-[#DDB743]/15 pb-2 mb-2">
                    <h4 className="font-cinzel text-[10px] font-bold text-[#DDB743] tracking-widest uppercase">
                      Alerts ({unreadAlertsCount})
                    </h4>
                    {notifications.filter(n => !n.is_read).length > 0 && (
                      <button 
                        onClick={handleMarkAllNotificationsRead}
                        className="text-[9px] uppercase tracking-widest font-serif text-[#DDB743] hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  {allAlerts.length === 0 ? (
                    <p className="font-serif text-xs text-[#F4EFE3]/50 py-4 text-center">No current warnings.</p>
                  ) : (
                    <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                      {allAlerts.map((n) => (
                        <div 
                          key={n.id} 
                          onClick={() => handleAlertClick(n)}
                          className={`flex items-start justify-between space-x-2 border-b border-[#DDB743]/5 pb-2 last:border-0 last:pb-0 p-1.5 rounded transition-colors ${
                            n.is_read ? "opacity-60" : "bg-[#3C0A3B]/30 hover:bg-[#3C0A3B]/50"
                          }`}
                        >
                          <div className="flex items-start space-x-2 flex-grow">
                            <AlertTriangle size={12} className={`${n.is_read ? "text-[#DDB743]/55" : "text-[#DDB743]"} shrink-0 mt-0.5`} />
                            <div className="flex flex-col">
                              <span className={`font-serif text-[10px] font-bold ${n.is_read ? "text-gray-400" : "text-[#DDB743]"}`}>
                                {n.title || "New Order"}
                              </span>
                              <span className="font-serif text-[10px] text-[#F4EFE3]/80 leading-relaxed mt-0.5">
                                {n.message || n.text}
                              </span>
                            </div>
                          </div>
                          {!n.id.startsWith("low-stock") && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleNotificationRead(n.id, n.is_read);
                              }}
                              className="text-[9px] text-[#DDB743] hover:text-white font-serif tracking-wide border border-[#DDB743]/20 hover:border-[#DDB743]/50 rounded px-1 py-0.5 shrink-0 ml-1 cursor-pointer"
                            >
                              {n.is_read ? "Unread" : "Read"}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Admin Avatar */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full border border-[#DDB743] bg-[#DDB743]/20 flex items-center justify-center font-cinzel font-bold text-xs text-[#DDB743]">
                A
              </div>
              <span className="font-serif text-xs hidden sm:inline text-white">Administrator</span>
            </div>
          </div>
        </header>

        {/* 3. Panel Views */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">

          {/* ==============================================
              VIEW 1: DASHBOARD OVERVIEW
             ============================================== */}
          {activeTab === "Dashboard" && (
            <div className="space-y-8">
              {/* Quick Metrics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Total Orders", value: totalOrdersCount, icon: ListOrdered, desc: "Cumulative orders count" },
                  { title: "Pending Orders", value: pendingOrdersCount, icon: Clock, desc: "Orders in queue", warning: pendingOrdersCount > 0 },
                  { title: "Completed Orders", value: completedOrdersCount, icon: CheckCircle, desc: "Sweets delivered successfully" },
                  { title: "Total Revenue", value: `₹ ${totalRevenue.toFixed(2)}`, icon: DollarSign, desc: "Revenues from paid orders" }
                ].map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <div key={i} className={`bg-[#2C052B]/40 border rounded-2xl p-5 flex items-center justify-between shadow-sm relative overflow-hidden ${
                      card.warning ? "border-red-500/40 bg-red-950/10" : "border-[#DDB743]/20"
                    }`}>
                      <div className="space-y-2 text-left">
                        <span className="text-[10px] font-serif tracking-widest text-[#EADBB6]/60 uppercase block">{card.title}</span>
                        <span className="text-2xl font-bold font-serif text-white">{card.value}</span>
                        <span className="text-[10px] text-[#F4EFE3]/50 font-serif block">{card.desc}</span>
                      </div>
                      <div className={`p-3 rounded-xl ${card.warning ? "bg-red-500/10 text-red-400" : "bg-[#DDB743]/10 text-[#DDB743]"}`}>
                        <Icon size={26} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Custom SVG Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* sales trend chart */}
                <div className="lg:col-span-8 bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-cinzel text-xs font-bold tracking-widest text-[#DDB743] uppercase">Weekly Sales Trend</h3>
                    <span className="text-[10px] font-serif text-[#F4EFE3]/50">Mock Data (INR)</span>
                  </div>
                  
                  {/* Premium customized SVG line chart */}
                  <div className="h-64 relative flex items-end">
                    <svg className="w-full h-full stroke-[#DDB743] fill-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Grid Lines */}
                      <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(221, 183, 67, 0.05)" strokeWidth="0.5" />
                      <line x1="0" y1="40" x2="100" y2="40" stroke="rgba(221, 183, 67, 0.05)" strokeWidth="0.5" />
                      <line x1="0" y1="60" x2="100" y2="60" stroke="rgba(221, 183, 67, 0.05)" strokeWidth="0.5" />
                      <line x1="0" y1="80" x2="100" y2="80" stroke="rgba(221, 183, 67, 0.05)" strokeWidth="0.5" />
                      
                      <path 
                        d="M 5,85 Q 20,70 35,45 T 65,30 T 95,15" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        className="drop-shadow-[0_4px_8px_rgba(221,183,67,0.4)]"
                      />
                      <path 
                        d="M 5,85 Q 20,70 35,45 T 65,30 T 95,15 L 95,90 L 5,90 Z" 
                        fill="url(#goldGradient)" 
                        strokeWidth="0"
                      />
                      
                      <defs>
                        <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#DDB743" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#DDB743" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* X-Axis labels */}
                    <div className="absolute inset-x-0 bottom-0 flex justify-between font-mono text-[9px] text-[#F4EFE3]/50 px-2 select-none">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                  </div>
                </div>

                {/* Categories share */}
                <div className="lg:col-span-4 bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-cinzel text-xs font-bold tracking-widest text-[#DDB743] uppercase mb-6">Catalog Splits</h3>
                    <div className="h-44 relative flex items-center justify-center">
                      {/* Simulated Circle Chart */}
                      <div className="w-32 h-32 rounded-full border-[10px] border-[#DDB743]/10 border-t-[#DDB743] border-r-purple-500/80 rotate-45 flex items-center justify-center">
                        <div className="text-center">
                          <span className="text-lg font-bold block">3 Cat</span>
                          <span className="text-[8px] font-serif text-gray-400 block uppercase">Product Mix</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-[#DDB743]/10 font-serif text-[10px] text-[#F4EFE3]/80">
                    <div className="flex justify-between items-center">
                      <span className="flex items-center"><span className="w-2.5 h-2.5 rounded bg-[#DDB743] mr-2"></span>Mysore Sweets</span>
                      <span className="font-bold">50%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center"><span className="w-2.5 h-2.5 rounded bg-purple-500 mr-2"></span>Festival Specials</span>
                      <span className="font-bold">35%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center"><span className="w-2.5 h-2.5 rounded bg-gray-400 mr-2"></span>Gift Boxes</span>
                      <span className="font-bold">15%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================
              VIEW 2: PRODUCT MANAGEMENT
             ============================================== */}
          {activeTab === "Product Management" && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center">
                <h3 className="font-cinzel text-sm font-bold tracking-widest text-[#DDB743] uppercase">Sweets Catalog</h3>
              </div>

              {/* Add/Edit Product Form Panel (Rendered only on edits since add sweets is removed) */}
              {showProductForm && isEditing && (
                <div className="bg-[#2C052B]/40 border border-[#DDB743]/30 rounded-2xl p-6 max-w-2xl mx-auto shadow-2xl animate-fadeIn">
                  <h4 className="font-cinzel text-xs font-bold text-[#DDB743] tracking-widest border-b border-[#DDB743]/15 pb-2 mb-4 uppercase">
                    Modify Sweet details
                  </h4>
                  
                  {productMessage && <p className="text-green-400 font-serif text-xs mb-3">✅ {productMessage}</p>}
                  {productError && <p className="text-red-400 font-serif text-xs mb-3">❌ {productError}</p>}

                  <form onSubmit={handleProductSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left font-serif text-xs">
                    <div className="space-y-1.5">
                      <label className="text-[#EADBB6]/80 tracking-wider">Product Name *</label>
                      <input 
                        type="text" 
                        value={productForm.name}
                        onChange={e => setProductForm({...productForm, name: e.target.value})}
                        className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 focus:border-[#DDB743] focus:outline-none text-white text-xs"
                        placeholder="e.g. Premium Kaju Katli"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[#EADBB6]/80 tracking-wider">Category *</label>
                      <select 
                        value={productForm.category}
                        onChange={e => setProductForm({...productForm, category: e.target.value})}
                        className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 focus:border-[#DDB743] focus:outline-none text-white text-xs cursor-pointer"
                      >
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[#EADBB6]/80 tracking-wider">Base Price (INR) *</label>
                      <input 
                        type="number" 
                        step="0.01"
                        value={productForm.price}
                        onChange={e => {
                          const base = e.target.value;
                          setProductForm({
                            ...productForm,
                            price: base,
                            price_250g: base ? (Number(base) * 0.25).toFixed(2) : "",
                            price_500g: base ? (Number(base) * 0.50).toFixed(2) : "",
                            price_750g: base ? (Number(base) * 0.75).toFixed(2) : "",
                            price_1000g: base ? Number(base).toFixed(2) : ""
                          });
                        }}
                        className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 focus:border-[#DDB743] focus:outline-none text-white text-xs"
                        placeholder="e.g. 600.00"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 sm:col-span-2 border-t border-[#DDB743]/10 pt-3 mt-1">
                      <div className="space-y-1.5">
                        <label className="text-[#EADBB6]/80 tracking-wider text-[10px]">Price for 250g (INR) *</label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={productForm.price_250g}
                          onChange={e => setProductForm({...productForm, price_250g: e.target.value})}
                          className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2 focus:border-[#DDB743] focus:outline-none text-white text-[11px]"
                          placeholder="e.g. 150.00"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[#EADBB6]/80 tracking-wider text-[10px]">Price for 500g (INR) *</label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={productForm.price_500g}
                          onChange={e => setProductForm({...productForm, price_500g: e.target.value})}
                          className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2 focus:border-[#DDB743] focus:outline-none text-white text-[11px]"
                          placeholder="e.g. 300.00"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[#EADBB6]/80 tracking-wider text-[10px]">Price for 750g (INR) *</label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={productForm.price_750g}
                          onChange={e => setProductForm({...productForm, price_750g: e.target.value})}
                          className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2 focus:border-[#DDB743] focus:outline-none text-white text-[11px]"
                          placeholder="e.g. 450.00"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[#EADBB6]/80 tracking-wider text-[10px]">Price for 1000g (INR) *</label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={productForm.price_1000g}
                          onChange={e => setProductForm({...productForm, price_1000g: e.target.value})}
                          className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2 focus:border-[#DDB743] focus:outline-none text-white text-[11px]"
                          placeholder="e.g. 600.00"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[#EADBB6]/80 tracking-wider">Stock Level *</label>
                      <input 
                        type="number" 
                        value={productForm.stock}
                        onChange={e => setProductForm({...productForm, stock: e.target.value})}
                        className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 focus:border-[#DDB743] focus:outline-none text-white text-xs"
                        placeholder="e.g. 50"
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[#EADBB6]/80 tracking-wider">Image Location URL</label>
                      <input 
                        type="text" 
                        value={productForm.image_url}
                        onChange={e => setProductForm({...productForm, image_url: e.target.value})}
                        className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 focus:border-[#DDB743] focus:outline-none text-white text-xs"
                        placeholder="e.g. /images/kaju_katli.jpg"
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[#EADBB6]/80 tracking-wider">Description</label>
                      <textarea 
                        value={productForm.description}
                        onChange={e => setProductForm({...productForm, description: e.target.value})}
                        rows="3"
                        className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 focus:border-[#DDB743] focus:outline-none text-white text-xs"
                        placeholder="Description of sweet, texture, flavor tags..."
                      />
                    </div>
                    <div className="flex items-center space-x-2 py-2">
                      <input 
                        type="checkbox" 
                        checked={productForm.is_available}
                        onChange={e => setProductForm({...productForm, is_available: e.target.checked})}
                        className="w-4 h-4 rounded accent-[#DDB743]"
                        id="is_available"
                      />
                      <label htmlFor="is_available" className="text-[#EADBB6]/80 tracking-wider select-none cursor-pointer">Available for order</label>
                    </div>
                    <div className="sm:col-span-2 pt-2 flex justify-end space-x-3">
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditing(false);
                          setShowProductForm(false);
                        }}
                        className="px-6 py-2.5 rounded-lg border border-[#DDB743]/30 text-white hover:bg-white/5 uppercase tracking-wider text-[10px] font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="gold-button-gradient text-[#3C0A3B] px-6 py-2.5 rounded-lg font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                      >
                        Update Sweet
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Table of Products */}
              <div className="bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl overflow-hidden shadow-md">
                <table className="w-full text-left font-serif text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#2C052B] border-b border-[#DDB743]/20 text-[#DDB743] text-[10px] tracking-wider uppercase font-cinzel">
                      <th className="p-4">Name / Info</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Base Price (Kg/Box)</th>
                      <th className="p-4 text-center">Stock</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDB743]/5 text-[#F4EFE3]/90">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-[#DDB743]/5 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-white">{p.name}</p>
                          <p className="text-[10px] text-[#F4EFE3]/50 line-clamp-1">{p.description}</p>
                        </td>
                        <td className="p-4 text-[#EADBB6]">{p.category}</td>
                        <td className="p-4 font-bold text-white">₹ {parseFloat(p.price).toFixed(2)}</td>
                        <td className="p-4 text-center font-bold">{p.stock}</td>
                        <td className="p-4 text-center">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                            p.is_available 
                              ? "bg-green-500/10 border-green-500/30 text-green-400" 
                              : "bg-red-500/10 border-red-500/30 text-red-400"
                          }`}>
                            {p.is_available ? "Active" : "Disabled"}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleEditClick(p)}
                              className="p-2 rounded border border-[#DDB743]/20 hover:bg-[#DDB743]/15 text-[#DDB743] transition-colors cursor-pointer"
                              title="Edit Sweet"
                            >
                              <Edit size={12} />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(p.id)}
                              className="p-2 rounded border border-red-500/20 hover:bg-red-500/15 text-red-400 transition-colors cursor-pointer"
                              title="Delete Sweet"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* ==============================================
              VIEW 3: INVENTORY TRACKER
             ============================================== */}
          {activeTab === "Inventory Tracker" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-5 flex items-center space-x-3 text-[#DDB743] max-w-xl">
                <AlertTriangle size={24} className="shrink-0 animate-pulse text-[#DDB743]" />
                <div className="text-left">
                  <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider">Inventory Threshold Rules</h4>
                  <p className="font-serif text-xs text-[#F4EFE3]/80 leading-relaxed mt-0.5">
                    Products with stock levels falling below **15 units** trigger the dynamic low-stock alert banner and display in red.
                  </p>
                </div>
              </div>

              {/* Inventory Table */}
              <div className="bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl overflow-hidden shadow-md">
                <table className="w-full text-left font-serif text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#2C052B] border-b border-[#DDB743]/20 text-[#DDB743] text-[10px] tracking-wider uppercase font-cinzel">
                      <th className="p-4">Sweet Product</th>
                      <th className="p-4">Current Stock</th>
                      <th className="p-4 text-center">Threshold Alert</th>
                      <th className="p-4 text-center">Quick Restock</th>
                      <th className="p-4 text-right">Custom Stock Override</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDB743]/5 text-[#F4EFE3]/90">
                    {products.map((p) => {
                      const isLowStock = p.stock < 15;
                      return (
                        <tr key={p.id} className={`hover:bg-[#DDB743]/5 transition-colors ${isLowStock ? "bg-red-500/[0.02]" : ""}`}>
                          <td className="p-4 font-bold text-white">{p.name}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded font-mono font-bold ${
                              isLowStock 
                                ? "bg-red-500/10 text-red-400 border border-red-500/20" 
                                : "text-white"
                            }`}>
                              {p.stock}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            {isLowStock ? (
                              <span className="inline-flex items-center space-x-1 text-red-400 font-bold uppercase text-[9px] tracking-wider">
                                <AlertTriangle size={10} />
                                <span>Low Stock Alert</span>
                              </span>
                            ) : (
                              <span className="text-green-400 font-bold uppercase text-[9px] tracking-wider">
                                Healthy
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-center">
                            {/* Restock trigger buttons */}
                            <div className="flex justify-center space-x-1.5">
                              {[10, 20, 50].map((amount) => (
                                <button
                                  key={amount}
                                  onClick={async () => {
                                    try {
                                      const res = await fetch(`/api/products/${p.id}`, {
                                        method: "PUT",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ stock: Number(p.stock) + amount })
                                      });
                                      if (!res.ok) throw new Error("Restock failed");
                                      fetchProducts();
                                    } catch (err) {
                                      alert(err.message);
                                    }
                                  }}
                                  className="px-2.5 py-1 text-[10px] border border-[#DDB743]/30 hover:border-[#DDB743] hover:text-[#DDB743] text-white rounded bg-[#3C0A3B]/40 transition-colors cursor-pointer"
                                >
                                  +{amount}
                                </button>
                              ))}
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex justify-end items-center space-x-2">
                              <input
                                type="number"
                                min="0"
                                placeholder="Qty"
                                defaultValue={p.stock}
                                key={p.stock}
                                onBlur={async (e) => {
                                  const val = e.target.value;
                                  if (val !== "" && !isNaN(val)) {
                                    try {
                                      const res = await fetch(`/api/products/${p.id}`, {
                                        method: "PUT",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ stock: parseInt(val, 10) })
                                      });
                                      if (!res.ok) throw new Error("Update failed");
                                      fetchProducts();
                                    } catch (err) {
                                      alert(err.message);
                                    }
                                  }
                                }}
                                onKeyDown={async (e) => {
                                  if (e.key === "Enter") {
                                    e.target.blur();
                                  }
                                }}
                                className="w-16 bg-[#3C0A3B]/80 border border-[#DDB743]/30 rounded px-1.5 py-1 text-white text-xs text-center focus:outline-none focus:border-[#DDB743]"
                              />
                              <button
                                onClick={async () => {
                                  try {
                                    const res = await fetch(`/api/products/${p.id}`, {
                                      method: "PUT",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ stock: 0 })
                                    });
                                    if (!res.ok) throw new Error("Failed to set out of stock");
                                    fetchProducts();
                                  } catch (err) {
                                    alert(err.message);
                                  }
                                }}
                                className="px-2 py-1 text-[9px] font-bold border border-red-500/40 hover:bg-red-500/10 text-red-400 rounded bg-[#3C0A3B]/40 transition-colors cursor-pointer shrink-0"
                              >
                                Out of Stock
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* ==============================================
              VIEW 4: ORDER PIPELINE
             ============================================== */}
          {activeTab === "Order Pipeline" && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Pipeline Status Filters */}
              <div className="flex flex-wrap items-center gap-2 mb-2 bg-[#2C052B]/40 border border-[#DDB743]/15 p-2.5 rounded-xl text-left">
                <span className="text-[10px] font-serif text-[#EADBB6]/60 uppercase tracking-widest px-2 font-bold">Filter By Status:</span>
                {["All", "Pending", "Confirmed", "Preparing", "Shipped", "Delivered", "Cancelled"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setPipelineFilter(status)}
                    className={`font-serif px-4 py-1.5 rounded-full border text-[10px] tracking-wider uppercase transition-all cursor-pointer ${
                      pipelineFilter === status
                        ? "bg-[#DDB743] border-[#DDB743] text-[#3C0A3B] font-bold"
                        : "border-[#DDB743]/20 text-[#F4EFE3]/80 hover:border-[#DDB743] hover:text-white bg-[#3C0A3B]/40"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              {/* Table of Orders */}
              <div className="bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl overflow-hidden shadow-md">
                <table className="w-full text-left font-serif text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#2C052B] border-b border-[#DDB743]/20 text-[#DDB743] text-[10px] tracking-wider uppercase font-cinzel">
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Customer Details</th>
                      <th className="p-4">Items / Details</th>
                      <th className="p-4">Total Amount</th>
                      <th className="p-4 text-center">Status / Payment</th>
                      <th className="p-4 text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDB743]/5 text-[#F4EFE3]/90">
                    {orders.filter(o => pipelineFilter === "All" || o.order_status === pipelineFilter).length === 0 ? (
                      <tr>
                        <td colSpan="7" className="p-8 text-center text-[#F4EFE3]/50 font-serif">
                          No {pipelineFilter !== "All" ? pipelineFilter.toLowerCase() : ""} customer orders found.
                        </td>
                      </tr>
                    ) : (
                      orders
                        .filter(o => pipelineFilter === "All" || o.order_status === pipelineFilter)
                        .map((o) => (
                          <tr key={o.id} className="hover:bg-[#DDB743]/5 transition-colors">
                            <td className="p-4 font-bold text-white">{o.id}</td>
                            <td className="p-4 text-[10px] text-[#F4EFE3]/60">
                              {new Date(o.created_at || o.orderDate).toLocaleString()}
                            </td>
                            <td className="p-4 text-left">
                               <p className="font-semibold text-white">{o.customer_name}</p>
                               <p className="text-[10px] text-[#F4EFE3]/60">Email: {o.customer_email}</p>
                               <p className="text-[10px] text-[#F4EFE3]/60">Phone: {o.phone_number}</p>
                               <p className="text-[10px] text-[#DDB743] font-mono">User ID: {o.customer_id || "Guest"}</p>
                               <p className="text-[10px] text-[#F4EFE3]/40 line-clamp-1 pt-1">Addr: {o.shipping_address}</p>
                             </td>
                            <td className="p-4 max-w-xs text-left">
                              <div className="space-y-1 text-[10px]">
                                {o.items && o.items.map((it, i) => (
                                  <div key={i} className="flex justify-between space-x-4">
                                    <span className="text-[#EADBB6]/80">{it.name} x {it.quantity}</span>
                                    <span className="text-white">₹{parseFloat(it.price * it.quantity).toFixed(2)}</span>
                                  </div>
                                ))}
                              </div>
                            </td>
                            <td className="p-4 font-bold text-[#DDB743]">
                              ₹ {parseFloat(o.total_amount || o.totalPrice).toFixed(2)}
                            </td>
                            <td className="p-4 text-center">
                              <div className="flex flex-col items-center space-y-2">
                                {/* Order preparation pipeline selector */}
                                <select
                                  value={o.order_status}
                                  onChange={(e) => handleOrderStatusChange(o.id, e.target.value)}
                                  className="bg-[#2C052B] border border-[#DDB743]/30 rounded px-2 py-1 text-[10px] text-white focus:outline-none focus:border-[#DDB743] cursor-pointer"
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="Confirmed">Confirmed</option>
                                  <option value="Preparing">Preparing</option>
                                  <option value="Shipped">Shipped</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>

                                {/* Payment status controller */}
                                <select
                                  value={o.payment_status}
                                  onChange={(e) => handleOrderPaymentStatusChange(o.id, e.target.value)}
                                  className={`border rounded px-2 py-0.5 text-[9px] uppercase font-bold focus:outline-none cursor-pointer bg-transparent ${
                                    o.payment_status === "Paid" 
                                      ? "border-green-500 text-green-400" 
                                      : "border-red-500 text-red-400"
                                  }`}
                                >
                                  <option value="Unpaid" className="bg-[#2C052B]">Unpaid</option>
                                  <option value="Paid" className="bg-[#2C052B]">Paid</option>
                                </select>
                              </div>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => setSelectedOrder(o)}
                                className="p-2 rounded border border-[#DDB743]/20 hover:bg-[#DDB743]/15 text-[#DDB743] transition-all cursor-pointer inline-flex items-center space-x-1 text-[10px]"
                              >
                                <Printer size={12} />
                                <span>Invoice</span>
                              </button>
                            </td>
                          </tr>
                        ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* 🖨️ PRINT INVOICE MODAL OVERLAY */}
              {selectedOrder && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-white text-black rounded-3xl p-8 max-w-lg w-full shadow-2xl relative">
                    
                    {/* Invoice Branding */}
                    <div className="text-center border-b border-gray-200 pb-4 mb-6">
                      <span className="font-kannada text-[10px] text-[#3C0A3B] block">ಶ್ರೀ ಮಂಜುನಾಥ ಸ್ವೀಟ್ಸ್</span>
                      <h3 className="font-cinzel text-base font-bold text-[#3C0A3B] tracking-wider uppercase mt-0.5">SRI MANJUNATHA SWEETS</h3>
                      <p className="text-[10px] font-serif text-gray-500 tracking-wider">Tradition of Purity, Taste of Heritage</p>
                      <p className="text-[10px] font-serif text-gray-400">Vasanth Nagar, Bengaluru, Karnataka</p>
                    </div>
                    
                    {/* Invoice Meta */}
                    <div className="grid grid-cols-2 text-left font-serif text-xs gap-y-1 mb-6 text-gray-600">
                      <div><strong className="text-black">Invoice ID:</strong> {selectedOrder.id}</div>
                      <div className="text-right">
                        <strong className="text-black">Date:</strong> {new Date(selectedOrder.created_at || selectedOrder.orderDate).toLocaleDateString()}
                      </div>
                      <div className="col-span-2 mt-2"><strong className="text-black">Customer:</strong> {selectedOrder.customer_name}</div>
                      <div className="col-span-2"><strong>Email:</strong> {selectedOrder.customer_email}</div>
                      <div className="col-span-2"><strong>Address:</strong> {selectedOrder.shipping_address}</div>
                    </div>

                    {/* Invoice Items */}
                    <table className="w-full text-left font-serif text-xs border-collapse mb-6">
                      <thead>
                        <tr className="border-b border-gray-300 font-bold text-black uppercase">
                          <th className="pb-2">Sweet Item</th>
                          <th className="pb-2 text-center">Qty</th>
                          <th className="pb-2 text-right">Price</th>
                          <th className="pb-2 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedOrder.items && selectedOrder.items.map((it, i) => (
                          <tr key={i} className="border-b border-gray-100 text-gray-700">
                            <td className="py-2">{it.name}</td>
                            <td className="py-2 text-center">{it.quantity}</td>
                            <td className="py-2 text-right">₹{parseFloat(it.price).toFixed(2)}</td>
                            <td className="py-2 text-right">₹{parseFloat(it.price * it.quantity).toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {/* Total */}
                    <div className="flex justify-between items-center border-t-2 border-dashed border-gray-300 pt-4 mb-8 font-serif">
                      <span className="text-sm font-bold uppercase">Grand Total:</span>
                      <span className="text-lg font-bold text-[#3C0A3B]">
                        ₹ {parseFloat(selectedOrder.total_amount || selectedOrder.totalPrice).toFixed(2)}
                      </span>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={() => setSelectedOrder(null)}
                        className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 text-xs font-serif font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Close
                      </button>
                      <button
                        onClick={() => window.print()}
                        className="bg-[#3C0A3B] text-white px-6 py-2 rounded-full hover:opacity-90 text-xs font-serif font-bold uppercase tracking-wider inline-flex items-center space-x-2 cursor-pointer"
                      >
                        <Printer size={12} />
                        <span>Print Invoice</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* ==============================================
              VIEW 5: CUSTOMER PROFILES
             ============================================== */}
          {activeTab === "Customer Profiles" && (
            <div className="space-y-6 text-left animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="font-cinzel text-sm font-bold tracking-widest text-[#DDB743] uppercase">Customer Directory</h3>
                <input
                  type="text"
                  placeholder="Search by name, email or phone..."
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="bg-[#2C052B]/60 border border-[#DDB743]/30 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-[#DDB743] w-full sm:w-64 font-serif"
                />
              </div>

              <div className="bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl overflow-hidden shadow-md">
                <table className="w-full text-left font-serif text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#2C052B] border-b border-[#DDB743]/20 text-[#DDB743] text-[10px] tracking-wider uppercase font-cinzel">
                      <th className="p-4">Customer Name</th>
                      <th className="p-4">Email Address</th>
                      <th className="p-4">Phone Number</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 text-center">Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDB743]/5 text-[#F4EFE3]/90">
                    {users
                      .filter(u => 
                        !customerSearch || 
                        u.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
                        u.email.toLowerCase().includes(customerSearch.toLowerCase()) ||
                        (u.phone_number && u.phone_number.includes(customerSearch))
                      )
                      .map((u) => (
                        <tr key={u.id} className="hover:bg-[#DDB743]/5 transition-colors">
                          <td className="p-4 font-bold text-white">{u.name}</td>
                          <td className="p-4">{u.email}</td>
                          <td className="p-4 font-mono">{u.phone_number || "N/A"}</td>
                          <td className="p-4 text-center">
                            <span className={`px-2.5 py-0.5 rounded text-[10px] font-semibold border ${
                              u.is_verified 
                                ? "bg-green-500/10 border-green-500/30 text-green-400" 
                                : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                            }`}>
                              {u.is_verified ? "Verified" : "Pending OTP"}
                            </span>
                          </td>
                          <td className="p-4 text-center font-semibold text-[#DDB743] uppercase text-[10px] tracking-wider">
                            {u.role}
                          </td>
                        </tr>
                      ))}
                    {users.length === 0 && (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-[#F4EFE3]/50">
                          No registered customer profiles found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==============================================
              VIEW 6: SALES REPORTS
             ============================================== */}
          {activeTab === "Sales Reports" && (
            <div className="space-y-8 text-left animate-fadeIn">
              <h3 className="font-cinzel text-sm font-bold tracking-widest text-[#DDB743] uppercase">Live Performance Analytics</h3>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-5 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-serif tracking-widest text-[#EADBB6]/60 uppercase block">Total Active Sales</span>
                    <span className="text-2xl font-bold font-serif text-white">
                      ₹ {confirmedSales.reduce((sum, o) => sum + Number(o.total_amount || 0), 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-green-500/10 text-green-400">
                    <TrendingUp size={24} />
                  </div>
                </div>

                <div className="bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-5 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-serif tracking-widest text-[#EADBB6]/60 uppercase block">Average Order Value (AOV)</span>
                    <span className="text-2xl font-bold font-serif text-white">₹ {salesAOV.toFixed(2)}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#DDB743]/10 text-[#DDB743]">
                    <DollarSign size={24} />
                  </div>
                </div>

                <div className="bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-5 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-serif tracking-widest text-[#EADBB6]/60 uppercase block">Total Orders Count</span>
                    <span className="text-2xl font-bold font-serif text-white">{confirmedSales.length} orders</span>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                    <ListOrdered size={24} />
                  </div>
                </div>
              </div>

              {/* Best Seller List */}
              <div className="bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl p-6 max-w-2xl">
                <h4 className="font-cinzel text-xs font-bold text-[#DDB743] tracking-widest uppercase mb-4">Top 5 Best Selling Sweets</h4>
                <div className="space-y-4 font-serif">
                  {topSellers.map((item, index) => (
                    <div key={index} className="flex justify-between items-center border-b border-[#DDB743]/5 pb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-bold text-[#DDB743] font-mono"># {index + 1}</span>
                        <span className="text-white text-xs font-semibold">{item.name}</span>
                      </div>
                      <span className="text-xs bg-[#DDB743]/10 border border-[#DDB743]/30 px-3 py-1 rounded-full text-[#DDB743] font-bold">
                        {item.quantity} units sold
                      </span>
                    </div>
                  ))}
                  {topSellers.length === 0 && (
                    <p className="text-xs text-[#F4EFE3]/50 py-4 text-center">No transactions recorded yet to compile rankings.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==============================================
              VIEW 7: COUPONS & OFFERS
             ============================================== */}
          {activeTab === "Coupons & Offers" && (
            <div className="space-y-6 text-left animate-fadeIn">
              <h3 className="font-cinzel text-sm font-bold tracking-widest text-[#DDB743] uppercase">Coupon Management</h3>
              
              {/* Coupon Form */}
              <div className="bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-6 max-w-xl">
                <h4 className="font-cinzel text-xs font-bold text-[#DDB743] tracking-widest uppercase mb-4">Create New Coupon</h4>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newCoupon.code || !newCoupon.value || !newCoupon.minOrder) return;
                    const cleanCode = newCoupon.code.toUpperCase().replace(/\s+/g, "");
                    const isDup = coupons.some(c => c.code === cleanCode);
                    if (isDup) {
                      alert("A coupon with this code already exists.");
                      return;
                    }
                    const codeObj = {
                      id: `coupon-${Date.now()}`,
                      code: cleanCode,
                      value: Number(newCoupon.value),
                      minOrder: Number(newCoupon.minOrder),
                      active: newCoupon.active
                    };
                    setCoupons([...coupons, codeObj]);
                    setNewCoupon({ code: "", value: "", minOrder: "1499", active: true });
                    alert("Coupon created successfully!");
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-serif"
                >
                  <div className="space-y-1.5">
                    <label className="text-[#EADBB6]/80 tracking-wider">Coupon Code *</label>
                    <input
                      type="text"
                      required
                      value={newCoupon.code}
                      onChange={e => setNewCoupon({ ...newCoupon, code: e.target.value })}
                      placeholder="e.g. DIWALI200"
                      className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#DDB743] uppercase font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[#EADBB6]/80 tracking-wider">Discount Value (₹) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={newCoupon.value}
                      onChange={e => setNewCoupon({ ...newCoupon, value: e.target.value })}
                      placeholder="e.g. 200"
                      className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#DDB743]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[#EADBB6]/80 tracking-wider">Minimum Order (₹) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={newCoupon.minOrder}
                      onChange={e => setNewCoupon({ ...newCoupon, minOrder: e.target.value })}
                      placeholder="e.g. 1499"
                      className="w-full bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#DDB743]"
                    />
                  </div>

                  <div className="flex items-center space-x-2 pt-6">
                    <input
                      type="checkbox"
                      id="coupon_active"
                      checked={newCoupon.active}
                      onChange={e => setNewCoupon({ ...newCoupon, active: e.target.checked })}
                      className="w-4 h-4 rounded accent-[#DDB743]"
                    />
                    <label htmlFor="coupon_active" className="text-[#EADBB6]/80 select-none cursor-pointer">Activate immediately</label>
                  </div>

                  <div className="sm:col-span-2 pt-2">
                    <button type="submit" className="gold-button-gradient text-[#3C0A3B] font-bold py-2.5 rounded-xl uppercase tracking-wider text-xs font-serif w-full active:scale-[0.98] cursor-pointer">
                      Create Coupon Code
                    </button>
                  </div>
                </form>
              </div>

              {/* Coupons List */}
              <div className="bg-[#2C052B]/30 border border-[#DDB743]/15 rounded-2xl overflow-hidden shadow-md">
                <table className="w-full text-left font-serif text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#2C052B] border-b border-[#DDB743]/20 text-[#DDB743] text-[10px] tracking-wider uppercase font-cinzel">
                      <th className="p-4">Coupon Code</th>
                      <th className="p-4">Discount (INR)</th>
                      <th className="p-4">Min Order limit</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDB743]/5 text-[#F4EFE3]/90">
                    {coupons.map((c) => (
                      <tr key={c.id} className="hover:bg-[#DDB743]/5 transition-colors">
                        <td className="p-4 font-bold text-white font-mono text-sm uppercase">{c.code}</td>
                        <td className="p-4 font-semibold text-green-400">₹ {c.value.toFixed(2)}</td>
                        <td className="p-4">₹ {c.minOrder.toFixed(2)}</td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => {
                              setCoupons(coupons.map(x => x.id === c.id ? { ...x, active: !x.active } : x));
                            }}
                            className={`px-3 py-1 rounded-full text-[10px] font-bold border cursor-pointer ${
                              c.active 
                                ? "bg-green-500/10 border-green-500/30 text-green-400" 
                                : "bg-red-500/10 border-red-500/30 text-red-400"
                            }`}
                          >
                            {c.active ? "Active" : "Disabled"}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete coupon code '${c.code}'?`)) {
                                setCoupons(coupons.filter(x => x.id !== c.id));
                              }
                            }}
                            className="text-red-400 hover:text-red-300 transition-colors p-2 rounded border border-red-500/20 hover:bg-red-500/10 cursor-pointer"
                          >
                            <Trash2 size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {coupons.length === 0 && (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-[#F4EFE3]/50">
                          No coupons currently configured.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==============================================
              VIEW 8: SETTINGS
             ============================================== */}
          {activeTab === "Settings" && (
            <div className="space-y-6 text-left max-w-xl font-serif text-xs animate-fadeIn">
              <h3 className="font-cinzel text-sm font-bold tracking-widest text-[#DDB743] uppercase">Operations Settings</h3>
              
              <div className="bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-6 space-y-6">
                
                {/* Min order rule setting */}
                <div className="space-y-2">
                  <label className="text-[#EADBB6]/80 tracking-wider font-bold block">Minimum Order Value Limit (INR) *</label>
                  <div className="flex gap-3">
                    <input
                      type="number"
                      min="0"
                      value={minOrderValue}
                      onChange={(e) => setMinOrderValue(Number(e.target.value))}
                      className="bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 text-white text-xs focus:outline-none focus:border-[#DDB743] w-32"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        localStorage.setItem("minOrderValue", minOrderValue);
                        alert(`Minimum order value set to ₹${minOrderValue} successfully.`);
                      }}
                      className="gold-button-gradient text-[#3C0A3B] px-5 py-2.5 rounded-lg font-bold uppercase tracking-wider text-[10px] active:scale-95 cursor-pointer font-serif"
                    >
                      Save Limit
                    </button>
                  </div>
                  <p className="text-[10px] text-[#F4EFE3]/50 mt-1">Enforced globally across both user checkout and backend API gateways.</p>
                </div>

                {/* Support Email Setting */}
                <div className="space-y-2 border-t border-[#DDB743]/10 pt-4">
                  <label className="text-[#EADBB6]/80 tracking-wider font-bold block">Customer Support Email *</label>
                  <div className="flex gap-3">
                    <input
                      type="email"
                      value={supportEmail}
                      onChange={(e) => setSupportEmail(e.target.value)}
                      className="bg-[#3C0A3B]/60 border border-[#DDB743]/30 rounded-lg p-2.5 text-white text-xs focus:outline-none focus:border-[#DDB743] flex-grow"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        localStorage.setItem("supportEmail", supportEmail);
                        alert(`Support Email configured to '${supportEmail}' successfully.`);
                      }}
                      className="gold-button-gradient text-[#3C0A3B] px-5 py-2.5 rounded-lg font-bold uppercase tracking-wider text-[10px] active:scale-95 cursor-pointer font-serif"
                    >
                      Save Email
                    </button>
                  </div>
                </div>

                {/* Store Status Setting */}
                <div className="space-y-2 border-t border-[#DDB743]/10 pt-4">
                  <label className="text-[#EADBB6]/80 tracking-wider font-bold block">Store Status Mode</label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => {
                        const next = !storeOpen;
                        setStoreOpen(next);
                        localStorage.setItem("storeOpen", next);
                      }}
                      className={`px-4 py-1.5 rounded-full border text-[10px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                        storeOpen 
                          ? "bg-green-500/10 border-green-500/30 text-green-400" 
                          : "bg-red-500/10 border-red-500/30 text-red-400"
                      }`}
                    >
                      {storeOpen ? "STORE OPEN & ACTIVE" : "HOLIDAY / MAINTENANCE MODE"}
                    </button>
                  </div>
                  <p className="text-[10px] text-[#F4EFE3]/50">Holiday Mode prevents placing catalog orders without disabling product detail searches.</p>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
