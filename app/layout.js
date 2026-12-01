import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "WinterAid",
  description: "A winter assistance platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      {/* 
        ইমেজটি সরাসরি body-তে দেওয়া হলো। 
        bg-fixed দিলে স্ক্রল করলেও ব্যাকগ্রাউন্ড নড়বে না। 
      */}
      <body
        className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: "url('/bg-image.png')" }}
      >
        {/* Overlay Layer (ছবির ওপর হালকা কালচে আস্তরণ) */}
        <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-[2px] pointer-events-none z-0"></div>

        {/* Main Content Wrapper */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="grow">{children}</main>
        </div>
      </body>
    </html>
  );
}