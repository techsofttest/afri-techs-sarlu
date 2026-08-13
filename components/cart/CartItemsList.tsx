"use client";

import Image from "next/image";

interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartItemsListProps {
  items: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
}

export default function CartItemsList({
  items,
  updateQuantity,
  removeItem,
}: CartItemsListProps) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, index) => (
        <div
          key={item.id ? `${item.id}-${index}` : index}
          className="bg-[#f8f9fa] rounded-xl border border-gray-200 p-5 flex flex-col sm:flex-row gap-5 items-center"
        >
          {/* Product Image */}
          <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-100 shrink-0 bg-white">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-contain p-2"
            />
          </div>

          {/* Info details */}
          <div className="flex-1 min-w-0 text-center sm:text-left">
            <span className="text-[11px] font-semibold text-[#0c2847] block mb-1">
              {item.category}
            </span>
            <h3 className="text-base font-semibold text-[#0c2847] truncate mb-1">
              {item.name}
            </h3>
            <p className="text-[#0c2847] font-semibold text-sm">
              <span translate="no" className="notranslate">
                {item.price.toLocaleString("fr-FR")}
              </span>{" "}
              € / unité
            </p>
          </div>

          {/* Quantity controls */}
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg p-1 shrink-0 bg-white">
            <button
              onClick={() => updateQuantity(item.id, -1)}
              className="w-8 h-8 rounded-md flex items-center justify-center text-gray-900 hover:text-[#0c2847] hover:bg-gray-100 font-semibold transition-all text-lg"
              aria-label="Réduire la quantité"
            >
              &minus;
            </button>
            <span
              translate="no"
              className="w-8 text-center text-[14px] font-semibold text-[#0c2847] notranslate"
            >
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, 1)}
              className="w-8 h-8 rounded-md flex items-center justify-center text-gray-900 hover:text-[#0c2847] hover:bg-gray-100 font-semibold transition-all text-lg"
              aria-label="Augmenter la quantité"
            >
              &#43;
            </button>
          </div>

          {/* Item Total & Remove */}
          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-4 sm:pt-0">
            <div className="text-right">
              <p className="text-[11px] text-gray-900 font-medium">Sous-total</p>
              <p className="text-base font-semibold text-[#0c2847]">
                <span translate="no" className="notranslate">
                  {(item.price * item.quantity).toLocaleString("fr-FR")}
                </span>{" "}
                €
              </p>
            </div>
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-600 hover:text-red-700 text-xs font-semibold transition-colors py-1 px-2.5 rounded hover:bg-red-50 flex items-center gap-1"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Retirer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
