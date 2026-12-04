"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // ✅ রাউটার যোগ করা হলো
import { useAuth } from '@/app/context/AuthContext'; 
// import { authClient } from '@/lib/auth-client'; // Better Auth সরাসরি ব্যবহার করলে এটি আনকমেন্ট করুন
import { User, Settings, Plus, List, LogOut } from 'lucide-react';

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth(); 
  const dropdownRef = useRef(null);
  const router = useRouter(); // ✅ রাউটার ইনিশিয়ালাইজ

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { name: 'Edit Profile', icon: <Settings size={16} />, href: '/profile/edit' },
    { name: 'Create Event', icon: <Plus size={16} />, href: '/events/create' },
    { name: 'Manage Events', icon: <List size={16} />, href: '/events/manage' },
    // ✅ পরিবর্তন: এখন 'Join Event' ক্লিক করলে শুধু আপনার জয়েন করা ইভেন্টগুলো দেখাবে
    { name: 'Join Event', icon: <User size={16} />, href: '/events/joined' }, 
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      
      {/* Circular Avatar Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-11 h-11 rounded-full bg-[#0b2d6b] text-white overflow-hidden hover:bg-[#081f4b] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0b2d6b] transition-all shadow-sm"
      >
        {/* ✅ Better Auth 'image' ফিল্ড ব্যবহার করে */}
        {user?.image ? (
          <img 
            src={user.image} 
            alt="Profile Avatar" 
            className="w-full h-full object-cover" 
          />
        ) : (
          <User size={22} className="text-white" />
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50">
          {menuItems.map((item, index) => (
            <Link 
              key={index} 
              href={item.href}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#0b2d6b] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
          
          <div className="h-px w-full bg-gray-100 my-1"></div>
          
          {/* Logout Button */}
          <button 
            onClick={async () => {
              try {
                await logout(); // ✅ async/await ব্যবহার করা হলো
                setIsOpen(false);
                router.push('/login'); // ✅ লগআউটের পর লগইন পেজে রিডাইরেক্ট
              } catch (error) {
                console.error("Logout failed:", error);
              }
            }}
            className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}