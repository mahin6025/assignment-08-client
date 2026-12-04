"use client";
import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { getTokenFromClient } from "@/app/lib/getTokenFromClient";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Mail, Users, ShieldAlert } from "lucide-react";
import { toast } from 'sonner'; // ✅ Toast ইমপোর্ট করা হলো

function EventDetailsContent() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth(); 
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`);
        if (!res.ok) throw new Error("Event not found");
        const data = await res.json();
        setEvent(data);

        if (user && data.participants?.includes(user.email)) {
          setJoined(true);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchEvent();
  }, [id, user]);

  const handleJoin = async () => {
    if (!user) {
      toast.error("Please log in to join this event."); // ✅ alert() এর বদলে toast.error()
      router.push("/login");
      return;
    }

    setJoining(true);
    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}/join`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "Successfully joined the event! 🎉"); // ✅ সাকসেস মেসেজ
        setJoined(true);
        // পেজ রিফ্রেশ না করেই পার্টিসিপ্যান্ট সংখ্যা বাড়ানোর জন্য
        setEvent(prev => ({
          ...prev,
          participants: [...(prev.participants || []), user.email]
        }));
      } else {
        toast.error(data.message || "Failed to join"); // ✅ এরর মেসেজ
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!"); // ✅ নেটওয়ার্ক এরর মেসেজ
    } finally {
      setJoining(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-xl font-semibold">Loading Event...</div>;
  if (!event) return <div className="text-center py-20 text-red-500 font-bold">Event not found!</div>;

  const isCreator = user?.email === event?.creatorEmail;
  const formattedDate = event.date ? event.date.split('T')[0] : "No Date";

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/events" className="flex items-center gap-2 text-slate-500 hover:text-[#0b2d6b] mb-6">
        <ArrowLeft size={18} /> Back to Events
      </Link>

      <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
        
        {event.thumbnailUrl ? (
          <img src={event.thumbnailUrl} alt={event.title} className="w-full h-80 object-cover" />
        ) : (
          <div className="w-full h-80 bg-slate-100 flex items-center justify-center text-slate-400">No Image Provided</div>
        )}

        <div className="p-8">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
              {event.type || "Event"}
            </span>
            <span className="text-sm text-slate-500 flex items-center gap-1"><Users size={16}/> Created by {event.creatorName}</span>
          </div>

          <h1 className="text-4xl font-extrabold text-[#0b2d6b] mb-4">{event.title}</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3 text-slate-700">
              <Calendar className="text-blue-500" /> 
              <span><strong>Date:</strong> {formattedDate}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <MapPin className="text-red-500" /> 
              <span><strong>Location:</strong> {event.location}</span>
            </div>
            {event.emailAttachment && (
              <div className="flex items-center gap-3 text-slate-700 col-span-full">
                <Mail className="text-green-500" /> 
                <span><strong>Contact/Link:</strong> {event.emailAttachment}</span>
              </div>
            )}
          </div>

          <h3 className="text-xl font-bold text-slate-800 mb-2">About this Event</h3>
          <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{event.description}</p>

          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500 font-medium">
              Participants: <span className="font-bold text-[#0b2d6b]">{event.participants?.length || 0}</span>
            </p>
            
            {isCreator ? (
              <div className="flex items-center gap-2 text-orange-600 bg-orange-50 px-6 py-3 rounded-xl font-semibold border border-orange-200">
                <ShieldAlert size={20} />
                You are the creator of this event
              </div>
            ) : (
              <button 
                onClick={handleJoin}
                disabled={joining || joined}
                className={`px-8 py-3 rounded-xl font-bold text-white transition-all shadow-md w-full sm:w-auto
                  ${joined ? 'bg-green-600 cursor-not-allowed' : 'bg-[#0b2d6b] hover:bg-blue-900'}
                  ${joining ? 'opacity-70' : ''}`}
              >
                {joining ? "Joining..." : joined ? "✓ Joined" : "Join This Event"}
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default function EventDetailsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
      <EventDetailsContent />
    </Suspense>
  );
}