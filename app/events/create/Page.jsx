"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext'; // Update path if needed
import { getTokenFromClient } from '@/lib/getTokenFromClient';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateEventPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({ title: '', description: '', date: '', location: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-[#0b2d6b] mb-4">You must be logged in to create an event.</h2>
        <Link href="/login" className="bg-[#0b2d6b] text-white px-6 py-2 rounded-full">Go to Login</Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 1. Get the JWT Token
    const token = await getTokenFromClient();

    // 2. Send to Express Backend
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` // ✅ Pass the token
      },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      router.push('/events'); // Go to public events page on success
    } else {
      alert("Failed to create event.");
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
          <input type="text" placeholder="Event Title" required className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, title: e.target.value})} />
          <textarea placeholder="Description" required className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, description: e.target.value})} />
          <input type="date" required className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, date: e.target.value})} />
          <input type="text" placeholder="Location" required className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, location: e.target.value})} />
          
          <button type="submit" disabled={isSubmitting} className="w-full bg-[#0b2d6b] text-white py-3 rounded-xl font-bold hover:bg-[#081f4b] disabled:opacity-50">
            {isSubmitting ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
}