"use client";

import { useState, useEffect } from "react";
import Header from "@/components/global/Header";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";

interface QuoteItem {
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

interface QuoteRequest {
  id: string;
  date: string;
  items: QuoteItem[];
  total: number;
  deliveryMethod: string;
  address: string;
  userEmail?: string;
}

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"profil" | "adresse" | "devis">("profil");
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
            {/* <p className="text-gray-950 text-base mt-1">
              Bienvenue sur votre espace client. Suivez vos demandes de devis et gérez vos coordonnées.
            </p> */}
          </div>
          {/* <div className="text-sm font-bold uppercase tracking-wider bg-gray-100 border border-gray-200 px-3.5 py-1.5 rounded text-[#0c2847]">
            Espace Client
          </div> */}
        </div>

        {/* Feedback Message */}
        {feedback && (
          <div className={`mb-6 p-4 rounded-lg border text-base font-semibold ${feedback.type === "success" ? "bg-green-50 border-green-200 text-green-700" : "bg-red-50 border-red-200 text-red-700"}`}>
            {feedback.message}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Tabs */}
          <div className="w-full lg:w-1/4 flex flex-row lg:flex-col gap-2 border-b lg:border-b-0 lg:border-r border-gray-200 pb-4 lg:pb-0 lg:pr-6 shrink-0 lg:sticky lg:top-[130px]">
            <button
              onClick={() => { setActiveTab("profil"); setFeedback(null); }}
              className={`relative flex-1 lg:flex-none text-left pl-6 pr-4 py-3.5 rounded-r-xl text-base font-semibold transition-all cursor-pointer ${
                activeTab === "profil"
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
              className={`relative flex-1 lg:flex-none text-left pl-6 pr-4 py-3.5 rounded-r-xl text-base font-semibold transition-all cursor-pointer ${
                activeTab === "adresse"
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
              className={`relative flex-1 lg:flex-none text-left pl-6 pr-4 py-3.5 rounded-r-xl text-base font-semibold transition-all cursor-pointer ${
                activeTab === "devis"
                  ? "bg-[#f4f6f8] text-[#0c2847]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {activeTab === "devis" && (
                <span className="absolute left-0 top-2.5 bottom-2.5 w-[4px] bg-[#0c2847] rounded-r-full" />
              )}
              <span>Demandes de devis</span>
            </button>
          </div>

          {/* Main Dashboard Section */}
          <div className="w-full lg:flex-1">
            {/* TAB 1: Mon Profil */}
            {activeTab === "profil" && (
              <div className="flex flex-col">
                <h2 className="text-xl font-semibold text-[#0c2847] mb-5 border-b border-gray-200 pb-2">
                  Modifier les informations personnelles
                </h2>
                {user ? (
                  <form onSubmit={handleUserSave} className="flex flex-col gap-4 max-w-xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="p-firstName" className="text-sm font-semibold text-gray-900">
                          Prénom *
                        </label>
                        <input
                          required
                          type="text"
                          id="p-firstName"
                          value={user.firstName}
                          onChange={(e) => setUser({ ...user, firstName: e.target.value })}
                          className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="p-lastName" className="text-sm font-semibold text-gray-900">
                          Nom *
                        </label>
                        <input
                          required
                          type="text"
                          id="p-lastName"
                          value={user.lastName}
                          onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                          className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="p-email" className="text-sm font-semibold text-gray-900">
                        Adresse e-mail *
                      </label>
                      <input
                        required
                        type="email"
                        id="p-email"
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="p-phone" className="text-sm font-semibold text-gray-900">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="p-phone"
                        value={user.phone || ""}
                        onChange={(e) => setUser({ ...user, phone: e.target.value })}
                        placeholder="+224 ..."
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      />
                    </div>
                    <div className="mt-2">
                      <Button variant="primary" type="submit" className="px-6 py-3.5 text-base font-semibold cursor-pointer">
                        Sauvegarder les modifications
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-900 text-base mb-4">Vous devez être connecté pour gérer votre compte.</p>
                    <Link href="/login">
                      <Button variant="primary" className="px-7 py-3 text-base font-semibold cursor-pointer">
                        Se connecter
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Adresse de livraison */}
            {activeTab === "adresse" && (
              <div className="flex flex-col">
                <h2 className="text-xl font-semibold text-[#0c2847] mb-5 border-b border-gray-200 pb-2">
                  Gérer l&apos;adresse de livraison principale
                </h2>
                <form onSubmit={handleAddressSave} className="flex flex-col gap-4 max-w-xl">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="p-street" className="text-sm font-semibold text-gray-900">
                      Adresse complète *
                    </label>
                    <input
                      required
                      type="text"
                      id="p-street"
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      placeholder="Rue, Quartier, Secteur..."
                      className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="p-city" className="text-sm font-semibold text-gray-900">
                        Ville *
                      </label>
                      <input
                        required
                        type="text"
                        id="p-city"
                        value={address.city}
                        onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="p-zip" className="text-sm font-semibold text-gray-900">
                        Code Postal
                      </label>
                      <input
                        type="text"
                        id="p-zip"
                        value={address.zipCode}
                        onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="p-country" className="text-sm font-semibold text-gray-900">
                        Pays *
                      </label>
                      <select
                        id="p-country"
                        value={address.country}
                        onChange={(e) => setAddress({ ...address, country: e.target.value })}
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-base text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      >
                        <option value="Guinée">Guinée</option>
                        <option value="Sénégal">Sénégal</option>
                        <option value="Mali">Mali</option>
                        <option value="Côte d'Ivoire">Côte d&apos;Ivoire</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-2">
                    <Button variant="primary" type="submit" className="px-6 py-3.5 text-base font-semibold cursor-pointer">
                      Sauvegarder l&apos;adresse
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 3: Mes Demandes de Devis */}
            {activeTab === "devis" && (
              <div className="flex flex-col gap-4">
                <h2 className="text-xl font-semibold text-[#0c2847] border-b border-gray-200 pb-2 mb-4">
                  Historique des demandes de devis
                </h2>

                {quotes.length === 0 ? (
                  <p className="text-gray-900 text-base text-center py-6">Aucune demande de devis soumise pour le moment.</p>
                ) : (
                  <div className="flex flex-col gap-4">
                    {quotes.map((q) => (
                      <div key={q.id} className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col gap-3.5">
                        <div className="flex justify-between items-center pb-2.5 border-b border-gray-100 flex-wrap gap-2">
                          <div>
                            <span translate="no" className="notranslate text-sm font-semibold text-[#0c2847] bg-gray-100 px-2 py-0.5 rounded">
                              {q.id}
                            </span>
                            <span translate="no" className="notranslate text-xs text-gray-900 ml-2.5">{q.date}</span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3">
                          <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">Articles inclus :</span>
                          <div className="flex flex-wrap gap-4 pt-1">
                            {q.items.map((i, idx) => (
                              <div key={idx} className="relative w-12 h-12 bg-white border border-gray-200 rounded-l shrink-0 flex items-center justify-center" title={i.name}>
                                {i.image ? (
                                  <div className="relative w-full h-full overflow-hidden rounded-lg">
                                    <Image src={i.image} alt={i.name} fill className="object-contain" />
                                  </div>
                                ) : (
                                  <div className="text-[9px] text-gray-400 text-center select-none font-medium">No Image</div>
                                )}
                                <span className="absolute -top-1.5 -right-1.5 bg-[#d91212] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold border border-white shadow-sm">
                                  {i.quantity}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-2.5 border-t border-gray-100 flex-wrap gap-2 text-sm">
                          <span className="text-gray-900 text-sm">
                            Livré à : <strong translate="no" className="notranslate font-semibold">{q.address}</strong>
                          </span>
                          <span className="text-base font-semibold text-[#0c2847]">
                            Total : <strong translate="no" className="notranslate text-xl font-bold">{q.total.toLocaleString("fr-FR")} €</strong>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
