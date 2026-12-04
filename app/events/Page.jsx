"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, User, ImageIcon } from 'lucide-react'; // ✅ ImageIcon যোগ করা হলো

// ✅ ডেট ফরম্যাট করার জন্য হেল্পার ফাংশন
const formatDate = (dateString) => {
  if (!dateString) return "No Date";
  return dateString.split('T')[0];
};

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`);
        if (!res.ok) throw new Error("Failed to fetch events. Please try again later.");
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center py-20 text-[#0b2d6b] font-bold text-xl">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0b2d6b] mr-3"></div>
      Loading events...
    </div>
  );

  if (error) return (
    <div className="text-center py-20">
      <p className="text-red-500 font-bold text-xl mb-4">{error}</p>
      <button 
        onClick={() => window.location.reload()} 
        className="bg-[#0b2d6b] text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-900"
      >
        Try Again
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold text-[#0b2d6b] text-center mb-10">Upcoming Events</h1>
      
      {events.length === 0 ? (
        <div className="text-center bg-slate-50 p-10 rounded-2xl border border-slate-200">
          <p className="text-slate-500 text-lg mb-4">No events available yet. Check back later!</p>
          <Link href="/events/create" className="bg-[#0b2d6b] text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-900">
            Create the First Event
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group">
              
              {/* ✅ থাম্বনেইল ইমেজ (যদি থাকে) */}
              <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                {event.thumbnailUrl ? (
                  <img 
                    src={event.thumbnailUrl} 
                    alt={event.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                    <ImageIcon size={32} className="mb-2 opacity-50" />
                    <span className="text-sm">No Image</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                {/* ✅ ইভেন্ট টাইপ ব্যাজ */}
                <div className="mb-3">
                  <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-100">
                    {event.type || "Event"}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#0b2d6b] mb-2 line-clamp-1">{event.title}</h2>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-grow">{event.description}</p>
                
                <div className="text-sm text-slate-500 font-medium space-y-2 mb-6">
                  <p className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-500" /> 
                    {formatDate(event.date)}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-red-500" /> 
                    <span className="line-clamp-1">{event.location}</span>
                  </p>
                  <p className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                    <User size={14} /> Created by: {event.creatorName}
                  </p>
                </div>

                {/* ✅ View Details বাটন */}
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <Link 
                    href={`/events/${event._id}`} 
                    className="block text-center w-full bg-[#0b2d6b] text-white py-2.5 rounded-xl font-semibold hover:bg-blue-900 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}