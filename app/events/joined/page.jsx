"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTokenFromClient } from '@/app/lib/getTokenFromClient';
import { Calendar, MapPin, User, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner'; // ✅ Toast ইমপোর্ট করা হলো

export default function JoinedEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJoinedEvents = async () => {
      try {
        const token = await getTokenFromClient();
        
        // ✅ টোকেন না থাকলে এরর নোটিফিকেশন
        if (!token) {
          toast.error("Please log in to see your joined events.");
          setLoading(false);
          return;
        }

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-joined-events`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (res.ok) {
          const data = await res.json();
          setEvents(data);
        } else {
          throw new Error("Failed to fetch joined events");
        }
      } catch (error) {
        console.error("Error fetching joined events:", error);
        toast.error("Failed to load your joined events. Please try again."); // ✅ এরর নোটিফিকেশন
      } finally {
        setLoading(false);
      }
    };
    fetchJoinedEvents();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0b2d6b]"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link href="/events" className="flex items-center gap-2 text-slate-500 hover:text-[#0b2d6b] mb-8">
        <ArrowLeft size={18} /> Back to All Events
      </Link>

      <h1 className="text-4xl font-extrabold text-[#0b2d6b] text-center mb-10">My Joined Events</h1>
      
      {events.length === 0 ? (
        <div className="text-center bg-slate-50 p-10 rounded-2xl border border-slate-200">
          <p className="text-slate-500 text-lg mb-4">You have not joined any events yet.</p>
          <Link href="/events" className="bg-[#0b2d6b] text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-900">
            Explore Events
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
              
              {event.thumbnailUrl ? (
                <img src={event.thumbnailUrl} alt={event.title} className="w-full h-48 object-cover" />
              ) : (
                <div className="w-full h-48 bg-slate-100 flex items-center justify-center text-slate-400">No Image</div>
              )}

              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-3">
                  <span className="bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-100">
                    Joined ✓
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#0b2d6b] mb-2 line-clamp-1">{event.title}</h2>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-grow">{event.description}</p>
                
                <div className="text-sm text-slate-500 font-medium space-y-2 mb-6">
                  <p className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-500" /> 
                    {event.date ? event.date.split('T')[0] : "No Date"}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-red-500" /> 
                    {event.location}
                  </p>
                  <p className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                    <User size={14} /> Host: {event.creatorName}
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <Link 
                    href={`/events/${event._id}`} 
                    className="block text-center w-full bg-slate-100 text-[#0b2d6b] py-2.5 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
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