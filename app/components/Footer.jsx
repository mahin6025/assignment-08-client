"use client";
import Image from 'next/image';
import Link from 'next/link';
// 1. Only import the standard (non-brand) icons from lucide-react
import { Mail, Search, Phone } from 'lucide-react';
// 2. Import the brand icons from react-icons
import { FaFacebookF, FaYoutube, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      
      {/* ================= SEARCH BANNER ================= */}
     

      <div className="w-full h-px bg-slate-100"></div>

      {/* ================= MAIN FOOTER LINKS ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          
          {/* Column 1: Brand Logo & Tagline */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 lg:pr-8">
            <Image src="/logo.png" alt="WinterAid Logo" width={50} height={50} className="object-contain" />
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-[#0f4c9c] leading-tight mb-1">WinterAid</h2>
              <p className="text-[10px] sm:text-xs font-semibold tracking-wide text-[#1a73e8] uppercase">Together for a Warmer Winter</p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-center sm:items-start lg:border-l lg:border-slate-200 lg:pl-8">
            <h4 className="text-base font-bold text-[#0b2d6b] mb-4">Quick Links</h4>
            <Link href="/events" className="text-sm text-slate-500 hover:text-[#1a73e8] transition-colors">Upcoming Event</Link>
          </div>

          {/* Column 3: Social Media (UPDATED with react-icons) */}
          <div className="flex flex-col items-center sm:items-start lg:border-l lg:border-slate-200 lg:pl-8">
            <h4 className="text-base font-bold text-[#0b2d6b] mb-4">Follow Us</h4>
            <div className="flex items-center gap-2.5">
              <Link href="#" className="w-8 h-8 rounded-full bg-[#0b2d6b] flex items-center justify-center text-white hover:bg-[#1a73e8] transition-colors">
                <FaFacebookF size={14} />
              </Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-[#0b2d6b] flex items-center justify-center text-white hover:bg-[#1a73e8] transition-colors">
                <FaYoutube size={16} />
              </Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-[#0b2d6b] flex items-center justify-center text-white hover:bg-[#1a73e8] transition-colors">
                <FaTwitter size={16} />
              </Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-[#0b2d6b] flex items-center justify-center text-white hover:bg-[#1a73e8] transition-colors">
                <FaInstagram size={16} />
              </Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-[#0b2d6b] flex items-center justify-center text-white hover:bg-[#1a73e8] transition-colors">
                <FaLinkedinIn size={15} />
              </Link>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div className="flex flex-col items-center sm:items-start lg:border-l lg:border-slate-200 lg:pl-8">
            <h4 className="text-base font-bold text-[#0b2d6b] mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:support@winteraid.org" className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#1a73e8] transition-colors">
                <Mail size={16} className="text-[#1a73e8]" />
                support@winteraid.org
              </a>
              <a href="tel:+8801234567890" className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#1a73e8] transition-colors">
                <Phone size={16} className="text-[#1a73e8]" />
                +880 1234 567890
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ================= BOTTOM COPYRIGHT BAR ================= */}
      <div className="w-full h-px bg-slate-100"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">© 2026 WinterAid. All rights reserved.</p>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <Link href="/privacy" className="hover:text-[#0b2d6b] transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-[#0b2d6b] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}