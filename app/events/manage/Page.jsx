"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getTokenFromClient } from '@/lib/getTokenFromClient';
import { Trash2, Edit } from 'lucide-react';
import Link from 'next/link';

export default function ManageEventsPage() {
  const { user } = useAuth();
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchMyEvents = async () => {
        const token = await getTokenFromClient();
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-events`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        setMyEvents(data);
        setLoading(false);
      };
      fetchMyEvents();
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this event?")) return;

    const token = await getTokenFromClient();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (res.ok) {
      setMyEvents(myEvents.filter(e => e._id !== id)); // Remove from UI instantly
    } else {
      alert("You are not authorized to delete this event.");
    }
  };

  if (!user) return <div className="text-center py-20">Please log in to manage your events.</div>;
  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-[#0b2d6b] mb-8">Manage My Events</h1>
      
      {myEvents.length === 0 ? (
        <p className="text-slate-500">You haven not created any events yet.</p>
      ) : (
        <div className="space-y-4">
          {myEvents.map(event => (
            <div key={event._id} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <h3 className="text-xl font-bold text-[#0b2d6b]">{event.title}</h3>
                <p className="text-sm text-slate-500">{event.date} • {event.location}</p>
              </div>
              <div className="flex gap-3">
                {/* Placeholder for Edit */}
                <button className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"><Edit size={18} /></button>
                <button onClick={() => handleDelete(event._id)} className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}