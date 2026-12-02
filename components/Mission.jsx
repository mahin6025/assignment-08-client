import { Snowflake, Heart, Users, Megaphone } from 'lucide-react';

export default function MissionSection() {
  // Data for the cards
  const missions = [
    {
      icon: <Snowflake size={28} strokeWidth={2.5} />,
      title: "Provide Winter Essentials",
      description: "Distribute warm clothes, blankets and more."
    },
    {
      icon: <Heart size={28} strokeWidth={2.5} fill="currentColor" />,
      title: "Support Vulnerable People",
      description: "Help the homeless, underprivileged and low-income families."
    },
    {
      icon: <Users size={28} strokeWidth={2.5} fill="currentColor" />,
      title: "Build a Caring Community",
      description: "Encourage people to spread kindness."
    },
    {
      icon: <Megaphone size={28} strokeWidth={2.5} fill="currentColor" />,
      title: "Raise Awareness",
      description: "Highlight the importance of helping in winter."
    }
  ];

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-3">
          <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#0b2d6b] uppercase">
            Our Mission
          </span>
          <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2d6b] tracking-tight">
          What We Do
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {missions.map((mission, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center text-center p-8 bg-white border border-slate-200 rounded-2xl hover:shadow-lg hover:border-blue-100 transition-all duration-300"
          >
            {/* Icon Circle */}
            <div className="w-16 h-16 rounded-full bg-[#f0f6ff] flex items-center justify-center text-[#1a73e8] mb-5">
              {mission.icon}
            </div>
            
            {/* Title */}
            <h3 className="text-lg font-bold text-[#0b2d6b] mb-2">
              {mission.title}
            </h3>
            
            {/* Description */}
            <p className="text-sm text-slate-500 leading-relaxed">
              {mission.description}
            </p>
          </div>
        ))}
      </div>

      {/* Optional: Next Section Header (as seen in your image's bottom edge) */}
      <div className="flex items-center justify-center gap-4 mt-20">
        <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
        <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#0b2d6b] uppercase">
          Our Services
        </span>
        <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
      </div>

    </section>
  );
}