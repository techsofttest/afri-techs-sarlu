"use client";

import React, { use } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import Button from "@/components/ui/Button";
import { servicesData } from "@/lib/services";
import { notFound } from "next/navigation";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const resolvedParams = use(params);
  const service = servicesData.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header forceSolidBg />

      {/* Hero Header Section */}
      <section className="bg-[#0c2847] text-white pt-[140px] pb-16 px-6 md:px-16 lg:px-24 relative overflow-hidden">
        {/* Slanted green background shape */}
        <div
          className="absolute bg-gradient-to-br from-brand/20 to-transparent opacity-30 pointer-events-none z-0"
          style={{
            top: "-10%",
            right: "10%",
            width: "450px",
            height: "450px",
            clipPath: "polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-white mb-6 transition-colors"
          >
            ← Retour à tous les services
          </Link>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wider mb-3 leading-tight">
            {service.title}
          </h1>
          <p className="text-gray-300 text-lg md:text-xl font-medium max-w-3xl leading-relaxed">
            {service.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-16">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Column: Details & Features */}
          <div className="w-full lg:w-2/3 flex flex-col gap-8">
            {/* Main Image Banner */}
            <div className="relative w-full h-[320px] md:h-[400px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-[#0c2847]">Présentation du Service</h2>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed whitespace-pre-line">
                {service.longDesc}
              </p>
            </div>

            {/* Features/Solutions offered */}
            <div className="flex flex-col gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-[#0c2847] mb-2">Nos prestations incluent :</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <span className="text-brand text-lg">✔</span>
                    <span className="text-gray-800 font-medium text-sm md:text-base leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Benefits & Action CTA */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6 lg:sticky lg:top-[130px]">
            {/* Key Benefits Card */}
            <div className="bg-[#f8f9fa] border border-gray-200 rounded-2xl p-8 flex flex-col gap-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#0c2847] uppercase tracking-wider border-b border-gray-200 pb-3">
                Pourquoi nous choisir ?
              </h3>
              <ul className="flex flex-col gap-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <span className="w-2 h-2 rounded-full bg-brand shrink-0 mt-2.5" />
                    <span className="text-gray-700 text-sm md:text-base leading-relaxed font-medium">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Call to Action Card */}
            <div className="bg-[#0c2847] text-white rounded-2xl p-8 flex flex-col gap-5 text-center shadow-md relative overflow-hidden">
              <div
                className="absolute bg-gradient-to-br from-brand/20 to-transparent opacity-30 pointer-events-none z-0"
                style={{
                  bottom: "-20%",
                  left: "-20%",
                  width: "200px",
                  height: "200px",
                  clipPath: "circle(50% at 50% 50%)",
                }}
              />
              <h3 className="text-xl font-bold relative z-10">Besoin d&apos;une solution sur mesure ?</h3>
              <p className="text-gray-300 text-sm leading-relaxed relative z-10">
                Contactez nos experts ou explorez notre catalogue de produits pour formuler une demande de devis personnalisée.
              </p>
              <div className="flex flex-col gap-3 mt-2 relative z-10">
                <Link href="/#produits">
                  <Button variant="secondary" className="w-full justify-center text-white font-bold text-sm border-white/50 hover:bg-white hover:text-[#0c2847]">
                    Voir les Produits
                  </Button>
                </Link>
                <Link href="/checkout">
                  <button
                    className="w-full justify-center font-bold text-sm transition-all duration-300 inline-flex items-center rounded-sm px-8 py-3 border bg-[#93AB3D]/80 text-[#fff] border-[#93AB3D] hover:opacity-90"
                  >
                    Faire une demande
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
