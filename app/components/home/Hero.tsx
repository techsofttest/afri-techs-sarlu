"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Button from "../ui/Button";

const slides = [
  {
    title: "Machinisme Agricole et Équipements de Précision",
    desc: "Technologie agricole moderne pour l'Afrique : tracteurs, outils de récolte et équipements de précision.",
    img: "/hero/Agricultural Machinery and Equipment.png",
  },
  {
    title: "Fourniture de Lubrifiants et Pièces de Rechange",
    desc: "Lubrifiants et pièces de rechange pour garantir la longévité de vos machines.",
    img: "/hero/Lubricants and Spare Parts Supply.png",
  },
  {
    title: "Services de Forage Industriel, Résidentiel et Minier",
    desc: "Forage hydraulique, forages miniers et services d'adduction d'eau.",
    img: "/hero/Industrial, Residential, and Mining Drilling Services.png",
  },
  {
    title: "Distribution de Machines, Véhicules et Équipements",
    desc: "Fourniture de véhicules commerciaux, engins de TP et machineries industrielles.",
    img: "/hero/Machinery, Motor Vehicles, and Equipment Distribution.png",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const safeSlideIndex = currentSlide < slides.length ? currentSlide : 0;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <section className="w-full max-w-[1440px] flex flex-col md:flex-row items-stretch md:h-[calc(90vh-80px)] min-h-[500px] relative overflow-hidden">
        {/* Left Text content: 40% width on md+ */}
        <div className="md:w-[40%] flex flex-col justify-center items-start text-left z-10 py-16 pl-6 pr-6 md:pl-16 md:pr-12 lg:pl-24 lg:pr-16 transition-all duration-500">
          <h1 className="text-[38px] lg:text-[46px] leading-[1.1] mb-6 text-[#171717] font-semibold min-h-[130px] lg:min-h-[160px] flex items-center">
            {slides[safeSlideIndex].title}
          </h1>
          <p className="text-[20px] text-[#171717] mb-8 max-w-md min-h-[80px]">
            {slides[safeSlideIndex].desc}
          </p>
          <div className="flex gap-4">
            <Button variant="primary" size="md">
              Découvrir
            </Button>
            <Button variant="secondary" size="md">
              Consulter
            </Button>
          </div>
        </div>

        {/* Right Image content: 60% width on md+ */}
        <div className="md:w-[60%] w-full relative min-h-[400px] md:min-h-0">
          {/* Tilted brand green rectangle aligned to bottom left */}
          <div
            className="absolute bg-brand z-10 hidden md:block transition-all duration-500"
            style={{
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              clipPath: 'polygon(19% 40%, 32% 40%, 16% 100%, 4% 100%)'
            }}
          />
          {/* Slanted Image Container */}
          <div
            className="absolute inset-0 w-full h-full transition-all duration-700 ease-in-out overflow-hidden"
            style={{
              clipPath: 'polygon(45% 0, 100% 0, 100% 100%, 20% 100%)'
            }}
          >
            <div
              className="w-full h-full flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${safeSlideIndex * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="relative w-full h-full shrink-0">
                  <Image
                    src={slide.img}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === safeSlideIndex}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Left Arrow Button */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Slide précédent"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        {/* Right Arrow Button */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
          aria-label="Slide suivant"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* Carousel Indicators */}
      <div className="flex justify-center items-center gap-2.5 pt-8 pb-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${safeSlideIndex === index ? "w-18 bg-btn" : "w-1.5 bg-gray-400 hover:bg-gray-600"
              }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </>
  );
}
