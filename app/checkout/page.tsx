"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/global/Header";
import Button from "@/components/ui/Button";

interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image: string;
}

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Form Fields
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    country: "Guinée",
    deliveryMethod: "standard",
    notes: ""
  });

  useEffect(() => {
    // Pre-populate user details if logged in
    const storedUser = localStorage.getItem("afri_techs_user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setFormData((prev) => ({
          ...prev,
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          email: user.email || ""
        }));
      } catch (e) { }
    }

    const storedCart = localStorage.getItem("afri_techs_cart");
    if (storedCart) {
      try {
        setItems(JSON.parse(storedCart));
      } catch (e) { }
    }
    setIsLoaded(true);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = formData.deliveryMethod === "express" ? 500 : (subtotal > 15000 ? 0 : 250);
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Register quote to history
    const storedQuotes = localStorage.getItem("afri_techs_quotes");
    let currentQuotes = [];
    if (storedQuotes) {
      try {
        currentQuotes = JSON.parse(storedQuotes);
      } catch (err) {}
    }

    const randomId = "Q-" + Math.floor(100000 + Math.random() * 900000);
    const newQuote = {
      id: randomId,
      date: new Date().toLocaleDateString("fr-FR"),
      userEmail: formData.email,
      items: items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.image
      })),
      total: total,
      deliveryMethod: formData.deliveryMethod,
      address: `${formData.address}, ${formData.city}, ${formData.country}`
    };

    currentQuotes.unshift(newQuote);
    localStorage.setItem("afri_techs_quotes", JSON.stringify(currentQuotes));

    // Show success modal
    setIsSuccessModalOpen(true);

    // Clear cart storage
    localStorage.removeItem("afri_techs_cart");
    window.dispatchEvent(new Event("cart-updated"));
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header forceSolidBg />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[110px] pb-16">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Column 1 — Details & Contact Form */}
          <form onSubmit={handleSubmit} className="w-full lg:w-2/3 flex flex-col">
            {/* Header Title */}
            <div className="mb-8">
              <div className="text-[12px] font-semibold text-[#0c2847] mb-2 uppercase tracking-wider">
                Sécurisé
              </div>
              <h1 className="text-3xl font-semibold text-[#0c2847] leading-tight">
                Finaliser la commande
              </h1>
              <p className="text-gray-900 text-sm mt-1">
                Veuillez remplir vos informations de contact et d&apos;expédition.
              </p>
            </div>

            {/* Form Panels */}
            <div className="flex flex-col gap-6">
              {/* Contact Information */}
              <div className="bg-[#f8f9fa] rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-[#0c2847] mb-4 border-b border-gray-200 pb-2">
                  1. Informations de contact
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="firstName" className="text-xs font-semibold text-gray-900">
                      Prénom *
                    </label>
                    <input
                      required
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lastName" className="text-xs font-semibold text-gray-900">
                      Nom *
                    </label>
                    <input
                      required
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-gray-900">
                      Adresse e-mail *
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs font-semibold text-gray-900">
                      Téléphone *
                    </label>
                    <input
                      required
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+224 ..."
                      className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-[#f8f9fa] rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-[#0c2847] mb-4 border-b border-gray-200 pb-2">
                  2. Détails de livraison
                </h2>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="address" className="text-xs font-semibold text-gray-900">
                      Adresse complète *
                    </label>
                    <input
                      required
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Rue, Quartier, Secteur..."
                      className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="city" className="text-xs font-semibold text-gray-900">
                        Ville *
                      </label>
                      <input
                        required
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="zipCode" className="text-xs font-semibold text-gray-900">
                        Code Postal
                      </label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="country" className="text-xs font-semibold text-gray-900">
                        Pays *
                      </label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                      >
                        <option value="Guinée">Guinée</option>
                        <option value="Sénégal">Sénégal</option>
                        <option value="Mali">Mali</option>
                        <option value="Côte d'Ivoire">Côte d&apos;Ivoire</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Option & Notes */}
              <div className="bg-[#f8f9fa] rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-[#0c2847] mb-4 border-b border-gray-200 pb-2">
                  3. Mode d&apos;expédition
                </h2>
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer bg-white ${formData.deliveryMethod === "standard" ? "border-[#0c2847] ring-1 ring-[#0c2847]" : "border-gray-300"}`}>
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="standard"
                        checked={formData.deliveryMethod === "standard"}
                        onChange={handleChange}
                        className="text-[#0c2847] focus:ring-[#0c2847]"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[#0c2847]">Standard (3-5 jours)</span>
                        <span className="text-xs text-gray-900">{subtotal > 15000 ? "Gratuit" : "250 €"}</span>
                      </div>
                    </label>

                    <label className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer bg-white ${formData.deliveryMethod === "express" ? "border-[#0c2847] ring-1 ring-[#0c2847]" : "border-gray-300"}`}>
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="express"
                        checked={formData.deliveryMethod === "express"}
                        onChange={handleChange}
                        className="text-[#0c2847] focus:ring-[#0c2847]"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[#0c2847]">Express (1-2 jours)</span>
                        <span className="text-xs text-gray-900">500 €</span>
                      </div>
                    </label>
                  </div>

                  <div className="flex flex-col gap-1.5 mt-2">
                    <label htmlFor="notes" className="text-xs font-semibold text-gray-900">
                      Instructions de livraison / Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Détails supplémentaires pour le livreur..."
                      className="border border-gray-400 bg-white rounded-md p-2.5 text-sm text-[#0c2847] focus:outline-none focus:border-[#0c2847] font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>

          {/* Column 2 — Order Summary card (sticky) */}
          <div translate="no" className="notranslate w-full lg:w-1/3 bg-[#f8f9fa] rounded-xl border border-gray-200 p-6 sticky top-[110px] flex flex-col gap-5">
            <h3 className="text-[14px] font-semibold text-[#0c2847] pb-2 border-b border-gray-200 flex items-center gap-2">
              <svg className="w-4.5 h-4.5 text-[#0c2847]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              Articles de la commande
            </h3>

            {/* List of checkout items */}
            <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <div className="relative w-12 h-12 bg-white border border-gray-200 rounded p-0.5 shrink-0 overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-[#0c2847] truncate">{item.name}</h4>
                    <p className="text-[11px] text-gray-900 mt-0.5 font-medium">Qté: {item.quantity}</p>
                  </div>
                  <span translate="no" className="text-xs font-semibold text-[#0c2847] notranslate shrink-0">
                    {(item.price * item.quantity).toLocaleString("fr-FR")} €
                  </span>
                </div>
              ))}
            </div>

            {/* Totals panel */}
            <div className="border-t border-gray-200 pt-4 flex flex-col gap-3 text-[13px]">
              <div className="flex justify-between items-center text-gray-900">
                <span>Sous-total articles :</span>
                <span className="font-semibold text-[#0c2847]">
                  <span translate="no" className="notranslate">{subtotal.toLocaleString("fr-FR")}</span> €
                </span>
              </div>
              <div className="flex justify-between items-center text-gray-900">
                <span>Livraison :</span>
                <span className="font-semibold text-[#0c2847]">
                  {shipping === 0 ? "Gratuite" : <><span translate="no" className="notranslate">{shipping}</span> €</>}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3.5 flex justify-between items-center text-base font-semibold text-[#0c2847]">
                <span>Total (TTC) :</span>
                <span className="text-[24px]">
                  <span translate="no" className="notranslate">{total.toLocaleString("fr-FR")}</span> €
                </span>
              </div>
            </div>

            <Button
              variant="primary"
              onClick={handleSubmit}
              className="w-full py-4 text-base font-semibold text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              Soumettre la commande
            </Button>
          </div>
        </div>
      </main>

      {/* SUCCESS CONFIRMATION MODAL */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-8 text-center border border-gray-100 flex flex-col items-center gap-5">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center border border-green-200 text-green-600 text-3xl font-bold">
              ✓
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#0c2847] mb-2">
                Commande Reçue !
              </h3>
              <p className="text-gray-900 text-sm leading-relaxed">
                Merci, <strong className="font-semibold">{formData.firstName}</strong>. Votre demande de devis a été enregistrée avec succès. Un <strong> e-mail </strong>de confirmation contenant les détails de votre commande a été envoyé à <strong className="font-semibold">{formData.email}</strong>.
              </p>
            </div>

            <Link href="/" className="w-full">
              <Button variant="primary" className="w-full py-3.5 font-semibold cursor-pointer">
                Retourner à l&apos;accueil
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
