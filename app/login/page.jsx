"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { authClient } from "../lib/auth-client"; // ✅ ADDED: Import Better Auth Client

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { login } = useAuth(); 

  // ✅ CORRECTED: Made async and connected to Better Auth
  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      // 1. Sign in using Better Auth (This creates the secure session cookie)
      const { data, error } = await authClient.signIn.email({
        email: email,
        password: password,
      });

      // 2. Handle errors (e.g., wrong password)
      if (error) {
        alert(error.message || "Invalid email or password");
        return;
      }

      // 3. Update your custom context so the Navbar changes to Profile
      login({
        name: data.user.name || "Winter Aid User",
        email: data.user.email,
        image: data.user.image
      }); 

      // 4. Redirect to home page
      router.push("/");
      
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong during login.");
    }
  };

  // ✅ ADDED: Function for Google Sign-In
  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/", // Where to go after successful login
      });
    } catch (err) {
      console.error("Google login error:", err);
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center px-4 py-10">
      <div className="relative w-full max-w-[420px] bg-gradient-to-b from-white/90 to-blue-50/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-2 border-[#186492]/40">
        <button className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" /><path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="flex flex-col items-center mt-2 mb-6">
          <Image src="/logo.png" alt="WinterAid Logo" width={80} height={80} className="object-contain mb-2" />
          <h1 className="text-3xl font-extrabold text-[#186492] tracking-tight">WinterAid</h1>
          <div className="flex items-center w-full max-w-[280px] mt-3 gap-3">
            <div className="h-px bg-blue-200 flex-1"></div>
            <span className="text-[13px] text-slate-500 font-medium whitespace-nowrap">Together for a Warmer Winter</span>
            <div className="h-px bg-blue-200 flex-1"></div>
          </div>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-[#0C3A5E] mb-1">Welcome Back!</h2>
          <p className="text-sm text-slate-500 font-medium">Login to continue and help those in need.</p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div className="relative flex items-center">
            <div className="absolute left-4 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/70 border border-white focus:outline-none focus:ring-2 focus:ring-[#186492]/30 text-slate-700 placeholder-slate-400 font-medium shadow-sm transition-all"
            />
          </div>

          <div className="relative flex items-center">
            <div className="absolute left-4 text-[#186492]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-12 pr-12 py-3.5 rounded-full bg-white/70 border border-white focus:outline-none focus:ring-2 focus:ring-[#186492]/30 text-slate-700 placeholder-slate-400 font-medium shadow-sm transition-all"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 text-slate-400 hover:text-[#186492] transition-colors">
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" /></svg>
              )}
            </button>
          </div>

          <button type="submit" className="w-full bg-[#0C3A5E] hover:bg-[#092c48] text-white py-3.5 rounded-full font-bold text-[17px] shadow-md transition-colors flex items-center justify-center gap-2 mt-2">
            Sign In
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="h-px bg-slate-300/60 flex-1"></div>
          <span className="text-xs font-bold text-slate-400 tracking-wider">OR</span>
          <div className="h-px bg-slate-300/60 flex-1"></div>
        </div>

        {/* ✅ CORRECTED: Connected the Google button to Better Auth */}
        <button 
          type="button" 
          onClick={handleGoogleLogin}
          className="w-full bg-white/80 hover:bg-white text-slate-700 border border-white py-3.5 rounded-full font-semibold text-[15px] shadow-sm transition-colors flex items-center justify-center gap-3"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22" height="22">
            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
          </svg>
          Sign in with Google
        </button>

        <p className="text-center mt-6 text-sm text-[#0C3A5E] font-medium">
          Do not have an account?{" "}
          <Link href="/register" className="text-[#186492] hover:underline font-bold">
            Register here.
          </Link>
        </p>
      </div>
    </div>
  );
}