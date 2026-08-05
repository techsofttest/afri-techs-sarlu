"use client";

import Image from "next/image";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

export default function ExploreSectors() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start"
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const sectors = [
    { title: "Machinisme Agricole", img: "/sectors/machinisme_agricole2.png" },
    { title: "Agro-Commodités", img: "/sectors/agro_commodites.png" },
    { title: "Énergie Verte", img: "/sectors/energie_verte.png" },
    { title: "Technologies IT", img: "/sectors/technologies_it.png" },
    { title: "Export & Import", img: "/sectors/export_import.png" },
    { title: "Lubrifiants", img: "/sectors/lubrifiants.png" },
    { title: "Forages Industriels", img: "/sectors/forages_industriels.png" },
    { title: "Machines & Véhicules", img: "/sectors/machines_vehicules.png" },
    { title: "Formation & Mentorat", img: "/sectors/formation_mentorat.png" },
  ];

  return (
    <section className="w-full bg-gray-100 py-16 px-6 md:px-16 lg:px-24 text-center text-[#0c2847] relative overflow-hidden">
      {/* Slanted brand green background shapes matching hero with depth */}
      <div
        className="absolute bg-gradient-to-br from-brand/60 to-transparent opacity-35 pointer-events-none z-0 hidden md:block"
        style={{
          top: '-20%',
          left: '5%',
          width: '400px',
          height: '450px',
          clipPath: 'polygon(19% 0%, 50% 0%, 31% 100%, 0% 100%)',
          filter: 'drop-shadow(10px 10px 15px rgba(0, 0, 0, 0.10))'
        }}
      />
      <div
        className="absolute bg-gradient-to-tl from-brand/60 to-transparent opacity-35 pointer-events-none z-0 hidden md:block"
        style={{
          bottom: '-25%',
          right: '5%',
          width: '450px',
          height: '450px',
          clipPath: 'polygon(19% 0%, 50% 0%, 31% 100%, 0% 100%)',
          filter: 'drop-shadow(-10px -10px 15px rgba(0, 0, 0, 0.10))'
        }}
      />

      <div className="max-w-[1440px] mx-auto text-center mb-16 relative z-10">
        <h2 className="text-[28px] lg:text-[34px] font-bold text-[#0c2847] uppercase tracking-wider relative inline-block pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-brand">
          Explorez nos Secteurs
        </h2>
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Embla Viewport */}
        <div className="overflow-hidden" ref={emblaRef}>
          {/* Embla Container */}
          <div className="flex -ml-4 select-none">
            {sectors.map((sector, index) => (
              /* Embla Slide */
              <div
                key={index}
                className="flex-[0_0_50%] pl-4 sm:flex-[0_0_33.333%] md:flex-[0_0_25%] lg:flex-[0_0_20%] xl:flex-[0_0_14.285%] flex flex-col items-center gap-3 group cursor-pointer shrink-0"
              >
                <div className="w-[120px] h-[120px] lg:w-[145px] lg:h-[145px] bg-white rounded-lg overflow-hidden relative shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  <Image src={sector.img} alt={sector.title} fill sizes="(max-width: 1024px) 120px, 145px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <span className="text-[12px] lg:text-[13px] max-w-[120px] lg:max-w-[145px] leading-tight font-medium text-center">{sector.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Left Arrow Button */}
        <button
          onClick={scrollPrev}
          className="absolute -left-8 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Secteurs précédents"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={scrollNext}
          className="absolute -right-8 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Secteurs suivants"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
