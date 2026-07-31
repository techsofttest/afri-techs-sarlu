"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Button from "../ui/Button";

export interface ProductItem {
  tag: string;
  title: string;
  desc: string;
  img: string;
}

interface FeaturedSolutionsProps {
  title?: string;
  products?: ProductItem[];
}

const defaultProducts: ProductItem[] = [
  { tag: "Agriculture", title: "Tracteurs Powertrac", desc: "Tracteurs robustes conçus pour maximiser les rendements et résister aux conditions exigeantes.", img: "/products/tracteurs_powertrac.png" },
  { tag: "Énergie", title: "Installations Solaires", desc: "Systèmes solaires complets de haute performance pour besoins résidentiels et industriels.", img: "/products/Installations Solaires.jpg" },
  { tag: "IT & Réseaux", title: "Infrastructures Cloud", desc: "Intégration cloud hybride sécurisée et cybersécurité avancée pour entreprises.", img: "/products/Cloud Infrastructures.jpg" },
  { tag: "Logistique", title: "Transit & Approvisionnement", desc: "Services complets d'importation, d'exportation et de gestion de chaîne logistique africaine.", img: "/products/Transit & Supply.jpg" },
  { tag: "Lubrifiants", title: "Huiles de Qualité", desc: "Gamme de lubrifiants industriels certifiés pour garantir la longévité de vos moteurs.", img: "/products/Quality Oils.jpg" },
  { tag: "Forage", title: "Forages Hydrauliques", desc: "Forages de précision pour l'alimentation en eau potable et l'irrigation agricole.", img: "/products/Precision drilling for drinking water supply and agricultural irrigation..jpg" }
];

export default function FeaturedSolutions({
  title = "Nos Solutions Phares",
  products = defaultProducts
}: FeaturedSolutionsProps) {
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
    <section className="w-full py-16 px-6 md:px-16 lg:px-24 bg-white relative">
      <div className="max-w-[1440px] mx-auto text-center mb-16">
        <h2 className="text-[28px] lg:text-[34px] font-bold text-[#171717] uppercase tracking-wider relative inline-block pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-brand">
          {title}
        </h2>
      </div>

      <div className="max-w-[1440px] mx-auto relative">
        {/* Embla Viewport */}
        <div className="overflow-hidden" ref={emblaRef}>
          {/* Embla Container */}
          <div className="flex -ml-6 select-none">
            {products.map((item, index) => (
              /* Embla Slide */
              <div
                key={index}
                className="flex-[0_0_100%] pl-6 sm:flex-[0_0_50%] lg:flex-[0_0_25%] flex flex-col text-left bg-transparent shrink-0"
              >
                <div className="relative h-[220px] w-full rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={item.img.startsWith('/') ? item.img : `${item.img}?auto=format&fit=crop&w=600&q=80`}
                    alt={item.title}
                    fill
                    className="object-cover pointer-events-none"
                  />
                </div>
                <div className="pt-4 flex flex-col flex-1 items-start">
                  <span className="bg-brand/70 text-[#171717] text-[12px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold mb-3 self-start">
                    {item.tag}
                  </span>
                  <h3 className="text-[22px] font-semibold mb-3 leading-snug line-clamp-2">{item.title}</h3>
                  <p className="text-[15px] text-[#4a4a4a] mb-6 flex-1 line-clamp-3 min-h-[68px]">{item.desc}</p>
                  <Button variant="primary" size="sm" className="w-auto px-5 py-2">
                    Demander un Devis
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Left Arrow Button */}
        <button
          onClick={scrollPrev}
          className="absolute -left-8 top-1/3 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Solutions précédentes"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={scrollNext}
          className="absolute -right-8 top-1/3 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Solutions suivantes"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Products Carousel Indicators */}
      <div className="flex justify-center items-center gap-2.5 pt-8">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${selectedIndex === index ? "w-18 bg-btn" : "w-1.5 bg-gray-400 hover:bg-gray-600"
              }`}
            aria-label={`Product Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
