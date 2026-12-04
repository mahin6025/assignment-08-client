"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`)
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-20 text-[#0b2d6b] font-bold">Loading events...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold text-[#0b2d6b] text-center mb-10">Upcoming Events</h1>
      
      {events.length === 0 ? (
        <p className="text-center text-slate-500">No events available yet. Check back later!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-xl font-bold text-[#0b2d6b] mb-2">{event.title}</h2>
              <p className="text-sm text-slate-600 mb-4 line-clamp-3">{event.description}</p>
              <div className="text-sm text-slate-500 font-medium space-y-1">
                <p>📅 Date: {event.date}</p>
                <p>📍 Location: {event.location}</p>
                <p className="text-xs text-blue-600 mt-3 pt-3 border-t border-slate-100">Created by: {event.creatorName}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}