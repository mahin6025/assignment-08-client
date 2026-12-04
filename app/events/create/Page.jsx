"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';
import { getTokenFromClient } from '@/app/lib/getTokenFromClient';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateEventPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  // ✅ নতুন ফিল্ডগুলো স্টেটে যোগ করা হলো
  const [formData, setFormData] = useState({ 
    title: '', 
    type: 'Relief', // ডিফল্ট ভ্যালু
    date: '', 
    location: '', 
    thumbnailUrl: '',
    description: '',
    emailAttachment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-[#0b2d6b] mb-4">You must be logged in to create an event.</h2>
        <Link href="/login" className="bg-[#0b2d6b] text-white px-6 py-2 rounded-full">Go to Login</Link>
      </div>
    );
  }

  // ✅ কমন চেঞ্জ হ্যান্ডলার
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const token = await getTokenFromClient();

      if (!token) {
        alert("Authentication failed. Please log out and log in again.");
        setIsSubmitting(false);
        return; 
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        router.push('/events'); 
        router.refresh(); 
      } else {
        const errorData = await res.json().catch(() => ({})); 
        alert(`Failed to create event: ${errorData.message || 'Server error'}`);
        setIsSubmitting(false); 
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please check your connection and try again.");
      setIsSubmitting(false); 
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <Link href="/events" className="flex items-center gap-2 text-slate-500 hover:text-[#0b2d6b] mb-6">
        <ArrowLeft size={18} /> Back to Events
      </Link>
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-bold text-[#0b2d6b] mb-6">Create a New Event</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Event Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Event Title</label>
            <input 
              type="text" 
              name="title" 
              value={formData.title} 
              placeholder="e.g., Winter Blanket Distribution" 
              required 
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500" 
              onChange={handleChange} 
            />
          </div>

          {/* Event Type */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Event Type</label>
            <select 
              name="type" 
              value={formData.type} 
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

          {/* Event Date */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Event Date</label>
            <input 
              type="date" 
              name="date" 
              value={formData.date} 
              required 
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500" 
              onChange={handleChange} 
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
            <input 
              type="text" 
              name="location" 
              value={formData.location} 
              placeholder="e.g., Dhaka University Campus" 
              required 
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500" 
              onChange={handleChange} 
            />
          </div>

          {/* Thumbnail Image URL */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Thumbnail Image URL</label>
            <input 
              type="url" 
              name="thumbnailUrl" 
              value={formData.thumbnailUrl} 
              placeholder="https://example.com/image.jpg" 
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500" 
              onChange={handleChange} 
            />
          </div>

          {/* Event Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Event Description</label>
            <textarea 
              name="description" 
              value={formData.description} 
              placeholder="Describe the event details..." 
              required 
              rows="4"
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500" 
              onChange={handleChange} 
            />
          </div>

          {/* Email Attachment */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Attachment</label>
            <input 
              type="text" 
              name="emailAttachment" 
              value={formData.emailAttachment} 
              placeholder="e.g., contact@winteraid.org or Google Drive link" 
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500" 
              onChange={handleChange} 
            />
            <p className="text-xs text-slate-400 mt-1">Provide an email or a link to any documents needed for this event.</p>
          </div>
          
          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full bg-[#0b2d6b] text-white py-3 rounded-xl font-bold hover:bg-[#081f4b] disabled:opacity-50 transition-colors"
          >
            {isSubmitting ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
}