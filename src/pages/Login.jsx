import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoMailOutline, IoLockClosedOutline, IoEyeOutline, IoEyeOffOutline, IoShieldOutline } from "react-icons/io5";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email/username and password.");
      return;
    }
    // Simulate login success
    localStorage.setItem("login", "true");
    navigate("/dashboard/client-management");
  };

  return (
    <div 
      style={{
        background: "linear-gradient(135deg, rgb(12, 13, 29) 0%, rgb(14, 24, 49) 50%, rgb(23, 34, 68) 100%)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingLeft: "16px",
        paddingRight: "16px",
      }}
      className="relative w-full flex flex-col justify-center items-center overflow-hidden font-sans"
    >
      {/* Background Radial Glow */}
      <div className="absolute w-[800px] h-[800px] bg-[#1d3557]/05 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-[420px]">
        <form
          onSubmit={handleLogin}
          className="bg-[#0c1220] border border-white/5 p-8 rounded-2xl shadow-2xl shadow-black/40 flex flex-col items-center"
        >
          {/* Blue Shield Emblem */}
          <div className="bg-[#3b82f6] p-4 rounded-2xl shadow-lg shadow-blue-500/20 mb-4 flex items-center justify-center">
            <IoShieldOutline className="text-3xl text-white" />
          </div>

          {/* Heading */}
          <h1 className="text-white text-2xl font-bold tracking-tight text-center">
            Admin Portal
          </h1>
          <p className="text-gray-400 text-xs text-center mt-1.5 font-normal tracking-wide">
            Secure access to administrative dashboard
          </p>

          {error && (
            <div className="w-full mt-4 text-[11px] font-semibold text-center text-red-400 bg-red-500/10 border border-red-500/20 py-2 rounded-xl">
              {error}
            </div>
          )}

          {/* Email / Username field */}
          <div className="w-full mt-6 text-left">
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-1">
              Email
            </label>
            <div className="relative mt-1">
              <IoMailOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or username"
                className="w-full pl-11 pr-4 py-2.5 bg-[#090d19] border border-[#16223f] focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-xl text-white text-sm outline-none transition-all duration-200 placeholder-gray-600 font-sans"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="w-full mt-5 text-left">
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative mt-1">
              <IoLockClosedOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-11 pr-11 py-2.5 bg-[#090d19] border border-[#16223f] focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] rounded-xl text-white text-sm outline-none transition-all duration-200 placeholder-gray-600 font-sans"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-lg hover:text-gray-300 transition-colors"
              >
                {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white font-semibold py-3 rounded-xl mt-7 transition-all duration-200 active:scale-[0.98] shadow-lg shadow-blue-500/10 cursor-pointer font-sans text-sm"
          >
            Sign in to Dashboard
          </button>
        </form>
      </div>

      {/* Copyright Footer */}
      <div className="relative z-10 text-gray-600 text-xs text-center mt-6 tracking-wide font-sans font-medium">
        © 2026 Addaplay Admin Portal. All rights reserved.
      </div>
    </div>
  );
}