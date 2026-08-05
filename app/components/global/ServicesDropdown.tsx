import React from "react";
import Image from "next/image";

interface ServicesDropdownProps {
  isOpen: boolean;
  isAtTop: boolean;
}

export default function ServicesDropdown({
  isOpen,
  isAtTop
}: ServicesDropdownProps) {
  return (
    <div className={`absolute left-0 top-full pt-3 z-50 ${isOpen ? "block" : "hidden"}`}>
      <div className={`w-96 border rounded-sm shadow-xl overflow-hidden text-left transition-colors duration-300 ${isAtTop ? "bg-[#0c2847] border-[#333333]" : "bg-white border-gray-200"}`}>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/machinisme_agricole.png" alt="Agri" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Machinisme et Équipements Agricoles</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/agro_commodites.png" alt="Agro" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Agro-Commodities et Agro-Industrie</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/energie_verte.png" alt="Energie" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Énergie Verte et Énergie Fossile</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/technologies_it.png" alt="IT" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">IT et Télécommunications</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/export_import.png" alt="Trade" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Exportation et Importation</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/lubrifiants.png" alt="Lubes" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Lubrifiants et Pièces de Rechange</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/forages_industriels.png" alt="Drill" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Forages Industriels, Résidentiels et Miniers</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors border-b ${isAtTop ? "border-[#222222]/50 text-white" : "border-gray-100 text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/machines_vehicules.png" alt="Machines" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Machines, Véhicules à Moteur et Équipements</span>
        </a>
        <a href="#" className={`flex items-center gap-3 px-4 py-2 hover:bg-brand hover:text-[#0c2847] transition-colors ${isAtTop ? "text-white" : "text-gray-700"}`}>
          <div className="relative w-8 h-8 rounded-sm overflow-hidden shrink-0 bg-gray-850">
            <Image src="/sectors/formation_mentorat.png" alt="Mentor" fill sizes="32px" className="object-cover" />
          </div>
          <span className="text-[13px] font-medium leading-tight">Formation et Mentorat</span>
        </a>
      </div>
    </div>
  );
}
