"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Button from "../ui/Button";

const projects = [
  {
    tag: "Machinisme Agricole",
    title: "Mécanisation de la Coopérative Kankan",
    desc: "Déploiement de 12 tracteurs Euro 50 Plus et équipements de labour pour moderniser la production rizicole locale.",
    location: "Kankan, Guinée",
    img: "/projects/project1.png"
  },
  {
    tag: "Énergie Solaire",
    title: "Centrale Solaire Hybride de Boké",
    desc: "Installation d'un système micro-réseau solaire de 150 kWc pour alimenter en électricité verte un site industriel distant.",
    location: "Boké, Guinée",
    img: "/projects/project2.png"
  },
  {
    tag: "IT & Télécoms",
    title: "Infrastructure Réseau de la Banque Centrale",
    desc: "Migration vers un cloud privé sécurisé avec intégration de solutions de cybersécurité haut de gamme.",
    location: "Conakry, Guinée",
    img: "/projects/project3.png"
  },
  {
    tag: "Forages",
    title: "Forage Potable de Kindia",
    desc: "Forage de 12 puits d'eau potable profonds équipés de pompes solaires submersibles pour les zones rurales.",
    location: "Kindia, Guinée",
    img: "/projects/project4.png"
  },
  {
    tag: "Lubrifiants",
    title: "Maintenance de Flotte Logistique",
    desc: "Fourniture exclusive de lubrifiants certifiés et maintenance préventive pour une flotte de 80 camions.",
    location: "Conakry, Guinée",
    img: "/projects/project5.png"
  }
];

export default function FeaturedProjects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start"
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="projets" className="w-full py-16 px-6 md:px-16 lg:px-24 bg-white text-[#171717]">
      <div className="max-w-[1440px] mx-auto text-center">

        {/* Unified Section Header */}
        <div className="max-w-[1440px] mx-auto text-center mb-16">
          <h2 className="text-[28px] lg:text-[34px] font-bold text-[#171717] uppercase tracking-wider relative inline-block pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-brand">
            Projets Phares
          </h2>
        </div>

        <div className="max-w-[1440px] mx-auto relative">
          {/* Embla Viewport */}
          <div className="overflow-hidden" ref={emblaRef}>
            {/* Embla Container */}
            <div className="flex -ml-6 select-none">
              {projects.map((project, index) => (
                /* Embla Slide */
                <div
                  key={index}
                  className="flex-[0_0_100%] pl-6 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] flex flex-col text-left bg-transparent shrink-0"
                >
                  <div className="relative h-[480px] w-full border border-gray-300 rounded-lg overflow-hidden group cursor-pointer flex flex-col justify-end text-white">
                    {/* Image Background with Zoom */}
                    <Image
                      src={project.img}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 z-0"
                    />

                    {/* Dark Gradient Overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent z-10" />

                    {/* Tag Overlay */}
                    <span className="absolute top-4 left-4 bg-brand/80 text-[#171717] text-[12px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-bold z-20">
                      {project.tag}
                    </span>

                    {/* Text Details Overlay with Lift Transition */}
                    <div className="p-6 relative z-20 transition-transform duration-300 ease-out transform translate-y-12 group-hover:translate-y-0">
                      <span className="text-[12px] text-gray-300 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {project.location}
                      </span>
                      <h3 className="text-[20px] font-bold text-white mb-2 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-[14px] text-gray-200 leading-relaxed line-clamp-3">
                        {project.desc}
                      </p>

                      {/* Secondary button that fades in as the content lifts */}
                      <div className="mt-4 pt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                        <Button variant="white" size="sm" className="w-auto px-5 py-2">
                          Lire plus →
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={scrollPrev}
            className="absolute -left-8 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
            aria-label="Projets précédents"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          {/* Right Arrow Button */}
          <button
            onClick={scrollNext}
            className="absolute -right-8 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
            aria-label="Projets suivants"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center items-center gap-2.5 pt-8">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${selectedIndex === index ? "w-18 bg-btn" : "w-1.5 bg-gray-400 hover:bg-gray-600"
                }`}
              aria-label={`Project Slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
