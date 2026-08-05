import React from "react";

interface ProductItem {
  title: string;
  desc: string;
  link: string;
}

interface ProductsDropdownProps {
  isOpen: boolean;
  isAtTop: boolean;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  categoryProducts: Record<string, ProductItem[]>;
}

export default function ProductsDropdown({
  isOpen,
  isAtTop,
  activeCategory,
  setActiveCategory,
  categoryProducts
}: ProductsDropdownProps) {
  return (
    <div className={`absolute left-6 right-6 md:left-16 md:right-16 lg:left-24 lg:right-24 top-full pt-3 z-50 ${isOpen ? "block" : "hidden"}`}>
      <div className={`border rounded-sm shadow-xl grid grid-cols-12 overflow-hidden text-left p-8 gap-8 min-h-[380px] transition-colors duration-300 ${isAtTop ? "bg-[#0c2847] border-[#333333]" : "bg-white border-gray-200"}`}>
        {/* Categories on left (4 cols) */}
        <div className={`col-span-4 border-r pr-6 flex flex-col gap-2 transition-colors duration-300 ${isAtTop ? "border-[#333333]/50" : "border-gray-200"}`}>
          <h4 className="text-[12px] font-bold text-brand uppercase tracking-widest mb-2 pl-3">Catégories</h4>
          <ul className="flex flex-col gap-1 text-[13px]">
            <li
              onMouseEnter={() => setActiveCategory("agri")}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "agri" ? `text-brand font-semibold border-l-2 border-brand ${isAtTop ? "bg-white/5" : "bg-brand/5"}` : `${isAtTop ? "text-gray-300 hover:bg-white/5" : "text-gray-600 hover:bg-gray-100"} hover:text-brand`
                }`}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707" />
              </svg>
              <span>Machinisme Agricole</span>
            </li>
            <li
              onMouseEnter={() => setActiveCategory("solar")}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "solar" ? `text-brand font-semibold border-l-2 border-brand ${isAtTop ? "bg-white/5" : "bg-brand/5"}` : `${isAtTop ? "text-gray-300 hover:bg-white/5" : "text-gray-600 hover:bg-gray-100"} hover:text-brand`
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
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "it" ? `text-brand font-semibold border-l-2 border-brand ${isAtTop ? "bg-white/5" : "bg-brand/5"}` : `${isAtTop ? "text-gray-300 hover:bg-white/5" : "text-gray-600 hover:bg-gray-100"} hover:text-brand`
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
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "lubricants" ? `text-brand font-semibold border-l-2 border-brand ${isAtTop ? "bg-white/5" : "bg-brand/5"}` : `${isAtTop ? "text-gray-300 hover:bg-white/5" : "text-gray-600 hover:bg-gray-100"} hover:text-brand`
                }`}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a7 7 0 007-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 007 7z" />
              </svg>
              <span>Lubrifiants Industriels</span>
            </li>
            <li
              onMouseEnter={() => setActiveCategory("drills")}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${activeCategory === "drills" ? `text-brand font-semibold border-l-2 border-brand ${isAtTop ? "bg-white/5" : "bg-brand/5"}` : `${isAtTop ? "text-gray-300 hover:bg-white/5" : "text-gray-600 hover:bg-gray-100"} hover:text-brand`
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
              <a key={pIdx} href={product.link} className={`block group/item p-3 rounded-sm transition-all duration-200 border border-transparent ${isAtTop ? "hover:bg-white/5 hover:border-[#333333]" : "hover:bg-gray-50 hover:border-gray-200"}`}>
                <span className={`block font-semibold group-hover/item:text-brand transition-colors mb-1 ${isAtTop ? "text-white" : "text-gray-800"}`}>{product.title}</span>
                <span className={`block text-[12px] leading-normal ${isAtTop ? "text-gray-300" : "text-gray-500"}`}>{product.desc}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
