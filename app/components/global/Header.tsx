"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Button from "../ui/Button";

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

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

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
    <header className={`w-full bg-[#171717] flex flex-col sticky top-0 z-50 shadow-md transition-transform duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"
      }`}>
      {/* Main Row */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-16 lg:px-24 py-4 gap-6 relative">
        {/* Logo */}
        <div className="flex items-center shrink-0">
          <Image
            src="/logo/logo-white2.png"
            alt="AFRI TECHS Logo"
            width={160}
            height={60}
            className="object-contain h-[65px] w-auto"
            priority
          />
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex gap-8 font-medium items-center text-[14px] text-white shrink-0">
          {/* Produits Mega Menu Dropdown */}
          <div
            onMouseEnter={handleProductsEnter}
            onMouseLeave={handleProductsLeave}
            className="group cursor-pointer py-5"
          >
            <span className="hover:text-brand flex items-center gap-1 transition-colors">Produits ▾</span>
            <div className={`absolute left-6 right-6 md:left-16 md:right-16 lg:left-24 lg:right-24 top-full pt-3 z-50 ${isProductsOpen ? "block" : "hidden"}`}>
              <div className="bg-[#171717] border border-[#333333] rounded-sm shadow-xl grid grid-cols-12 overflow-hidden text-left p-8 gap-8 min-h-[380px]">
                {/* Categories on left (4 cols) */}
                <div className="col-span-4 border-r border-[#333333]/50 pr-6 flex flex-col gap-2">
                  <h4 className="text-[12px] font-bold text-brand uppercase tracking-widest mb-2 pl-3">Catégories</h4>
                  <ul className="flex flex-col gap-1 text-[13px]">
                    <li
                      onMouseEnter={() => setActiveCategory("agri")}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "agri" ? "text-brand bg-white/5 border-l-2 border-brand font-semibold" : "text-gray-300 hover:text-brand hover:bg-white/5"
                        }`}
                    >
                      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707" />
                      </svg>
                      <span>Machinisme Agricole</span>
                    </li>
                    <li
                      onMouseEnter={() => setActiveCategory("solar")}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "solar" ? "text-brand bg-white/5 border-l-2 border-brand font-semibold" : "text-gray-300 hover:text-brand hover:bg-white/5"
                        }`}
                    >
                      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <circle cx="12" cy="12" r="5" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                      </svg>
                      <span>Énergie Solaire</span>
                    </li>
                    <li
                      onMouseEnter={() => setActiveCategory("it")}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "it" ? "text-brand bg-white/5 border-l-2 border-brand font-semibold" : "text-gray-300 hover:text-brand hover:bg-white/5"
                        }`}
                    >
                      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                        <line x1="6" y1="6" x2="6.01" y2="6" />
                        <line x1="6" y1="18" x2="6.01" y2="18" />
                      </svg>
                      <span>IT & Cloud Solutions</span>
                    </li>
                    <li
                      onMouseEnter={() => setActiveCategory("lubricants")}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "lubricants" ? "text-brand bg-white/5 border-l-2 border-brand font-semibold" : "text-gray-300 hover:text-brand hover:bg-white/5"
                        }`}
                    >
                      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a7 7 0 007-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 007 7z" />
                      </svg>
                      <span>Lubrifiants Industriels</span>
                    </li>
                    <li
                      onMouseEnter={() => setActiveCategory("drills")}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "drills" ? "text-brand bg-white/5 border-l-2 border-brand font-semibold" : "text-gray-300 hover:text-brand hover:bg-white/5"
                        }`}
                    >
                      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.11a2 2 0 00-1.806.547M8 4h8l-1 5H9L8 4z" />
                        <path d="M12 9v13" strokeLinecap="round" />
                      </svg>
                      <span>Forages Hydrauliques</span>
                    </li>
                  </ul>
                </div>
                {/* Products on right (8 cols) */}
                <div className="col-span-8 pl-4 flex flex-col">
                  <h4 className="text-[12px] font-bold text-brand uppercase tracking-widest mb-4">Produits Phares</h4>
                  <div className="grid grid-cols-2 gap-4 text-[14px]">
                    {categoryProducts[activeCategory]?.map((product, pIdx) => (
                      <a key={pIdx} href={product.link} className="block group/item p-3 rounded-sm hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-[#333333]">
                        <span className="block font-semibold text-white group-hover/item:text-brand transition-colors mb-1">{product.title}</span>
                        <span className="block text-[12px] text-gray-200 leading-normal">{product.desc}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dropdown for Services & Support */}
          <div
            onMouseEnter={handleServicesEnter}
            onMouseLeave={handleServicesLeave}
            className="relative group cursor-pointer py-5"
          >
            <span className="hover:text-brand flex items-center gap-1 transition-colors">Nos Services ▾</span>
            <div className={`absolute left-0 top-full pt-3 z-50 ${isServicesOpen ? "block" : "hidden"}`}>
              <div className="w-96 bg-[#171717] border border-[#333333] rounded-sm shadow-xl overflow-hidden text-left">
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/machinisme_agricole.png" alt="Agri" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Machinisme et Équipements Agricoles</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/agro_commodites.png" alt="Agro" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Agro-Commodities et Agro-Industrie</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/energie_verte.png" alt="Energie" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Énergie Verte et Énergie Fossile</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/technologies_it.png" alt="IT" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">IT et Télécommunications</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/export_import.png" alt="Trade" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Exportation et Importation</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/lubrifiants.png" alt="Lubes" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Lubrifiants et Pièces de Rechange</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/forages_industriels.png" alt="Drill" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Forages Industriels, Résidentiels et Miniers</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors border-b border-[#222222]/50">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/machines_vehicules.png" alt="Machines" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Machines, Véhicules à Moteur et Équipements</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#171717] transition-colors">
                  <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
                    <Image src="/sectors/formation_mentorat.png" alt="Mentor" fill className="object-cover" />
                  </div>
                  <span className="text-[13px] font-medium leading-tight">Formation et Mentorat</span>
                </a>
              </div>
            </div>
          </div>

          <a href="#projets" className="hover:text-brand transition-colors">Projets</a>
          <a href="#a-propos" className="hover:text-brand transition-colors">À Propos</a>
        </nav>

        {/* Search bar in the middle with reduced width */}
        <div className="flex-1 max-w-[400px] flex items-center rounded-sm overflow-hidden min-w-[200px]">
          <input
            type="text"
            placeholder={placeholder}
            className="w-full bg-white text-[#171717] px-4 py-2 text-[14px] outline-none h-10 placeholder:text-gray-400 placeholder:opacity-100"
          />
          <button className="bg-brand text-[#fff] px-5 h-10 hover:bg-opacity-90 transition-colors flex items-center justify-center font-bold cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Right link */}
        <div className="flex items-center gap-6 text-[14px] text-white font-medium shrink-0">
          <Button variant="white" size="sm" className="px-5 py-2.5">
            Contactez-nous
          </Button>
        </div>
      </div>
    </header>
  );
}
