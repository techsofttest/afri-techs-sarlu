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
  // Color configuration to avoid green and keep high contrast
  const headingColor = isAtTop ? "text-white" : "text-[#0c2847]";
  const dividerColor = isAtTop ? "border-[#333333]/50" : "border-gray-200";

  const getCategoryClass = (category: string) => {
    const isActive = activeCategory === category;
    if (isActive) {
      return isAtTop
        ? "text-white font-bold border-l-2 border-white bg-white/10"
        : "text-[#0c2847] font-bold border-l-2 border-[#0c2847] bg-[#0c2847]/10";
    }
    return isAtTop
      ? "text-white/80 hover:text-white hover:bg-white/5 font-semibold"
      : "text-[#0c2847]/80 hover:text-[#0c2847] hover:bg-gray-100 font-semibold";
  };

  return (
    <div className={`absolute left-6 right-6 md:left-16 md:right-16 lg:left-24 lg:right-24 top-full pt-3 z-50 ${isOpen ? "block" : "hidden"}`}>
      <div className={`border rounded-sm shadow-xl grid grid-cols-12 overflow-hidden text-left p-8 gap-8 min-h-[380px] transition-colors duration-300 ${isAtTop ? "bg-[#0c2847] border-[#333333]" : "bg-white border-gray-200"}`}>
        {/* Categories on left (4 cols) - Icons removed */}
        <div className={`col-span-4 border-r pr-6 flex flex-col gap-2 transition-colors duration-300 ${dividerColor}`}>
          <h4 className={`text-[12px] font-bold ${headingColor} uppercase tracking-widest mb-2 pl-3`}>
            Catégories
          </h4>
          <ul className="flex flex-col gap-1 text-[13px]">
            <li
              onMouseEnter={() => setActiveCategory("agri")}
              className={`px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${getCategoryClass("agri")}`}
            >
              <span>Machinisme Agricole</span>
            </li>
            <li
              onMouseEnter={() => setActiveCategory("solar")}
              className={`px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${getCategoryClass("solar")}`}
            >
              <span>Énergie Solaire</span>
            </li>
            <li
              onMouseEnter={() => setActiveCategory("it")}
              className={`px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${getCategoryClass("it")}`}
            >
              <span>IT & Cloud Solutions</span>
            </li>
            <li
              onMouseEnter={() => setActiveCategory("lubricants")}
              className={`px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${getCategoryClass("lubricants")}`}
            >
              <span>Lubrifiants Industriels</span>
            </li>
            <li
              onMouseEnter={() => setActiveCategory("drills")}
              className={`px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer ${getCategoryClass("drills")}`}
            >
              <span>Forages Hydrauliques</span>
            </li>
          </ul>
        </div>

        {/* Products on right (8 cols) */}
        <div className="col-span-8 pl-4 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h4 className={`text-[12px] font-bold ${headingColor} uppercase tracking-widest`}>
              Produits Phares
            </h4>
            <a href="/products" className={`text-[12px] font-bold ${headingColor} hover:underline flex items-center gap-1`}>
              Voir tous les produits &rarr;
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 text-[14px]">
            {categoryProducts[activeCategory]?.map((product, pIdx) => (
              <a
                key={pIdx}
                href={product.link}
                className={`block group/item p-3 rounded-sm transition-all duration-200 border border-transparent ${
                  isAtTop ? "hover:bg-white/5 hover:border-[#333333]" : "hover:bg-gray-50 hover:border-gray-200"
                }`}
              >
                <span
                  className={`block font-bold transition-colors mb-1 ${
                    isAtTop
                      ? "text-white group-hover/item:text-white"
                      : "text-[#0c2847] group-hover/item:text-[#0c2847]"
                  }`}
                >
                  {product.title}
                </span>
                <span className={`block text-[12px] leading-normal font-semibold ${isAtTop ? "text-white/90" : "text-[#0c2847]/90"}`}>
                  {product.desc}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
