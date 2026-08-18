import React from "react";

interface AttributeItem {
  label: string;
  value: string;
}

interface ProductDetailsInfoProps {
  tag: string;
  title: string;
  categoryName: string;
  tier1Price: number;
  tier2Price: number;
  tier3Price: number;
  quantity: number;
  setQuantity: (val: number) => void;
  keyAttributes?: AttributeItem[];
}

export default function ProductDetailsInfo({
  tag,
  title,
  categoryName,
  tier1Price,
  tier2Price,
  tier3Price,
  quantity,
  setQuantity,
  keyAttributes
}: ProductDetailsInfoProps) {
  const defaultAttributes = [
    { label: "État", value: "Neuf d'usine" },
    { label: "Garantie", value: "24 Mois" },
    { label: "Normes", value: "CE / ISO 9001" }
  ];

  const attributes = keyAttributes || defaultAttributes;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <span className="bg-[#0c2847]/10 text-[#0c2847] text-[11px] font-bold uppercase px-3 py-1 rounded-full tracking-wider">
          {tag}
        </span>
        <h1 className="text-[30px] md:text-[32px] lg:text-[36px] font-bold text-[#0c2847] mt-4 leading-tight">
          {title}
        </h1>
        <p className="text-[13px] text-[#0c2847] font-semibold mt-2">
          Secteur d'activité : {categoryName}
        </p>
      </div>

      {/* Pricing Tiers */}
      <div>
        <h4 className="text-[12px] font-bold text-[#0c2847] uppercase tracking-wider mb-3 font-sans">
          Grille Tarifaire (Hors Taxes)
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6 text-left">
          <div className="py-1">
            <span className="block text-[18px] sm:text-[22px] font-bold text-[#0c2847]">
              <span translate="no" className="notranslate">{tier1Price.toLocaleString("fr-FR")}</span> €
            </span>
            <span className="text-[11px] sm:text-[12px] text-[#0c2847] font-semibold">1-4 unités</span>
          </div>
          <div className="py-1">
            <span className="block text-[18px] sm:text-[22px] font-bold text-[#0c2847]">
              <span translate="no" className="notranslate">{tier2Price.toLocaleString("fr-FR")}</span> €
            </span>
            <span className="text-[11px] sm:text-[12px] text-[#0c2847] font-semibold">5-9 unités</span>
          </div>
          <div className="py-1">
            <span className="block text-[18px] sm:text-[22px] font-bold text-[#0c2847]">
              <span translate="no" className="notranslate">{tier3Price.toLocaleString("fr-FR")}</span> €
            </span>
            <span className="text-[11px] sm:text-[12px] text-[#0c2847] font-semibold">≥ 10 unités</span>
          </div>
        </div>
      </div>

      {/* Quantity Counter */}
      <div className="flex items-center gap-5 py-1">
        <span className="text-[14px] font-bold text-[#0c2847]">Quantité :</span>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-[#0c2847] text-[#0c2847] hover:bg-[#0c2847] hover:border-[#0c2847] hover:text-white transition-all text-[16px] cursor-pointer"
          >
            -
          </button>
          <span translate="no" className="text-[15px] font-bold text-[#0c2847] min-w-[28px] text-center notranslate">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-[#0c2847] text-[#0c2847] hover:bg-[#0c2847] hover:border-[#0c2847] hover:text-white transition-all text-[16px] cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Dynamic Key Quick Attributes */}
      <div>
        <h4 className="text-[12px] font-bold text-[#0c2847] uppercase tracking-wider mb-2 font-sans">
          Caractéristiques Clés
        </h4>
        <div className="border border-[#0c2847]/40 rounded-lg p-3.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {attributes.map((attr, idx) => (
            <div
              key={idx}
              className={`pr-2 ${idx < attributes.length - 1 && (idx + 1) % 3 !== 0
                ? "border-r border-[#0c2847]/20"
                : ""
                }`}
            >
              <span className="block text-[14px] text-[#0c2847] font-normal mb-0.5">{attr.label}</span>
              <span className="block text-[16px] font-bold text-[#0c2847] leading-tight">{attr.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
