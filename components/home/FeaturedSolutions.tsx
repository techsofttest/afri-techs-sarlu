"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Button from "../ui/Button";
import Card from "../ui/Card";

export interface ProductItem {
  id: string;
  tag: string;
  title: string;
  desc: string;
  img: string;
  price?: string;
  priceValue?: number;
  inStock?: boolean;
}

interface FeaturedSolutionsProps {
  title?: string;
  products?: ProductItem[];
}

const defaultProducts: ProductItem[] = [
  { id: "agri-6", tag: "Agriculture", title: "Tracteurs Powertrac", desc: "Tracteurs robustes conçus pour maximiser les rendements et résister aux conditions exigeantes.", img: "/products/tracteurs_powertrac.png", price: "12 500 €", priceValue: 12500, inStock: true },
  { id: "solar-1", tag: "Énergie", title: "Installations Solaires", desc: "Systèmes solaires complets de haute performance pour besoins résidentiels et industriels.", img: "/products/Installations Solaires.jpg", price: "2 990 €", priceValue: 2990, inStock: true },
  { id: "it-1", tag: "IT & Réseaux", title: "Infrastructures Cloud", desc: "Intégration cloud hybride sécurisée et cybersécurité avancée pour entreprises.", img: "/products/Cloud Infrastructures.jpg", price: "450 €", priceValue: 450, inStock: true },
  { id: "trade-1", tag: "Logistique", title: "Transit & Approvisionnement", desc: "Services complets d'importation, d'exportation et de gestion de chaîne logistique africaine.", img: "/products/Transit & Supply.jpg", price: "Sur Devis", priceValue: 0, inStock: false },
  { id: "lubricants-1", tag: "Lubrifiants", title: "Huiles de Qualité", desc: "Gamme de lubrifiants industriels certifiés pour garantir la longévité de vos moteurs.", img: "/products/Quality Oils.jpg", price: "45 €", priceValue: 45, inStock: true },
  { id: "drills-1", tag: "Forage", title: "Forages Hydrauliques", desc: "Forages de précision pour l'alimentation en eau potable et l'irrigation agricole.", img: "/products/Precision drilling for drinking water supply and agricultural irrigation..jpg", price: "3 800 €", priceValue: 3800, inStock: true }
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
    <section className="w-full py-12 md:py-16 px-4 md:px-16 lg:px-24 bg-white relative">
      <div className="max-w-[1440px] mx-auto text-center mb-8 md:mb-16">
        <h2 className="text-[22px] sm:text-[28px] lg:text-[34px] font-bold text-[#0c2847] uppercase tracking-wider relative inline-block pb-3 md:pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-16 md:after:w-20 after:h-1 after:bg-brand">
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
                className="flex-[0_0_50%] pl-6 md:flex-[0_0_33.333%] lg:flex-[0_0_25%] xl:flex-[0_0_20%] flex flex-col text-left bg-transparent shrink-0"
              >
                <Card
                  tag={item.tag}
                  title={item.title}
                  desc={item.desc}
                  img={item.img}
                  price={item.price}
                  buttonText="Faire une demande"
                  onCardClick={() => window.location.href = `/products/${item.id}`}
                  onButtonClick={() => {
                    const event = new CustomEvent("open-request-modal", {
                      detail: {
                        id: item.id,
                        title: item.title,
                        img: item.img,
                        price: item.price || "0 €",
                        priceValue: item.priceValue || 0,
                        categoryName: item.tag
                      }
                    });
                    window.dispatchEvent(event);
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Left Arrow Button */}
        <button
          onClick={scrollPrev}
          className="hidden md:flex absolute -left-8 top-1/3 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Solutions précédentes"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={scrollNext}
          className="hidden md:flex absolute -right-8 top-1/3 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Solutions suivantes"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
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
