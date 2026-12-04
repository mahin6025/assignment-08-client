"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client"; // ✅ Path check koro

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  
  // ✅ ADDED: Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // ✅ ADDED: Register handler
  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Better Auth diye real registration
      const { data, error } = await authClient.signUp.email({
        email: email,
        password: password,
        name: name,
        image: image || undefined, // Optional image URL
      });

      if (error) {
        alert(error.message || "Registration failed");
        setIsLoading(false);
        return;
      }

      alert("Registration successful! Please login.");
      router.push("/login"); // Login page e pathiye dao
      
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center px-4 py-8">
      
      {/* Main Card */}
      <div className="relative w-full max-w-[420px] bg-gradient-to-b from-white/90 to-blue-50/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-2 border-[#186492]/40">
        
        {/* Header / Logo */}
        <div className="flex flex-col items-center mb-6">
          <Image
            src="/logo.png"
            alt="WinterAid Logo"
            width={80}
            height={80}
            className="object-contain mb-2"
          />
          <h1 className="text-3xl font-extrabold text-[#186492] tracking-tight">WinterAid</h1>
          
          {/* Subtitle with Lines */}
          <div className="flex items-center w-full max-w-[280px] mt-2 gap-3">
            <div className="h-px bg-blue-200 flex-1"></div>
            <span className="text-[13px] text-slate-500 font-medium whitespace-nowrap">Together for a Warmer Winter</span>
            <div className="h-px bg-blue-200 flex-1"></div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-[#0C3A5E] mb-1">Create Your Account</h2>
          <p className="text-sm text-slate-500 font-medium">Join us in spreading warmth this winter.</p>
        </div>

        {/* Form */}
        {/* ✅ ADDED: onSubmit handler */}
        <form className="space-y-4" onSubmit={handleRegister}>
          
          {/* Full Name Input */}
          <div className="relative flex items-center">
            <div className="absolute left-4 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/70 border border-white focus:outline-none focus:ring-2 focus:ring-[#186492]/30 text-slate-700 placeholder-slate-400 font-medium shadow-sm transition-all"
            />
          </div>

          {/* Email Input */}
          <div className="relative flex items-center">
            <div className="absolute left-4 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </div>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/70 border border-white focus:outline-none focus:ring-2 focus:ring-[#186492]/30 text-slate-700 placeholder-slate-400 font-medium shadow-sm transition-all"
            />
          </div>

          {/* Profile Picture URL Input */}
          <div>
            <div className="relative flex items-center">
              <div className="absolute left-4 text-[#186492]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                </svg>
              </div>
              <input
                type="url"
                placeholder="Profile Picture URL (Optional)"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/70 border border-white focus:outline-none focus:ring-2 focus:ring-[#186492]/30 text-slate-700 placeholder-slate-400 font-medium shadow-sm transition-all"
              />
            </div>
            <p className="text-xs text-[#186492]/70 font-medium ml-2 mt-1.5">
              Enter a direct link to your profile picture
            </p>
          </div>

          {/* Password Input */}
          <div className="relative flex items-center">
            <div className="absolute left-4 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-12 pr-12 py-3 rounded-2xl bg-white/70 border border-white focus:outline-none focus:ring-2 focus:ring-[#186492]/30 text-slate-700 placeholder-slate-400 font-medium shadow-sm transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-[#186492] hover:text-[#0C3A5E] transition-colors"
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
              )}
            </button>
          </div>

          {/* Password Requirements Box */}
          <div className="bg-[#E8F0FA]/70 rounded-2xl p-4 text-sm space-y-2 border border-white/50">
            <div className="flex items-center gap-2 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              <span className="text-slate-600 font-medium">At least 8 characters</span>
            </div>
            <div className="flex items-center gap-2 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              <span className="text-slate-600 font-medium">Include an uppercase letter (A-Z)</span>
            </div>
            <div className="flex items-center gap-2 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              <span className="text-slate-600 font-medium">Include a lowercase letter (a-z)</span>
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0C3A5E] hover:bg-[#092c48] text-white py-3.5 rounded-2xl font-bold text-[17px] shadow-md transition-colors flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>
            </svg>
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-5">
          <div className="h-px bg-slate-300/60 flex-1"></div>
          <span className="text-xs font-bold text-slate-400 tracking-wider">or</span>
          <div className="h-px bg-slate-300/60 flex-1"></div>
        </div>

        {/* Footer Link */}
        <p className="text-center text-[14px] text-[#0C3A5E] font-medium">
          Already have an account?{" "}
          <Link href="/login" className="text-[#186492] hover:underline font-bold">
            Login here.
          </Link>
        </p>

      </div>
    </div>
  );
}