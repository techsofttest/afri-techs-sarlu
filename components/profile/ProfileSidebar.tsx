import React from "react";

interface ProfileSidebarProps {
  activeTab: "profil" | "adresse" | "devis";
  setActiveTab: (tab: "profil" | "adresse" | "devis") => void;
  setFeedback: (val: null) => void;
}

export default function ProfileSidebar({ activeTab, setActiveTab, setFeedback }: ProfileSidebarProps) {
  return (
    <div className="w-full lg:w-1/4 flex flex-row lg:flex-col gap-1.5 sm:gap-2 border-b lg:border-b-0 lg:border-r border-gray-200 pb-3 lg:pb-0 lg:pr-6 shrink-0 lg:sticky lg:top-[130px] overflow-x-auto lg:overflow-x-visible no-scrollbar">
      <button
        onClick={() => { setActiveTab("profil"); setFeedback(null); }}
        className={`relative flex-none lg:flex-none text-left px-4 lg:pl-6 lg:pr-4 py-3 rounded-lg lg:rounded-r-xl lg:rounded-l-none text-sm lg:text-base font-semibold transition-all cursor-pointer whitespace-nowrap ${activeTab === "profil"
            ? "bg-[#f4f6f8] text-[#0c2847]"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
      >
        {activeTab === "profil" && (
          <span className="absolute left-0 right-0 bottom-0 h-[3px] lg:h-auto lg:top-2.5 lg:bottom-2.5 lg:w-[4px] lg:right-auto bg-[#0c2847] lg:rounded-r-full rounded-t-full" />
        )}
        <span>Mon Profil</span>
      </button>
      <button
        onClick={() => { setActiveTab("adresse"); setFeedback(null); }}
        className={`relative flex-none lg:flex-none text-left px-4 lg:pl-6 lg:pr-4 py-3 rounded-lg lg:rounded-r-xl lg:rounded-l-none text-sm lg:text-base font-semibold transition-all cursor-pointer whitespace-nowrap ${activeTab === "adresse"
            ? "bg-[#f4f6f8] text-[#0c2847]"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
      >
        {activeTab === "adresse" && (
          <span className="absolute left-0 right-0 bottom-0 h-[3px] lg:h-auto lg:top-2.5 lg:bottom-2.5 lg:w-[4px] lg:right-auto bg-[#0c2847] lg:rounded-r-full rounded-t-full" />
        )}
        <span>Adresse de livraison</span>
      </button>
      <button
        onClick={() => { setActiveTab("devis"); setFeedback(null); }}
        className={`relative flex-none lg:flex-none text-left px-4 lg:pl-6 lg:pr-4 py-3 rounded-lg lg:rounded-r-xl lg:rounded-l-none text-sm lg:text-base font-semibold transition-all cursor-pointer whitespace-nowrap ${activeTab === "devis"
            ? "bg-[#f4f6f8] text-[#0c2847]"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
      >
        {activeTab === "devis" && (
          <span className="absolute left-0 right-0 bottom-0 h-[3px] lg:h-auto lg:top-2.5 lg:bottom-2.5 lg:w-[4px] lg:right-auto bg-[#0c2847] lg:rounded-r-full rounded-t-full" />
        )}
        <span>Demandes de devis</span>
      </button>
      <button
        onClick={() => {
          localStorage.removeItem("afri_techs_user");
          window.dispatchEvent(new Event("user-updated"));
          window.location.href = "/";
        }}
        className="flex-none text-left px-4 lg:pl-6 lg:pr-4 py-3 rounded-lg lg:rounded-r-xl lg:rounded-l-none text-sm lg:text-base font-semibold text-red-600 hover:bg-red-50 transition-all cursor-pointer flex items-center gap-2 lg:mt-4 lg:border-t lg:border-gray-100 lg:pt-4 whitespace-nowrap"
      >
        <svg className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span>Se déconnecter</span>
      </button>
    </div>
  );
}
