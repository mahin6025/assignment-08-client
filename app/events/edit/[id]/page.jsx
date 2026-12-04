"use client";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getTokenFromClient } from "@/app/lib/getTokenFromClient";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

function EditEventForm() {
  const { id } = useParams();
  const router = useRouter();
  
  // ✅ নতুন ফিল্ডগুলো স্টেটে যোগ করা হলো
  const [eventData, setEventData] = useState({
    title: "",
    type: "Relief", 
    date: "",
    location: "",
    thumbnailUrl: "",
    description: "",
    emailAttachment: ""
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = await getTokenFromClient(); 
        if (!token) throw new Error("No token found. Please log in.");

        // যেহেতু আমরা GET রাউটটি পাবলিক করেছি, তাই টোকেন ছাড়াও কাজ করবে, তবে টোকেন দিলে সমস্যা নেই
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });

        if (!res.ok) {
           if (res.status === 401) throw new Error("Unauthorized. Token invalid or expired.");
           if (res.status === 404) throw new Error("Event not found.");
           throw new Error("Failed to fetch event");
        }

        const data = await res.json();
        
        // ✅ ডেট ফরম্যাট ফিক্স (শুধু YYYY-MM-DD নেওয়ার জন্য)
        let formattedDate = "";
        if (data.date) {
          formattedDate = data.date.split('T')[0]; // "2026-12-19T00:00:00" থেকে "2026-12-19" নিবে
        }

        setEventData({
          ...data,
          date: formattedDate
        });

      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchEvent();
  }, [id]);

  // ✅ কমন চেঞ্জ হ্যান্ডলার যোগ করা হলো
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = await getTokenFromClient();
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(eventData)
      });

      if (res.ok) {
        alert("Event updated successfully!");
        router.push("/events/manage"); 
      } else {
        const errData = await res.json();
        alert(errData.message || "Failed to update event. You might not be the owner.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong while updating!");
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500 font-bold">{error}</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
       <Link href="/events/manage" className="flex items-center gap-2 text-slate-500 hover:text-[#0b2d6b] mb-6">
        <ArrowLeft size={18} /> Back to Manage Events
      </Link>
      
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-bold text-[#0b2d6b] mb-6">Edit Event</h1>
        
        <form onSubmit={handleUpdate} className="space-y-4">
          
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
               type="text" name="title"
               value={eventData.title || ""}
               onChange={handleChange}
               className="w-full border p-3 rounded-xl outline-none focus:border-blue-500"
               required
            />
          </div>

          {/* Event Type */}
          <div>
            <label className="block text-sm font-medium mb-1">Event Type</label>
            <select 
              name="type" 
              value={eventData.type || "Relief"} 
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 bg-white"
              onChange={handleChange}
            >
              <option value="Relief">Relief Distribution</option>
              <option value="Fundraiser">Fundraiser</option>
              <option value="Clothing">Clothing Drive</option>
              <option value="Medical">Medical Camp</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
               type="date" name="date"
               value={eventData.date || ""}
               onChange={handleChange}
               className="w-full border p-3 rounded-xl outline-none focus:border-blue-500"
               required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
               type="text" name="location"
               value={eventData.location || ""}
               onChange={handleChange}
               className="w-full border p-3 rounded-xl outline-none focus:border-blue-500"
               required
            />
          </div>

          {/* Thumbnail URL */}
          <div>
            <label className="block text-sm font-medium mb-1">Thumbnail Image URL</label>
            <input
               type="url" name="thumbnailUrl"
               value={eventData.thumbnailUrl || ""}
               onChange={handleChange}
               placeholder="https://example.com/image.jpg"
               className="w-full border p-3 rounded-xl outline-none focus:border-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
               name="description"
               value={eventData.description || ""}
               onChange={handleChange}
               className="w-full border p-3 rounded-xl outline-none focus:border-blue-500 h-32"
               required
            />
          </div>

          {/* Email Attachment */}
          <div>
            <label className="block text-sm font-medium mb-1">Email Attachment</label>
            <input
               type="text" name="emailAttachment"
               value={eventData.emailAttachment || ""}
               onChange={handleChange}
               placeholder="e.g., contact@winteraid.org or Google Drive link"
               className="w-full border p-3 rounded-xl outline-none focus:border-blue-500"
            />
          </div>

          <button type="submit" className="w-full bg-[#0b2d6b] text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition-colors mt-4">
            Update Event
          </button>
       </form>
      </div>
    </div>
  );
}

// Suspense Wrapper
export default function EditEventPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading page...</div>}>
      <EditEventForm />
    </Suspense>
  );
}