"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { authClient } from "@/app/lib/auth-client"; 
import { toast } from 'sonner'; // ✅ Toast ইমপোর্ট করা হলো
import { createAuthClient } from "better-auth/client";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { login } = useAuth(); 

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const { data, error } = await authClient.signIn.email({
        email: email,
        password: password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password"); // ✅ এরর নোটিফিকেশন
        return;
      }

      login({
        name: data.user.name || "Winter Aid User",
        email: data.user.email,
        image: data.user.image
      }); 

      toast.success("Logged in successfully! 🎉"); // ✅ সাকসেস নোটিফিকেশন
      router.push("/");
      
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Something went wrong during login."); // ✅ নেটওয়ার্ক এরর নোটিফিকেশন
    }
  };
  const signIn = async () => {
    const data = await authClient.signIn.social({
        provider: "github"
    })
}

  // const handleGoogleLogin = async () => {
  //   try {
  //     await authClient.signIn.social({
  //       provider: "google",
  //       callbackURL: "/",
  //     });
  //   } catch (err) {
  //     console.error("Google login error:", err);
  //     toast.error("Google sign-in failed. Please try again."); // ✅ এরর নোটিফিকেশন
  //   }
  // };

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

        <button 
          type="button" 
          onClick={signIn}
          className="w-full bg-white/80 hover:bg-white text-slate-700 border border-white py-3.5 rounded-full font-semibold text-[15px] shadow-sm transition-colors flex items-center justify-center gap-3"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
  Sign in with GitHub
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