"use client";

import { useState, useMemo, use, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import Card from "@/components/ui/Card";

// Sub-components imports
import Breadcrumb from "@/components/products/Breadcrumb";
import ProductGallery from "@/components/products/ProductGallery";
import ProductDetailsInfo from "@/components/products/ProductDetailsInfo";
import ProductSpecsTable from "@/components/products/ProductSpecsTable";
import ProductFaqAccordion from "@/components/products/ProductFaqAccordion";
import ProductOrderCTA from "@/components/products/ProductOrderCTA";
import Button from "@/components/ui/Button";

import { mockProducts } from "@/components/products/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [quantity, setQuantity] = useState(1);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isBottomBarVisible, setIsBottomBarVisible] = useState(true);
  const footerRef = useRef<HTMLDivElement>(null);

  // Retrieve the current product
  const product = useMemo(() => {
    return mockProducts.find((p) => p.id === id) || mockProducts[0];
  }, [id]);

  // Gallery images (simulated alternative gallery from public/sectors and products)
  const galleryImages = useMemo(() => {
    return [
      product.img,
      "/sectors/machines_vehicules.png",
      "/sectors/machinisme_agricole.png",
      "/sectors/forages_industriels.png",
      "/sectors/genie_civil.png",
      "/sectors/logistique_transport.png"
    ];
  }, [product]);

  const [activeImage, setActiveImage] = useState(product.img);

  // Re-sync active image when product changes
  useMemo(() => {
    setActiveImage(product.img);
  }, [product]);

  // Pricing calculations (realistic Euro pricing, no fake formatting decimals)
  const basePrice = product.priceValue;
  const tier1Price = basePrice;
  const tier2Price = Math.round(basePrice * 0.95);
  const tier3Price = Math.round(basePrice * 0.90);

  // Current price based on quantity
  const currentPrice = useMemo(() => {
    if (quantity >= 10) return tier3Price;
    if (quantity >= 5) return tier2Price;
    return tier1Price;
  }, [quantity, tier1Price, tier2Price, tier3Price]);

  const subtotal = currentPrice * quantity;

  // Recommendations: Other products from same category
  const recommendations = useMemo(() => {
    return mockProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 6); // Load up to 6 products for a richer carousel experience
  }, [product]);

  // Carousel hooks & State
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

  // Toggle FAQ accordion
  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Observer to hide bottom bar when footer is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If footer is intersecting (visible), hide the bar. Otherwise, show it.
        setIsBottomBarVisible(!entry.isIntersecting);
      },
      {
        root: null, // observing relative to viewport
        rootMargin: "0px",
        threshold: 0.1 // 10% of the footer is visible
      }
    );

    const currentFooterRef = footerRef.current;
    if (currentFooterRef) {
      observer.observe(currentFooterRef);
    }

    return () => { if (currentFooterRef) observer.unobserve(currentFooterRef) };
  }, []);

  // Dynamic breadcrumb path
  const breadcrumbItems = useMemo(() => {
    return [
      { label: "Produits", href: "/products" },
      { label: product.title }
    ];
  }, [product]);

  // Dynamic key attributes based on category
  const keyAttributes = useMemo(() => {
    const attrs: Record<string, { label: string; value: string }[]> = {
      agri: [
        { label: "État", value: "Neuf" },
        { label: "Garantie", value: "24 Mois" },
        { label: "Puissance", value: "50 CV" }
      ],
      solar: [
        { label: "Rendement", value: "21.8 %" },
        { label: "Garantie", value: "10 Ans" },
        { label: "Norme", value: "CE / IP65" }
      ],
      it: [
        { label: "SLA", value: "99.99 %" },
        { label: "Sécurité", value: "AES-256" },
        { label: "Type", value: "Hybride" }
      ],
      lubricants: [
        { label: "Viscosité", value: "15W-40" },
        { label: "Norme", value: "API CI-4" },
        { label: "Volume", value: "20L / 200L" }
      ],
      drills: [
        { label: "Profondeur", value: "150 m" },
        { label: "Débit", value: "15 m³/h" },
        { label: "Pompe", value: "Solaire" }
      ]
    };
    return attrs[product.category] || [
      { label: "État", value: "Neuf d'usine" },
      { label: "Garantie", value: "24 Mois" },
      { label: "Normes", value: "CE / ISO 9001" }
    ];
  }, [product]);

  // Realistic technical details based on product category
  const techSpecs = useMemo(() => {
    const specs: Record<string, { label: string; value: string }[]> = {
      agri: [
        { label: "Marque & Motorisation", value: "Powertrac Diesel Turbo" },
        { label: "Puissance effective", value: "50 CV / 75 CV (selon modèle)" },
        { label: "Transmission", value: "8 rapports avant + 2 arrière" },
        { label: "Norme environnementale", value: "Émissions réduites Stage V" },
        { label: "Capacité du réservoir", value: "60 Litres" },
        { label: "Type d'embrayage", value: "Double embrayage à sec" },
        { label: "Poids en ordre de marche", value: "2 100 kg" },
        { label: "Capacité de relevage", value: "1 800 kg" }
      ],
      solar: [
        { label: "Technologie des cellules", value: "Monocristallin silicium haute efficacité" },
        { label: "Rendement de conversion", value: "21.8 %" },
        { label: "Puissance maximale", value: "450W par panneau" },
        { label: "Tension nominale", value: "41.5 V" },
        { label: "Température de service", value: "-40°C à +85°C" },
        { label: "Onduleur intégré", value: "Onduleur hybride synchronisé réseau" },
        { label: "Capacité de stockage", value: "Lithium LiFePO4 évolutif 10kWh" },
        { label: "Indice de protection", value: "IP65 (résistant aux intempéries)" }
      ],
      it: [
        { label: "Sécurité & Cryptage", value: "Chiffrement AES-256 bit de bout en bout" },
        { label: "Taux de disponibilité SLA", value: "99.99 % garanti" },
        { label: "Conformité réglementaire", value: "Certifié RGPD & ISO 27001" },
        { label: "Type d'infrastructure", value: "Hybride Cloud & On-Premise" },
        { label: "Pare-feu intégré", value: "Protection active anti-DDoS" },
        { label: "Nombre de serveurs VM", value: "Évolutif sans interruption" },
        { label: "Bande passante réseau", value: "Jusqu'à 10 Gbps symétrique" },
        { label: "Support technique client", value: "24/7/365 Ingénieurs Dédiés" }
      ],
      lubricants: [
        { label: "Indice de viscosité", value: "SAE 15W-40 / 5W-30" },
        { label: "Homologations constructeurs", value: "API CI-4 / SL, ACEA E7" },
        { label: "Applications cibles", value: "Moteurs diesel lourds et machinerie" },
        { label: "Conditionnement", value: "Fûts de 20L ou Tonnes de 200L" },
        { label: "Stabilité thermique", value: "Haute résistance à l'oxydation" },
        { label: "Point d'écoulement", value: "-30 °C" },
        { label: "Point d'éclair (ouvert)", value: "220 °C" },
        { label: "Formule additifs", value: "Anti-friction zinc enrichi" }
      ],
      drills: [
        { label: "Profondeur maximale", value: "Jusqu'à 150 mètres" },
        { label: "Diamètre de tubage", value: "140 mm PVC / Acier renforcé" },
        { label: "Pompe associée", value: "Pompe immergée solaire à haut débit" },
        { label: "Débit moyen estimé", value: "5 à 15 m³/heure" },
        { label: "Type de sol supporté", value: "Terrains sédimentaires et rocheux" },
        { label: "Source d'alimentation", value: "Solaire / Générateur triphasé" },
        { label: "Type de tête de forage", value: "Tricône carbure renforcé" },
        { label: "Garantie forage", value: "10 ans intégrité du puits" }
      ]
    };
    return specs[product.category] || [
      { label: "Modèle", value: "Référence Standard" },
      { label: "Garantie", value: "24 mois pièces et main d'œuvre" }
    ];
  }, [product]);

  const faqs = [
    {
      q: "Comment puis-je demander un devis personnalisé ?",
      a: "Vous pouvez cliquer sur le bouton 'Envoyer une demande' pour remplir notre formulaire de contact rapide, ou utiliser l'option 'Chatter maintenant' pour échanger en direct avec notre équipe commerciale."
    },
    {
      q: "Quelles sont les options de livraison disponibles ?",
      a: "Nous livrons dans toute la sous-région ouest-africaine. Les modalités de livraison, de transport et de dédouanement sont négociées au cas par cas lors de la rédaction de l'offre commerciale."
    },
    {
      q: "Quelle garantie offrez-vous sur vos équipements ?",
      a: "Tous nos équipements neufs bénéficient d'une garantie constructeur de 12 à 24 mois, complétée par un accompagnement technique local de notre équipe SAV."
    },
    {
      q: "Proposez-vous des facilités de paiement ?",
      a: "Des échelonnements de paiement peuvent être étudiés pour les coopératives agricoles et les entreprises partenaires sous réserve d'éligibilité et de validation financière."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0c2847]">
      <Header forceSolidBg={true} />

      <main className="flex-1 w-full pt-[80px]">
        {/* Reused Breadcrumb Component */}
        <Breadcrumb items={breadcrumbItems} />

        {/* Unified Grid Layout for Page-Long Sticky Column */}
        <section className="w-full max-w-[1440px] mx-auto px-0 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* LEFT COLUMN: Contains product details and all lower sections (lg:col-span-8) */}
            <div className="lg:col-span-8 flex flex-col gap-16">

              {/* Upper Section: Gallery & Details side by side */}
              <div className="flex flex-col lg:flex-row gap-10 items-start px-4 md:px-8 lg:px-0">

                {/* Image Gallery Component */}
                <ProductGallery
                  galleryImages={galleryImages}
                  activeImage={activeImage}
                  setActiveImage={setActiveImage}
                  title={product.title}
                />

                {/* Details & Price Component */}
                <div className="flex-1 min-w-0 w-full">
                  <ProductDetailsInfo
                    tag={product.tag}
                    title={product.title}
                    categoryName={product.categoryName}
                    tier1Price={tier1Price}
                    tier2Price={tier2Price}
                    tier3Price={tier3Price}
                    quantity={quantity}
                    setQuantity={setQuantity}
                    keyAttributes={keyAttributes}
                  />
                </div>

              </div>

              {/* CTA for Mobile/Tablet - Placed below details, hidden on desktop */}
              <div className="lg:hidden w-full px-4 md:px-8 lg:px-0 -mt-8">
                <ProductOrderCTA
                  currentPrice={currentPrice}
                  subtotal={subtotal}
                  quantity={quantity}
                  product={{
                    id: product.id,
                    title: product.title,
                    img: product.img,
                    price: product.price,
                    priceValue: product.priceValue,
                    categoryName: product.categoryName
                  }}
                />
              </div>

              {/* Technical Specifications Component */}
              <ProductSpecsTable
                desc={product.desc}
                techSpecs={techSpecs}
              />

              {/* Gallery Grid */}
              <div className="px-4 md:px-8 lg:px-0">
                <h2 className="text-[24px] font-bold text-[#0c2847] uppercase tracking-wider mb-6 pb-2 border-b border-gray-100 font-sans ">
                  Galerie Images
                </h2>

                <div className="flex flex-col gap-2">
                  {/* First 4 images as 2-column grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {galleryImages.slice(0, 4).map((imgUrl, idx) => (
                      <div key={idx} className="relative aspect-square rounded-sm overflow-hidden bg-[#f8f9fa] hover:opacity-95 transition-opacity">
                        <Image src={imgUrl} alt={`Product detail top ${idx}`} fill sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 250px" className="object-cover" />
                      </div>
                    ))}
                  </div>

                  {/* Remaining images (index 4+) as 3-column grid below */}
                  {galleryImages.length > 4 && (
                    <div className="grid grid-cols-3 gap-2">
                      {galleryImages.slice(4).map((imgUrl, idx) => (
                        <div key={idx} className="relative aspect-square rounded-sm overflow-hidden bg-[#f8f9fa] hover:opacity-95 transition-opacity">
                          <Image src={imgUrl} alt={`Product detail bottom ${idx}`} fill sizes="(max-width: 768px) 33vw, (max-width: 1200px) 25vw, 180px" className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* FAQ Accordion Component */}
              <ProductFaqAccordion
                faqs={faqs}
                activeFaq={activeFaq}
                toggleFaq={toggleFaq}
              />

              {/* Recommendations Section (Premium slider design matched to home page) */}
              {recommendations.length > 0 && (
                <div className="px-4 md:px-8 lg:px-0">
                  <h2 className="text-[24px] font-bold text-[#0c2847] uppercase tracking-wider mb-8 font-sans">
                    Produits Recommandés
                  </h2>

                  <div className="relative">
                    {/* Embla Viewport */}
                    <div className="overflow-hidden lg:-ml-6" ref={emblaRef}>
                      <div className="flex -ml-6 select-none">
                        {recommendations.map((rec) => (
                          <div
                            key={rec.id}
                            className="flex-[0_0_50%] min-w-0 md:flex-[0_0_40%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%] pl-6 flex flex-col text-left shrink-0"
                          >
                            <Card
                              tag={rec.tag}
                              title={rec.title}
                              desc={rec.desc}
                              img={rec.img}
                              price={rec.price}
                              buttonText="Faire une demande"
                              onCardClick={() => window.location.href = `/products/${rec.id}`}
                              onButtonClick={() => {
                                const event = new CustomEvent("open-request-modal", {
                                  detail: {
                                    id: rec.id,
                                    title: rec.title,
                                    img: rec.img,
                                    price: rec.price,
                                    priceValue: rec.priceValue,
                                    categoryName: rec.categoryName
                                  }
                                });
                                window.dispatchEvent(event);
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Left/Right Floating Navigation Buttons */}
                    <button
                      onClick={scrollPrev}
                      className="absolute left-0 lg:-left-4 top-1/3 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
                      aria-label="Solutions précédentes"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={scrollNext}
                      className="absolute right-0 lg:-right-4 top-1/3 -translate-y-1/2 z-20 w-8 h-8 bg-[#1f2937] hover:bg-[#374151] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer rounded-sm"
                      aria-label="Solutions suivantes"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Horizontal Line Pagination Dots */}
                  <div className="flex justify-center items-center gap-2 pt-8">
                    {recommendations.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => scrollTo(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${selectedIndex === index ? "w-12 bg-[#0c2847]" : "w-1.5 bg-gray-400 hover:bg-gray-600"
                          }`}
                        aria-label={`Slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* RIGHT COLUMN: Sticky CTA Panel (lg:col-span-4) */}
            <div className="hidden lg:block lg:col-span-4 sticky top-[120px] z-20">
              <ProductOrderCTA
                currentPrice={currentPrice}
                subtotal={subtotal}
                quantity={quantity}
                product={{
                  id: product.id,
                  title: product.title,
                  img: product.img,
                  price: product.price,
                  priceValue: product.priceValue,
                  categoryName: product.categoryName
                }}
              />
            </div>

          </div>
        </section>
      </main>

      <div ref={footerRef}>
        <Footer />
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className={`fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 p-3 z-50 lg:hidden shadow-[0_-2px_10px_rgba(0,0,0,0.05)] transition-transform duration-300 ${isBottomBarVisible ? "translate-y-0" : "translate-y-full"}`}>
        <div className="flex flex-col gap-3 w-full max-w-md mx-auto">
          <Button
            variant="secondary"
            className="w-full justify-center py-3 text-[14px] font-bold gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
            </svg>
            Chatter maintenant
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              const event = new CustomEvent("open-request-modal", {
                detail: {
                  id: product.id,
                  title: product.title,
                  img: product.img,
                  price: product.price,
                  priceValue: product.priceValue,
                  categoryName: product.categoryName,
                  quantity: quantity,
                  skipModal: true
                }
              });
              window.dispatchEvent(event);
            }}
            className="w-full justify-center py-3 text-[14px] font-bold gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            Faire une demande de devis
          </Button>
        </div>
      </div>
    </div>
  );
}
