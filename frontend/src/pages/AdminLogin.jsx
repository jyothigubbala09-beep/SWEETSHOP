import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ArrowLeft, Sparkles, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // Validate owner credentials
    if (email === "prakasha.kg22@gmail.com" && password === "SMS_Owner_2026!") {
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/admin");
    } else {
      setError("Invalid administrative credentials. Please verify and try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#3C0A3B] text-white flex flex-col justify-center items-center relative px-4">
      {/* Background SVG Grid pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"50\" height=\"50\" viewBox=\"0 0 50 50\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M24 14h2v10h10v2H26v10h-2V26H14v-2h10V14z\" fill=\"%23DDB743\" fill-opacity=\"0.02\" fill-rule=\"evenodd\"/%3E%3C/svg%3E')" }}></div>

      {/* Back to main website link */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 inline-flex items-center space-x-1.5 text-[#DDB743] hover:text-[#F4EFE3] text-sm font-serif transition-colors"
      >
        <ArrowLeft size={16} />
        <span>Return to Shop</span>
      </Link>

      {/* Login Card wrapper */}
      <div className="max-w-md w-full bg-[#2C052B]/40 backdrop-blur-md border border-[#DDB743]/30 rounded-3xl p-8 shadow-2xl relative z-10 text-center">
        
        {/* Decorative corner graphics */}
        <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t-2 border-l-2 border-[#DDB743]/40"></div>
        <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t-2 border-r-2 border-[#DDB743]/40"></div>
        <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b-2 border-l-2 border-[#DDB743]/40"></div>
        <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b-2 border-r-2 border-[#DDB743]/40"></div>

        {/* Brand header details */}
        <div className="space-y-2 mb-8">
          <img 
            src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png" 
            alt="Sri Manjunatha Sweets Logo" 
            className="h-16 w-auto object-contain mx-auto mb-4"
          />
          <span className="font-kannada text-xs font-semibold tracking-wider text-[#DDB743] block">ಶ್ರೀ ಮಂಜುನಾಥ ಸ್ವೀಟ್ಸ್</span>
          <h2 className="font-cinzel text-xl md:text-2xl font-bold tracking-widest text-white">ADMIN PORTAL</h2>
          <span className="font-serif text-[10px] tracking-wider text-[#EADBB6]/60 italic block">Restricted Operations Authentication</span>
        </div>

        {/* Error panel */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/40 rounded-xl p-3 flex items-start space-x-2 text-left mb-6">
            <AlertTriangle size={14} className="text-red-400 shrink-0 mt-0.5" />
            <span className="font-serif text-xs text-red-400 leading-normal">{error}</span>
          </div>
        )}

        {/* Secure Form */}
        <form onSubmit={handleLogin} className="space-y-5 text-left font-serif text-xs">
          
          <div className="space-y-1.5">
            <label className="text-[#EADBB6]/80 tracking-wider font-semibold uppercase">Console Email</label>
            <div className="relative">
              <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#DDB743]/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#DDB743]/30 rounded-xl pl-10 pr-4 py-3 focus:border-[#DDB743] focus:outline-none text-black text-xs placeholder:text-gray-400"
                placeholder="prakasha.kg22@gmail.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[#EADBB6]/80 tracking-wider font-semibold uppercase">Access Password</label>
            <div className="relative">
              <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#DDB743]/60" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-[#DDB743]/30 rounded-xl pl-10 pr-4 py-3 focus:border-[#DDB743] focus:outline-none text-black text-xs placeholder:text-gray-400"
                placeholder="••••••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full font-serif font-bold uppercase tracking-widest text-[#3C0A3B] bg-[#DDB743] hover:bg-[#DDB743]/90 active:scale-[0.98] transition-all rounded-xl py-3 mt-4 text-xs shadow-md flex items-center justify-center space-x-1.5"
          >
            <Sparkles size={14} />
            <span>Secure Login</span>
          </button>
        </form>

        {/* Credentials guide subtext */}
        <div className="mt-8 pt-4 border-t border-[#DDB743]/10 font-serif text-[10px] text-[#F4EFE3]/50 leading-relaxed text-center">
          <p className="font-semibold text-[#DDB743]/80">Demo Credentials:</p>
          <p>Email: <span className="text-[#F4EFE3]/80">prakasha.kg22@gmail.com</span></p>
          <p>Password: <span className="text-[#F4EFE3]/80">SMS_Owner_2026!</span></p>
        </div>

      </div>
    </div>
  );
}
