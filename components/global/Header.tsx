"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Button from "../ui/Button";
import ProductsDropdown from "./ProductsDropdown";
import ServicesDropdown from "./ServicesDropdown";

interface HeaderProps {
  forceSolidBg?: boolean;
}

export default function Header({ forceSolidBg = false }: HeaderProps = {}) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [placeholder, setPlaceholder] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [user, setUser] = useState<{ firstName: string } | null>(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("afri_techs_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) { }
    }

    const updateCartCount = () => {
      const storedCart = localStorage.getItem("afri_techs_cart");
      if (storedCart) {
        try {
          const parsed = JSON.parse(storedCart) as { quantity: number }[];
          const count = parsed.reduce((sum, item) => sum + (item.quantity || 0), 0);
          setCartCount(count);
        } catch (e) {
          setCartCount(0);
        }
      } else {
        setCartCount(0);
      }
    };

    updateCartCount();

    // Listen to changes across pages
    window.addEventListener("cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);
    return () => {
      window.removeEventListener("cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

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
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const productsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const loginTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

  const handleLoginEnter = () => {
    if (loginTimeoutRef.current) clearTimeout(loginTimeoutRef.current);
    setIsLoginOpen(true);
  };

  const handleLoginLeave = () => {
    loginTimeoutRef.current = setTimeout(() => {
      setIsLoginOpen(false);
    }, 150);
  };

  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsAtTop(currentScrollY < 50);

      if (!isHomePage) {
        // Always show header on non-home pages
        setIsVisible(true);
      } else if (currentScrollY < 50) {
        setIsVisible(true);
      } else {
        setIsVisible(currentScrollY < lastScrollY);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isHomePage]);

  const handleLoginClick = () => {
    router.push("/login");
  };

  const handleRegisterClick = () => {
    router.push("/register");
  };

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

  const showTransparent = isAtTop && !forceSolidBg;

  return (
    <header className={`w-full flex flex-col fixed top-0 z-50 transition-all duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"} ${showTransparent ? "bg-transparent border-0" : "bg-white backdrop-blur-md border-b border-gray-200"
      }`}>
      {/* Main Row */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between px-4 md:px-8 lg:px-12 py-4 gap-6 relative">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={showTransparent ? "/logo/logo-white2.png" : "/logo/logo.png"}
            alt="AFRI TECHS Logo"
            width={160}
            height={60}
            className="object-contain h-[65px] w-auto"
            priority
          />
        </Link>

        {/* Navigation Links */}
        <nav className={`hidden lg:flex gap-8 font-medium items-center text-[14px] shrink-0 transition-colors duration-300 ${showTransparent ? "text-white" : "text-[#0c2847]"}`}>
          {/* Produits Mega Menu Dropdown */}
          <div
            onMouseEnter={handleProductsEnter}
            onMouseLeave={handleProductsLeave}
            className="group cursor-pointer py-5"
          >
            <a href="/products" className="hover:text-brand flex items-center gap-1 transition-colors">Produits ▾</a>
            <ProductsDropdown
              isOpen={isProductsOpen}
              isAtTop={showTransparent}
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
            <Link href="/services" className="hover:text-brand flex items-center gap-1 transition-colors">Nos Services ▾</Link>
            <ServicesDropdown
              isOpen={isServicesOpen}
              isAtTop={showTransparent}
            />
          </div>

          <Link href="/projets" className="hover:text-brand transition-colors">Projets</Link>
          <a href="/about" className="hover:text-brand transition-colors">À Propos</a>
          <a href="/contact" className="hover:text-brand transition-colors">Contactez-nous</a>
        </nav>

        {/* Search bar in the middle with reduced width */}
        <div className={`flex-1 max-w-[360px] bg-white flex items-center rounded-md overflow-hidden min-w-[200px] border h-10 transition-all duration-300 ${showTransparent ? "border-transparent" : "border-brand"}`}>
          <input
            type="text"
            placeholder={placeholder}
            className="w-full bg-white text-[#0c2847] px-3.5 py-1.5 text-[13px] outline-none h-full placeholder:text-gray-400 placeholder:opacity-100"
          />
          <button className="bg-brand text-[#fff] m-1 rounded-sm h-8 hover:bg-opacity-90 transition-colors flex items-center justify-center gap-1.5 px-4 text-[16px] font-semibold cursor-pointer shrink-0 tracking-wider">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Search</span>
          </button>
        </div>

        {/* Right User & Cart Icons */}
        <div className={`flex items-center gap-5 shrink-0 transition-colors duration-300 ${showTransparent ? "text-white" : "text-[#0c2847]"}`}>
          <a href="/cart" aria-label="Panier" className="hover:text-brand transition-all duration-300 relative">
            <svg className="w-7 h-7 cursor-pointer" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span translate="no" className="absolute -top-2 -right-1 bg-red-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center notranslate">
              {cartCount}
            </span>
          </a>
          {/* Hover Login Dropdown */}
          <div className="relative group/login py-2" onMouseEnter={handleLoginEnter} onMouseLeave={handleLoginLeave}>
            <button onClick={user ? undefined : handleLoginClick} aria-label="Espace Client" className="flex items-center gap-1.5 hover:text-brand transition-colors duration-300">
              <svg className="w-7 h-7 cursor-pointer" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" shapeRendering="geometricPrecision">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span translate="no" className="text-[14px] font-medium hidden sm:inline-block notranslate">
                {user ? `Bonjour, ${user.firstName} ▾` : "Connexion ▾"}
              </span>
            </button>

            {/* Dropdown Popover */}
            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover/login:opacity-100 group-hover/login:visible transition-all duration-200 z-50 w-52">
              {/* Tooltip Arrow */}
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-[#0c2847] mx-auto absolute top-0.5 right-6" />

              {/* Popover Card */}
              <div className="bg-white border border-gray-100 rounded-md shadow-xl p-4 mt-1.5 flex flex-col gap-3">
                {user ? (
                  <>
                    <div className="text-[13px] font-semibold text-[#0c2847] border-b border-gray-100 pb-2">
                      Mon Compte
                    </div>
                    <Link
                      href="/profile?tab=profil"
                      className="w-full text-left text-gray-900 hover:text-brand text-[13px] font-semibold py-1 transition-colors block border-b border-gray-100 pb-1.5"
                    >
                      Mon Profil
                    </Link>
                    <Link
                      href="/profile?tab=adresse"
                      className="w-full text-left text-gray-900 hover:text-brand text-[13px] font-semibold py-1 transition-colors block border-b border-gray-100 pb-1.5"
                    >
                      Adresse de livraison
                    </Link>
                    <Link
                      href="/profile?tab=devis"
                      className="w-full text-left text-gray-900 hover:text-brand text-[13px] font-semibold py-1 transition-colors block border-b border-gray-100 pb-2"
                    >
                      Demandes de devis
                    </Link>
                    <button
                      onClick={() => {
                        localStorage.removeItem("afri_techs_user");
                        setUser(null);
                        router.push("/");
                        window.dispatchEvent(new Event("user-updated"));
                      }}
                      className="w-full bg-red-600 hover:bg-red-700 text-white text-[13px] font-bold py-2.5 rounded text-center transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Se déconnecter</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleLoginClick}
                      className="w-full bg-[#0c2847] hover:bg-[#0c2847]/90 text-white text-[13px] font-bold py-2.5 rounded text-center transition-colors block"
                    >
                      Se connecter
                    </button>
                    <div className="text-center pt-1 border-t border-gray-100">
                      <span className="text-[11px] text-gray-500">Nouveau client ? </span>
                      <button onClick={handleRegisterClick} className="text-[11px] text-[#0c2847] hover:underline font-bold">Créer un compte</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

    </header>
  );
}
