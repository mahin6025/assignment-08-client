import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ArrowRight, User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LEFT: Logo & Brand Name */}
          <Link href="/" className="flex items-center gap-3">
            {/* Next.js automatically looks in the public folder for this path */}
            <Image 
              src="/logo.png" 
              alt="WinterAid Logo" 
              width={45} 
              height={45} 
              className="object-contain"
              priority
            />
            <span className="text-2xl font-bold text-[#0f4c9c]">
              WinterAid
            </span>
          </Link>

          {/* CENTER: Upcoming Event Button */}
          <div className="hidden md:flex">
            <Link 
              href="/events" 
              className="flex items-center gap-2 px-5 py-2 rounded-full border border-blue-200 bg-blue-50 text-[#0f4c9c] font-medium text-sm hover:bg-blue-100 transition-colors"
            >
              <Calendar size={18} className="text-[#0f4c9c]" />
              <span>Upcoming Event</span>
              <ArrowRight size={16} className="text-[#0f4c9c] ml-1" />
            </Link>
          </div>

          {/* RIGHT: Login Button */}
          <div>
            <Link 
              href="/login" 
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0b2d6b] text-white font-medium text-sm hover:bg-[#081f4b] transition-colors"
            >
              <User size={18} />
              <span>Login</span>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}