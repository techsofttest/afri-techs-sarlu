"use client";

import { useState, useEffect, Suspense } from "react";
import Header from "@/components/global/Header";
import { useSearchParams } from "next/navigation";
import ProfileSidebar from "@/components/profile/ProfileSidebar";
import PersonalDetailsForm from "@/components/profile/PersonalDetailsForm";
import DeliveryAddressForm from "@/components/profile/DeliveryAddressForm";
import QuoteHistory, { QuoteRequest } from "@/components/profile/QuoteHistory";

function ProfileContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<"profil" | "adresse" | "devis">("profil");

  useEffect(() => {
    if (tabParam === "profil" || tabParam === "adresse" || tabParam === "devis") {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const [user, setUser] = useState<{ firstName: string; lastName: string; email: string; phone?: string } | null>(null);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    zipCode: "",
    country: "Guinée"
  });
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    let currentUserEmail = "";
    // Load User
    const storedUser = localStorage.getItem("afri_techs_user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        currentUserEmail = parsedUser.email || "";
      } catch (e) { }
    }

    // Load Address
    const storedAddress = localStorage.getItem("afri_techs_address");
    if (storedAddress) {
      try {
        setAddress(JSON.parse(storedAddress));
      } catch (e) { }
    }

    // Load Quotes
    const storedQuotes = localStorage.getItem("afri_techs_quotes");
    if (storedQuotes) {
      try {
        const allQuotes = JSON.parse(storedQuotes) as QuoteRequest[];
        // Dynamic filter: only show quotes matching current user email or legacy quotes without email
        if (currentUserEmail) {
          setQuotes(allQuotes.filter(q => !q.userEmail || q.userEmail === currentUserEmail));
        } else {
          setQuotes(allQuotes);
        }
      } catch (e) { }
    } else {
      // Mock history if none exists
      const mockQuotes: QuoteRequest[] = [
        {
          id: "Q-482910",
          date: "10/08/2026",
          items: [
            { name: "Euro 50 Plus Powerhouse", quantity: 1, price: 9800, image: "/products/machines/EURO-50-Plus-Powerhouse-1.jpg" }
          ],
          total: 10050,
          deliveryMethod: "standard",
          address: "Commune de Kaloum, Conakry, Guinée",
          userEmail: currentUserEmail
        }
      ];
      setQuotes(mockQuotes);
      localStorage.setItem("afri_techs_quotes", JSON.stringify(mockQuotes));
    }

    setIsLoaded(true);
  }, []);

  const handleUserSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    localStorage.setItem("afri_techs_user", JSON.stringify(user));
    window.dispatchEvent(new Event("user-updated"));
    setFeedback({ type: "success", message: "Profil mis à jour avec succès !" });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("afri_techs_address", JSON.stringify(address));
    setFeedback({ type: "success", message: "Adresse de livraison enregistrée avec succès !" });
    setTimeout(() => setFeedback(null), 3000);
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header forceSolidBg />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pt-[110px] pb-16">
        {/* Banner Welcome Message */}
        <div className="border-b border-gray-200 pb-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#0c2847] leading-tight">
              Bonjour, <span translate="no" className="notranslate">{user ? user.firstName : "Client Afri Techs"}</span>
            </h1>
          </div>
        </div>

        {/* Feedback Message */}
        {feedback && (
          <div className={`mb-6 p-4 rounded-lg border text-base font-semibold ${feedback.type === "success" ? "bg-green-50 border-green-200 text-green-700" : "bg-red-50 border-red-200 text-red-700"}`}>
            {feedback.message}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Tabs Component */}
          <ProfileSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            setFeedback={setFeedback}
          />

          {/* Main Dashboard Section */}
          <div className="w-full lg:flex-1">
            {/* TAB 1: Mon Profil */}
            {activeTab === "profil" && (
              <PersonalDetailsForm
                user={user}
                setUser={setUser}
                handleUserSave={handleUserSave}
              />
            )}

            {/* TAB 2: Adresse de livraison */}
            {activeTab === "adresse" && (
              <DeliveryAddressForm
                address={address}
                setAddress={setAddress}
                handleAddressSave={handleAddressSave}
              />
            )}

            {/* TAB 3: Mes Demandes de Devis */}
            {activeTab === "devis" && (
              <QuoteHistory quotes={quotes} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center font-sans text-[#0c2847]">Chargement...</div>}>
      <ProfileContent />
    </Suspense>
  );
}
