import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    // মেইন ফুটার কন্টেইনার (ব্যাকগ্রাউন্ড কালার এবং পজিশন)
    <footer className="relative w-full bg-[#EAF2FA] pt-24 pb-8 mt-20 overflow-hidden text-[#0C3A5E]">
      
      {/* ১. উপরের ঢেউ (Wave Effect) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-[#F8FAFC]" // উপরের অংশের কালার
          ></path>
        </svg>
      </div>

      {/* ২. ব্যাকগ্রাউন্ড ডেকোরেশন (গাছ ও স্নোফ্লেক) */}
      <div className="absolute top-10 right-10 opacity-30 pointer-events-none">
        {/* Snowflake Icon */}
        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#186492" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>
      </div>

      {/* ৩. মেইন কন্টেন্ট এরিয়া */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Column 1: Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <Image
                src="/logo.png"
                alt="WinterAid Logo"
                width={60}
                height={60}
                className="object-contain"
              />
              <h2 className="text-3xl font-extrabold text-[#186492] tracking-tight">WinterAid</h2>
            </div>
            
            <div className="flex items-center gap-2 mb-6 opacity-80 w-full md:w-auto justify-center md:justify-start">
              <div className="h-px w-6 bg-[#186492]"></div>
              <span className="text-[12px] font-semibold tracking-wide uppercase">Together for a Warmer Winter</span>
              <div className="h-px w-6 bg-[#186492]"></div>
            </div>

            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8 max-w-xs">
              WinterAid is a community-driven platform that spreads kindness, connects people, and brings warmth to those in need.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { name: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { name: "Youtube", path: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17 M10 15l5-3-5-3z" },
                { name: "X", path: "M18 6 6 18 M6 6l12 12" },
                { name: "Linkedin", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" },
                { name: "Instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z" }
              ].map((social) => (
                <a key={social.name} href="#" className="w-9 h-9 rounded-full bg-[#186492] flex items-center justify-center text-white hover:bg-[#0C3A5E] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
              <h3 className="text-lg font-bold">Quick Navigation</h3>
            </div>
            <div className="h-px w-16 bg-[#186492]/30 mb-4"></div>
            <ul className="space-y-3">
              {["Home", "About Us", "How It Works", "Donate", "Impact", "FAQs"].map((item) => (
                <li key={item}>
                  <Link href="#" className="flex items-center gap-2 text-slate-600 hover:text-[#186492] font-medium transition-colors text-[15px]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              <h3 className="text-lg font-bold">Useful Links</h3>
            </div>
            <div className="h-px w-16 bg-[#186492]/30 mb-4"></div>
            <ul className="space-y-3">
              {["Terms & Conditions", "Privacy Policy", "Community Guidelines", "Help Center", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href="#" className="flex items-center gap-2 text-slate-600 hover:text-[#186492] font-medium transition-colors text-[15px]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <h3 className="text-lg font-bold">Contact Us</h3>
            </div>
            <div className="h-px w-16 bg-[#186492]/30 mb-4"></div>
            
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3 text-slate-600 text-[15px] font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>123 Winter Street,<br/>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600 text-[15px] font-medium hover:text-[#186492] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                support@winteraid.org
              </li>
              <li className="flex items-center gap-3 text-slate-600 text-[15px] font-medium hover:text-[#186492] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                +880 1234 567890
              </li>
            </ul>

            {/* Newsletter Box */}
            <div className="bg-[#DCE8F6] rounded-2xl p-5 border border-white/50 relative overflow-hidden w-full">
              <div className="flex items-start gap-3 mb-3 relative z-10">
                <svg xmlns="http://www.w3.org/2000/svg" className="text-[#186492] shrink-0 mt-1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                <div>
                  <h4 className="text-[15px] font-bold text-[#0C3A5E]">Stay Connected</h4>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">Get the latest updates and helping stories.</p>
                </div>
              </div>
              
              {/* ফর্মে w-full, ইনপুটে min-w-0 এবং বাটনে shrink-0 যুক্ত করা হয়েছে */}
              <form className="relative z-10 flex items-center bg-white rounded-full p-1 shadow-sm mt-4 w-full">
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-slate-700 placeholder-slate-400 focus:outline-none"
                />
                <button type="submit" className="shrink-0 bg-[#0C3A5E] hover:bg-[#092c48] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* ৪. বটম বার (Copyright & Links) */}
        <div className="mt-12 pt-6 border-t border-[#186492]/20">
          <div className="bg-[#0C3A5E] rounded-full px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-4 text-white/90 text-sm font-medium">
              <span>© 2026 WinterAid. All rights reserved.</span>
              <span className="hidden md:inline text-white/30">|</span>
              <span className="flex items-center gap-1">
                Made with 
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#60A5FA" stroke="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                for a kinder world.
              </span>
            </div>

            <div className="flex items-center gap-4 text-white/90 text-sm font-medium">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <span className="text-white/30">|</span>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <span className="text-white/30">|</span>
              <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
              <span className="text-white/30 ml-2">|</span>
              {/* Bottom Snowflake */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/80"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}