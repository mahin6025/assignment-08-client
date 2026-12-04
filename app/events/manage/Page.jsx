"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { getTokenFromClient } from '@/app/lib/getTokenFromClient';
import { Trash2, Edit } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner'; // ✅ Toast ইমপোর্ট করা হলো

export default function ManageEventsPage() {
  const { user } = useAuth();
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchMyEvents = async () => {
        try {
          const token = await getTokenFromClient();
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-events`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          
          if (!res.ok) throw new Error("Failed to fetch events");
          
          const data = await res.json();
          setMyEvents(data);
        } catch (error) {
          console.error("Error fetching my events:", error);
          toast.error("Failed to load your events."); // ✅ এরর মেসেজ
        } finally {
          setLoading(false);
        }
      };
      fetchMyEvents();
    }
  }, [user]);

  // ✅ confirm() এর বদলে toast.promise ব্যবহার করা হলো
  const handleDelete = (id) => {
    toast.promise(
      new Promise(async (resolve, reject) => {
        try {
          const token = await getTokenFromClient();
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
          });

          if (res.ok) {
            setMyEvents(myEvents.filter(e => e._id !== id)); // UI থেকে সরিয়ে দেওয়া
            resolve("Event deleted successfully!");
          } else {
            reject("You are not authorized to delete this event.");
          }
        } catch (error) {
          console.error("Delete error:", error);
          reject("Something went wrong while deleting.");
        }
      }),
      {
        loading: 'Deleting event...',
        success: (msg) => msg,
        error: (msg) => msg,
      }
    );
  };

  if (!user) return <div className="text-center py-20">Please log in to manage your events.</div>;
  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#0b2d6b]"></div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-[#0b2d6b] mb-8">Manage My Events</h1>
      
      {myEvents.length === 0 ? (
        <div className="text-center bg-slate-50 p-10 rounded-2xl border border-slate-200">
          <p className="text-slate-500 mb-4">You have not created any events yet.</p>
          <Link href="/events/create" className="bg-[#0b2d6b] text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-900">
            Create an Event
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myEvents.map(event => (
            <div key={event._id} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:shadow-md transition-shadow">
              <div>
                <h3 className="text-xl font-bold text-[#0b2d6b]">{event.title}</h3>
                <p className="text-sm text-slate-500">{event.date?.split('T')[0]} • {event.location}</p>
              </div>
              <div className="flex gap-3">
                
                <Link href={`/events/edit/${event._id}`}>
                  <button className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <Edit size={18} />
                  </button>
                </Link>

                <button 
                  onClick={() => handleDelete(event._id)} 
                  className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}