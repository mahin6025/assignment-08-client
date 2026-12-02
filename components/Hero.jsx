import Link from 'next/link';
import { Shirt, HeartHandshake, Users, Share2, ArrowRight } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      // Added fill="currentColor" and adjusted strokeWidth to make it solid
      icon: <Shirt size={40} strokeWidth={2} fill="currentColor" />,
      title: "Winter Clothing Distribution",
      description: "Donate clothes and blankets to those in need.",
      btnText: "Learn More",
      href: "/clothing",
      isActive: true, 
    },
    {
      // Changed to HeartHandshake for a better filled icon
      icon: <HeartHandshake size={40} strokeWidth={2} fill="currentColor" />,
      title: "Make a Donation",
      description: "Contribute to our winter relief fund.",
      btnText: "Discover More",
      href: "/discover-more",
      isActive: false,
    },
    {
      icon: <Users size={40} strokeWidth={2} fill="currentColor" />,
      title: "Volunteer With Us",
      description: "Spend your time for a good cause.",
      btnText: "Explore More",
      href: "/explore-more",
      isActive: false,
    },
    {
      icon: <Share2 size={40} strokeWidth={2} fill="currentColor" />,
      title: "Spread the Word",
      description: "Help us reach more people.",
      btnText: "Share",
      href: "/share",
      isActive: false,
    }
  ];

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-3">
          <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#0b2d6b] uppercase">
            Our Services
          </span>
          <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2d6b] tracking-tight">
          How You Can Help
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div 
            key={index} 
            className={`flex flex-col items-center text-center p-7 rounded-2xl transition-all duration-300 ${
              service.isActive 
                // Used standard Tailwind blue-50 for background and blue-300 for border (much more visible)
                ? 'bg-blue-50 border-2 border-blue-300 shadow-sm' 
                : 'bg-white border-2 border-slate-100 hover:border-slate-300'
            }`}
          >
            {/* Icon - made the blue slightly darker (#1d4ed8) for better contrast */}
            <div className="text-[#1d4ed8] mb-4">
              {service.icon}
            </div>
            
            {/* Title */}
            <h3 className="text-lg font-bold text-[#0b2d6b] mb-2 leading-tight px-2">
              {service.title}
            </h3>
            
            {/* Description - changed from slate-500 to slate-600 for slightly darker text */}
            <p className="text-sm text-slate-600 leading-relaxed mb-6 grow px-2">
              {service.description}
            </p>
            
            {/* Button */}
            <Link 
              href={service.href}
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2 rounded-full border-2 border-[#0b2d6b] text-[#0b2d6b] font-semibold text-sm hover:bg-[#0b2d6b] hover:text-white transition-colors duration-200 w-full sm:w-auto"
            >
              <span>{service.btnText}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>

    </section>
  );
}