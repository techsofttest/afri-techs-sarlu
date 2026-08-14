import React from "react";

interface ProfileSidebarProps {
  activeTab: "profil" | "adresse" | "devis";
  setActiveTab: (tab: "profil" | "adresse" | "devis") => void;
  setFeedback: (val: null) => void;
}

export default function ProfileSidebar({ activeTab, setActiveTab, setFeedback }: ProfileSidebarProps) {
  return (
    <div className="w-full lg:w-1/4 flex flex-row lg:flex-col gap-2 border-b lg:border-b-0 lg:border-r border-gray-200 pb-4 lg:pb-0 lg:pr-6 shrink-0 lg:sticky lg:top-[130px]">
      <button
        onClick={() => { setActiveTab("profil"); setFeedback(null); }}
        className={`relative flex-1 lg:flex-none text-left pl-6 pr-4 py-3.5 rounded-r-xl text-base font-semibold transition-all cursor-pointer ${activeTab === "profil"
            ? "bg-[#f4f6f8] text-[#0c2847]"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
      >
        {activeTab === "profil" && (
          <span className="absolute left-0 top-2.5 bottom-2.5 w-[4px] bg-[#0c2847] rounded-r-full" />
        )}
        <span>Mon Profil</span>
      </button>
      <button
        onClick={() => { setActiveTab("adresse"); setFeedback(null); }}
        className={`relative flex-1 lg:flex-none text-left pl-6 pr-4 py-3.5 rounded-r-xl text-base font-semibold transition-all cursor-pointer ${activeTab === "adresse"
            ? "bg-[#f4f6f8] text-[#0c2847]"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
      >
        {activeTab === "adresse" && (
          <span className="absolute left-0 top-2.5 bottom-2.5 w-[4px] bg-[#0c2847] rounded-r-full" />
        )}
        <span>Adresse de livraison</span>
      </button>
      <button
        onClick={() => { setActiveTab("devis"); setFeedback(null); }}
        className={`relative flex-1 lg:flex-none text-left pl-6 pr-4 py-3.5 rounded-r-xl text-base font-semibold transition-all cursor-pointer ${activeTab === "devis"
            ? "bg-[#f4f6f8] text-[#0c2847]"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
      >
        {activeTab === "devis" && (
          <span className="absolute left-0 top-2.5 bottom-2.5 w-[4px] bg-[#0c2847] rounded-r-full" />
        )}
        <span>Demandes de devis</span>
      </button>
      <button
        onClick={() => {
          localStorage.removeItem("afri_techs_user");
          window.dispatchEvent(new Event("user-updated"));
          window.location.href = "/";
        }}
        className="w-full text-left pl-6 pr-4 py-3.5 rounded-r-xl text-base font-semibold text-red-600 hover:bg-red-50 transition-all cursor-pointer flex items-center gap-2.5 mt-4 border-t border-gray-100 pt-4"
      >
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span>Se déconnecter</span>
      </button>
    </div>
  );
}
