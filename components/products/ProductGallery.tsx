import React, { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

interface ProductGalleryProps {
  galleryImages: string[];
  activeImage: string;
  setActiveImage: (imgUrl: string) => void;
  title: string;
}

export default function ProductGallery({
  galleryImages,
  activeImage,
  setActiveImage,
  title
}: ProductGalleryProps) {
  // Initialize vertical Embla Carousel for thumbnails
  const [emblaRef, emblaApi] = useEmblaCarousel({
    axis: "y",
    loop: false,
    align: "start"
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="flex gap-4 items-start w-full md:w-[320px] lg:w-[420px] shrink-0">
      {/* Thumbnails Vertical Carousel Container - height matches the main image height exactly */}
      <div className="flex flex-col items-center justify-between py-1 shrink-0 w-20 h-[224px] md:h-[224px] lg:h-[324px]">
        {/* Scroll Up Button with Arrow SVG */}
        <button
          onClick={scrollPrev}
          className="w-7 h-7 rounded-full border border-gray-300 hover:border-[#0c2847] flex items-center justify-center text-[#0c2847] hover:bg-[#0c2847] hover:text-white transition-all duration-200 cursor-pointer mb-2 shadow-sm shrink-0"
          aria-label="Faire défiler vers le haut"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
          </svg>
        </button>

        {/* Embla Viewport */}
        <div className="overflow-hidden flex-1 w-20" ref={emblaRef}>
          {/* Embla Container (vertical) */}
          <div className="flex flex-col gap-3 h-full">
            {galleryImages.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(imgUrl)}
                className={`relative w-20 h-20 shrink-0 rounded-md overflow-hidden bg-[#fafafa] transition-all cursor-pointer ${
                  activeImage === imgUrl ? "ring-2 ring-[#0c2847] scale-95" : "opacity-80 hover:opacity-100"
                }`}
              >
                <Image src={imgUrl} alt={`Thumbnail ${idx}`} fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Scroll Down Button with Arrow SVG */}
        <button
          onClick={scrollNext}
          className="w-7 h-7 rounded-full border border-gray-300 hover:border-[#0c2847] flex items-center justify-center text-[#0c2847] hover:bg-[#0c2847] hover:text-white transition-all duration-200 cursor-pointer mt-2 shadow-sm shrink-0"
          aria-label="Faire défiler vers le bas"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
      </div>

      {/* Main Display Image - Strict Square locked via aspect-square and flex-1 */}
      <div className="relative flex-1 aspect-square rounded-lg overflow-hidden bg-[#fafafa] border border-gray-100">
        <Image src={activeImage} alt={title} fill priority sizes="(max-width: 768px) 100vw, (max-width: 1024px) 320px, 420px" className="object-cover" />
      </div>
    </div>
  );
}
