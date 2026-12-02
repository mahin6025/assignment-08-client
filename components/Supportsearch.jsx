"use client";

import { Mail, Search } from 'lucide-react';

export default function SupportSearch() {
  const handleSearch = (e) => {
    e.preventDefault();
    // Add your search logic here later
    console.log("Searching for support details...");
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Main Light Blue Banner */}
      <div className="w-full bg-[#f0f7ff] rounded-[2rem] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Icon & Text */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center gap-5 text-center sm:text-left w-full lg:w-auto">
          
          {/* Mail Icon Circle */}
          <div className="w-16 h-16 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm border border-blue-100">
            <Mail size={28} className="text-[#1d4ed8]" strokeWidth={2.5} />
          </div>
          
          {/* Text Content */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0b2d6b] mb-1">
              Find Your Support Details
            </h3>
            <p className="text-sm text-slate-600">
              Search for your email to check your contribution or support status.
            </p>
          </div>
        </div>

        {/* Right Side: Search Form */}
        <form 
          onSubmit={handleSearch}
          className="flex w-full lg:w-[480px] bg-white rounded-full p-1.5 shadow-sm border border-slate-200"
        >
          <input 
            type="email" 
            placeholder="Enter your email address..." 
            className="flex-1 bg-transparent px-4 sm:px-5 outline-none text-sm text-slate-700 placeholder:text-slate-400"
            required
          />
          <button 
            type="submit"
            className="bg-[#0b2d6b] text-white px-6 sm:px-8 py-2.5 rounded-full flex items-center gap-2 font-medium text-sm hover:bg-[#081f4b] transition-colors shrink-0"
          >
            <Search size={16} />
            <span>Search</span>
          </button>
        </form>

      </div>

    </section>
  );
}