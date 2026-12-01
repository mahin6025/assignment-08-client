import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    // চারপাশে কোনো ব্যাকগ্রাউন্ড নেই, শুধু সেন্টার করা হয়েছে
    <div className="w-full px-4 pt-6 flex justify-center relative z-50">
      
      {/* Main Navbar Container */}
      {/* bg-white/80 দিয়ে হালকা সাদা গ্লাস ইফেক্ট দেওয়া হয়েছে */}
      <nav className="w-full max-w-6xl relative flex items-center justify-between bg-white/80 backdrop-blur-md rounded-full px-6 py-3 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-white/60 overflow-hidden">
        
        {/* Decorative Background Snowy Hills (বরফের ঢেউ) */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-60">
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className="w-full h-8">
            <path d="M0,40 C150,60 350,20 500,40 C650,60 850,20 1000,40 L1000,60 L0,60 Z" fill="#E2E8F0" />
            <path d="M0,50 C200,70 400,30 600,50 C800,70 1000,30 1000,50 L1000,60 L0,60 Z" fill="#F8FAFC" />
          </svg>
        </div>

        {/* Left Section: Logo & Brand */}
        <div className="flex items-center gap-4 relative z-10">
          <Link href="/" className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="WinterAid Logo"
              width={50}
              height={50}
              className="object-contain"
              priority
            />
            {/* Vertical Divider */}
            <div className="h-9 w-px bg-slate-300"></div>
            {/* Brand Text */}
            <span className="text-[28px] font-bold text-[#186492] tracking-tight">
              WinterAid
            </span>
          </Link>
        </div>

        {/* Middle Section: Navigation Links */}
        <div className="hidden md:flex items-center gap-2 text-slate-500 hover:text-[#186492] transition-colors cursor-pointer relative z-10">
          {/* Calendar Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
            <path d="M8 14h.01" />
            <path d="M12 14h.01" />
            <path d="M16 14h.01" />
            <path d="M8 18h.01" />
            <path d="M12 18h.01" />
            <path d="M16 18h.01" />
          </svg>
          <span className="font-semibold text-[17px]">Upcoming Events</span>
        </div>

        {/* Right Section: Login Button */}
        <div className="flex items-center relative z-10">
          <Link
            href="/login"
            className="flex items-center gap-2 bg-[#0C3A5E] text-white px-7 py-2.5 rounded-full font-semibold hover:bg-[#092c48] transition-colors shadow-md"
          >
            {/* User Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Login</span>
          </Link>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;