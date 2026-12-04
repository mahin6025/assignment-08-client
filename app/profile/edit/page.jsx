"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/app/lib/auth-client'; 
import { ArrowLeft, User, Image as ImageIcon, Save, Mail } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner'; // ✅ Toast ইমপোর্ট করা হলো

export default function EditProfilePage() {
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ✅ সরাসরি Better Auth থেকে সেশন লোড করা
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const session = await authClient.getSession();
        if (session?.data?.user) {
          setCurrentUser(session.data.user);
          setName(session.data.user.name || '');
          setImage(session.data.user.image || '');
        }
      } catch (error) {
        console.error("Error fetching session:", error);
        toast.error("Failed to load your profile data.");
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const { error } = await authClient.updateUser({
        name: name,
        image: image,
      });

      if (error) {
        throw new Error(error.message || "Failed to update profile");
      }

      // আপডেটের পর আবার সেশন নিয়ে কার্ড আপডেট
      const newSession = await authClient.getSession();
      if (newSession?.data?.user) {
        setCurrentUser(newSession.data.user);
      }

      toast.success("Profile updated successfully! ✨"); // ✅ সাকসেস মেসেজ
      
      setTimeout(() => {
        router.push('/'); 
        router.refresh();
      }, 2000);

    } catch (err) {
      console.error(err);
      toast.error(err.message || "Something went wrong!"); // ✅ এরর মেসেজ
    } finally {
      setSaving(false);
    }
  };

  // ✅ লোডিং স্টেট
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0b2d6b]"></div>
      </div>
    );
  }

  // ✅ ইউজার না থাকলে
  if (!currentUser) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-[#0b2d6b] mb-4">Please log in to edit your profile.</h2>
        <Link href="/login" className="bg-[#0b2d6b] text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-900">
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-[#0b2d6b] mb-6">
        <ArrowLeft size={18} /> Back to Home
      </Link>

      {/* প্রোফাইল কার্ড */}
      <div className="bg-[#0b2d6b] rounded-3xl p-8 mb-8 flex flex-col items-center justify-center text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-bl-full"></div>
        
        <div className="w-28 h-28 rounded-full border-4 border-white/30 overflow-hidden bg-white flex items-center justify-center mb-4 shadow-xl">
          {currentUser.image ? (
            <img src={currentUser.image} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <User size={50} className="text-[#0b2d6b]" />
          )}
        </div>
        
        <h2 className="text-2xl font-bold">{currentUser.name || "WinterAid User"}</h2>
        <p className="flex items-center gap-2 text-blue-200 mt-1">
          <Mail size={16} /> {currentUser.email}
        </p>
      </div>

      {/* ফর্ম */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-[#0b2d6b] mb-6">Update Information</h1>

        <form onSubmit={handleUpdate} className="space-y-6">
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={18} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                placeholder="Your Full Name"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Profile Image URL</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <ImageIcon size={18} className="text-slate-400" />
              </div>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                placeholder="https://example.com/your-image.jpg"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full flex justify-center items-center gap-2 bg-[#0b2d6b] text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition-all shadow-md hover:shadow-lg disabled:opacity-50"
          >
            {saving ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <><Save size={18} /> Save Changes</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}