import Image from 'next/image';

export default function GallerySection() {
  // Define the images array with paths to your public folder
  const galleryImages = [
    '/img1.png',
    '/img2.png',
    '/img3.png',
    '/img4.png',
    '/img5.png',
  ];

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center mb-10">
        <div className="flex items-center justify-center gap-4 mb-3">
          <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#0b2d6b] uppercase">
            Our Gallery
          </span>
          <span className="h-px w-12 sm:w-16 bg-blue-200"></span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2d6b] tracking-tight">
          Moments of Kindness
        </h2>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {galleryImages.map((src, index) => (
          <div 
            key={index} 
            // relative aspect-[4/3] creates a consistent box for the images
            className="relative aspect-[4/3] lg:aspect-[1/1] rounded-2xl overflow-hidden shadow-sm group"
          >
            <Image
              src={src}
              alt={`Gallery moment ${index + 1}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
            />
          </div>
        ))}
      </div>

    </section>
  );
}