

import MissionSection from "./components/Mission";

import Hero from "./components/Hero";
import SupportSearch from "./components/Supportsearch";
import GallerySection from "./components/Gallery";
import HeroBanner from "./components/Banner";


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
