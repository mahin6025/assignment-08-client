

import MissionSection from "@/app/components/Mission";

import Hero from "@/app/components/Hero";
import SupportSearch from "@/app/components/Supportsearch";
import GallerySection from "@/app/components/Gallery";
import HeroBanner from "@/app/components/Banner";


export default function Home() {
  return (
    <div>
     <HeroBanner />

      <MissionSection />

      
      <Hero />
        <GallerySection/>
      <SupportSearch />
    

    </div>
  );
}
