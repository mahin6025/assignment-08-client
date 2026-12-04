import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "sonner"; // ✅ Toaster ইমপোর্ট করুন

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "WinterAid",
  description: "A winter assistance platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed">
        
        <AuthProvider>
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">{children}</main>
            <Footer />  
          </div>
        </AuthProvider>
        
        {/* ✅ Toaster কম্পোনেন্টটি এখানে যোগ করা হলো */}
        <Toaster position="top-center" richColors closeButton />
        
      </body>
    </html>
  );
}