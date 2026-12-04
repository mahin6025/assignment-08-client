"use client"; // ✅ ক্লায়েন্ট কম্পোনেন্ট হিসেবে ডিক্লেয়ার করা হলো

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/app/context/AuthContext'; // ✅ useAuth ইমপোর্ট করা হলো

export default function HeroBanner() {
  const { user } = useAuth(); // ✅ ইউজার লগইন করা আছে কিনা চেক করা হলো

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
      
      {/* Top Small Text with Lines */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
        <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#002b6b] uppercase">
          Together for a Warmer Winter
        </span>
        <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
      </div>

      {/* Main Heading */}
      <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold text-[#1a73e8] mb-3 tracking-tight">
        WinterAid
      </h1>

      {/* Subheading */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#002b6b] mb-6">
        Spreading Warmth, Sharing Kindness
      </h2>

      {/* Paragraph */}
      <p className="text-base sm:text-lg text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
        Let us stand together to help those in need<br className="hidden sm:block" />
        and make this winter a little warmer.
      </p>

      {/* ✅ কন্ডিশনাল বাটন: লগইন না থাকলে Register, থাকলে Explore Events */}
      {!user ? (
        <Link 
          href="/register" 
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0b2d6b] text-white font-semibold text-base hover:bg-[#081f4b] transition-all duration-200 hover:scale-105"
        >
          <span>Register Now</span>
          <ArrowRight size={18} />
        </Link>
      ) : (
        <Link 
          href="/events" 
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0b2d6b] text-white font-semibold text-base hover:bg-[#081f4b] transition-all duration-200 hover:scale-105"
        >
          <span>Explore Events</span>
          <ArrowRight size={18} />
        </Link>
      )}

    </section>
  );
}