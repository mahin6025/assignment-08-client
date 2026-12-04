"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, User } from 'lucide-react'; // আইকন ব্যবহারের জন্য

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // ✅ এরর হ্যান্ডলিং এর জন্য স্টেট

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch events");
        return res.json();
      })
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-20 text-[#0b2d6b] font-bold text-xl">Loading events...</div>;
  if (error) return <div className="text-center py-20 text-red-500 font-bold text-xl">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold text-[#0b2d6b] text-center mb-10">Upcoming Events</h1>
      
      {events.length === 0 ? (
        <p className="text-center text-slate-500 text-lg">No events available yet. Check back later!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
              
              {/* ✅ থাম্বনেইল ইমেজ (যদি থাকে) */}
              {event.thumbnailUrl ? (
                <img 
                  src={event.thumbnailUrl} 
                  alt={event.title} 
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-slate-100 flex items-center justify-center text-slate-400">
                  No Image
                </div>
              )}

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
                  {/* ✅ ডেট ফরম্যাট ঠিক করা হলো */}
                  <p className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-500" /> 
                    {event.date ? event.date.split('T')[0] : "No Date"}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-red-500" /> 
                    {event.location}
                  </p>
                  <p className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                    <User size={14} /> Created by: {event.creatorName}
                  </p>
                </div>

                {/* ✅ View Event বাটন */}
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