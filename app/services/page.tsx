"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import { servicesData } from "@/lib/services";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header forceSolidBg />

      {/* Hero Section */}
      <section className="bg-[#0c2847] text-white pt-[140px] pb-16 px-6 md:px-16 lg:px-24 text-center relative overflow-hidden">
        {/* Slanted green background shape to match brand */}
        <div
          className="absolute bg-gradient-to-br from-brand/20 to-transparent opacity-40 pointer-events-none z-0"
          style={{
            top: "-10%",
            left: "10%",
            width: "500px",
            height: "500px",
            clipPath: "polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)",
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wider mb-4">
            Nos Services & Solutions
          </h1>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Découvrez nos expertises sectorielles conçues pour soutenir la croissance industrielle, agricole et technologique en Afrique.
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {servicesData.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="flex flex-col text-left bg-transparent w-full group relative overflow-hidden transition-all duration-300 cursor-pointer"
            >
              {/* Image with zoom on hover — shrinks to reveal button */}
              <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover pointer-events-none"
                />
              </div>

              {/* Text content */}
              <div className="pt-3 flex flex-col flex-1 items-start w-full">
                <h4 className="text-[20px] font-bold mb-1 leading-snug line-clamp-1 font-sans text-[#0c2847] group-hover:text-brand transition-colors">
                  {service.title}
                </h4>
                <p className="text-[15px] text-[#3a3a3a] mb-2 line-clamp-2 min-h-[46px]">
                  {service.shortDesc}
                </p>

                {/* Always-visible tertiary "En savoir plus" button */}
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0c2847] group-hover:text-brand transition-colors underline-offset-2 group-hover:underline">
                    En savoir plus
                    <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

