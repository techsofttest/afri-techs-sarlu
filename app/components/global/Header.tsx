"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Button from "../ui/Button";
import ProductsDropdown from "./ProductsDropdown";
import ServicesDropdown from "./ServicesDropdown";

export default function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [placeholder, setPlaceholder] = useState("");

  useEffect(() => {
    const placeholders = [
      "Rechercher des produits...",
      "Rechercher des services...",
      "Rechercher du matériel...",
      "Rechercher des actualités..."
    ];
    let timer: NodeJS.Timeout;
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let currentWord = placeholders[0];

    const type = () => {
      currentWord = placeholders[wordIdx];
      if (isDeleting) {
        setPlaceholder(currentWord.substring(0, charIdx - 1));
        charIdx--;
      } else {
        setPlaceholder(currentWord.substring(0, charIdx + 1));
        charIdx++;
      }

      let speed = 80;
      if (isDeleting) speed /= 2;

      if (!isDeleting && charIdx === currentWord.length) {
        speed = 2200; // Pause on full text
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % placeholders.length;
        speed = 400; // Pause before starting next text
      }

      timer = setTimeout(type, speed);
    };

    timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, []);

  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const productsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleProductsEnter = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    setIsProductsOpen(true);
  };

  const handleProductsLeave = () => {
    productsTimeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false);
    }, 150);
  };

  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setIsServicesOpen(true);
  };

  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 150);
  };

  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsAtTop(currentScrollY < 50);

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else {
        if (currentScrollY < lastScrollY) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const [activeCategory, setActiveCategory] = useState("agri");

  const categoryProducts: Record<string, { title: string; desc: string; link: string }[]> = {
    agri: [
      { title: "Tracteurs Powertrac", desc: "Tracteurs robustes conçus pour l'Afrique.", link: "#" },
      { title: "Euro 50 Plus Powerhouse", desc: "Puissance et polyvalence au champ.", link: "#" },
      { title: "Rotavator Fixe 1.2m", desc: "Fraise rotative pour le travail du sol.", link: "#" },
      { title: "Charrue à Double Disque", desc: "Labour profond efficace.", link: "#" },
      { title: "Épandeur Farm Maxx", desc: "Épandage d'engrais régulier.", link: "#" },
      { title: "Tracteur Powertrac 75 HP", desc: "Pour les grandes exploitations.", link: "#" }
    ],
    solar: [
      { title: "Installations Solaires", desc: "Kits de haute performance complets.", link: "#" },
      { title: "Kit Résidentiel Autonome", desc: "Électricité verte pour la maison.", link: "#" },
      { title: "Onduleurs Hybrides", desc: "Gestion intelligente de l'énergie.", link: "#" },
      { title: "Panneaux Monocristallins", desc: "Rendement photovoltaïque supérieur.", link: "#" }
    ],
    it: [
      { title: "Infrastructures Cloud", desc: "Hébergement sécurisé et évolutif.", link: "#" },
      { title: "Serveurs & Racks IT", desc: "Matériel informatique robuste.", link: "#" },
      { title: "Routeurs & Cisco", desc: "Réseaux d'entreprise résilients.", link: "#" },
      { title: "Solutions de Cybersécurité", desc: "Protection de vos données critiques.", link: "#" }
    ],
    lubricants: [
      { title: "Huiles de Qualité", desc: "Lubrifiants industriels certifiés.", link: "#" },
      { title: "Lubrifiants Moteur", desc: "Performance et longévité moteur.", link: "#" },
      { title: "Filtres de Rechange", desc: "Filtres à huile, air et carburant.", link: "#" },
      { title: "Graisses Haute Température", desc: "Graissage de roulements industriels.", link: "#" }
    ],
    drills: [
      { title: "Forages Hydrauliques", desc: "Forage de puits d'eau potable.", link: "#" },
      { title: "Forages Industriels & Miniers", desc: "Sondages de précision.", link: "#" },
      { title: "Pompes Submersibles", desc: "Adduction d'eau et irrigation.", link: "#" },
      { title: "Systèmes d'Irrigation", desc: "Arrosage agricole intelligent.", link: "#" }
    ]
  };

  return (
    <header className={`w-full flex flex-col fixed top-0 z-50 transition-all duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"} ${isAtTop ? "bg-transparent shadow-none" : "bg-white backdrop-blur-md shadow-sm"
      }`}>
      {/* Main Row */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-16 lg:px-24 py-4 gap-6 relative">
        {/* Logo */}
        <div className="flex items-center shrink-0">
          <Image
            src={isAtTop ? "/logo/logo-white2.png" : "/logo/logo.png"}
            alt="AFRI TECHS Logo"
            width={160}
            height={60}
            className="object-contain h-[65px] w-auto"
            priority
          />
        </div>

        {/* Navigation Links */}
        <nav className={`hidden lg:flex gap-8 font-medium items-center text-[14px] shrink-0 transition-colors duration-300 ${isAtTop ? "text-white" : "text-[#0c2847]"}`}>
          {/* Produits Mega Menu Dropdown */}
          <div
            onMouseEnter={handleProductsEnter}
            onMouseLeave={handleProductsLeave}
            className="group cursor-pointer py-5"
          >
            <span className="hover:text-brand flex items-center gap-1 transition-colors">Produits ▾</span>
            <ProductsDropdown
              isOpen={isProductsOpen}
              isAtTop={isAtTop}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              categoryProducts={categoryProducts}
            />
          </div>

          {/* Dropdown for Services & Support */}
          <div
            onMouseEnter={handleServicesEnter}
            onMouseLeave={handleServicesLeave}
            className="relative group cursor-pointer py-5"
          >
            <span className="hover:text-brand flex items-center gap-1 transition-colors">Nos Services ▾</span>
            <ServicesDropdown
              isOpen={isServicesOpen}
              isAtTop={isAtTop}
            />
          </div>

          <a href="#projets" className="hover:text-brand transition-colors">Projets</a>
          <a href="#a-propos" className="hover:text-brand transition-colors">À Propos</a>
        </nav>

        {/* Search bar in the middle with reduced width */}
        <div className={`flex-1 max-w-[400px] flex items-center rounded-sm overflow-hidden min-w-[200px] border transition-all duration-300 ${isAtTop ? "border-transparent" : "border-gray-800"}`}>
          <input
            type="text"
            placeholder={placeholder}
            className="w-full bg-white text-[#0c2847] px-4 py-2 text-[14px] outline-none h-10 placeholder:text-gray-400 placeholder:opacity-100"
          />
          <button className="bg-brand text-[#fff] px-5 h-10 hover:bg-opacity-90 transition-colors flex items-center justify-center font-bold cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Right link */}
        <div className="flex items-center gap-6 text-[14px] font-medium shrink-0">
          <Button variant={isAtTop ? "white" : "primary"} size="sm" className="px-5 py-2.5">
            Contactez-nous
          </Button>
        </div>
      </div>
    </header>
  );
}
