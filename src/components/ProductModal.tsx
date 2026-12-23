"use client";

import React, { useState } from "react";
import { X, MessageCircle, ShoppingBag, Check } from "lucide-react";
import { Product, buildWhatsAppLink, formatCurrency } from "@/data/catalog";

interface ProductModalProps {
  product: Product | null;
  currency: "INR" | "USD";
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, currency, onClose, onAddToBag }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const activeUnitPrice =
    qty >= 10
      ? product.bulkPriceInr
      : qty >= 3
      ? product.wholesalePriceInr
      : product.retailPriceInr;

  const whatsappText = `Hello Sabhyata Silver Jewels, I'm interested in:\n- ${product.name} (${product.sku})\n- Qty: ${qty} pc(s)\n- Finish: ${product.metal}\nPlease share availability & details.`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div className="fixed inset-0 bg-[#38070b]/70 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-[#e5dac9] bg-[#faf7f2] text-[#2b1014] shadow-2xl sm:rounded-2xl md:grid-cols-2">
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 rounded-full border border-[#e5dac9] bg-white/90 p-2 text-[#590d14] hover:bg-white sm:right-4 sm:top-4"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[4/5] bg-[#1a0507] md:aspect-auto md:min-h-[480px]">
          <video
            key={product.video}
            src={product.video}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="h-full w-full object-cover"
          />
          {product.tag && (
            <span className="absolute left-3 top-3 rounded-sm bg-[#590d14] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f4ede2]">
              {product.tag}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b9977b]">
              {product.category} &bull; {product.sku}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#590d14]">
              {product.name}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6c5649]">
              {product.description}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#e5dac9] bg-[#f4ede2] p-3 text-xs">
              <div>
                <span className="block text-[#6c5649]">Metal / Finish</span>
                <span className="mt-0.5 block font-semibold text-[#2b1014]">{product.metal}</span>
              </div>
              <div>
                <span className="block text-[#6c5649]">Stones</span>
                <span className="mt-0.5 block font-semibold text-[#2b1014]">{product.stoneSpec}</span>
              </div>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#6c5649]">
                Select Order Tier
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { label: "1–2 pcs", price: product.retailPriceInr, active: qty < 3, preset: 1 },
                  { label: "3–9 pcs", price: product.wholesalePriceInr, active: qty >= 3 && qty < 10, preset: 3 },
                  { label: "10+ pcs", price: product.bulkPriceInr, active: qty >= 10, preset: 10 },
                ].map((tier) => (
                  <button
                    key={tier.label}
                    type="button"
                    onClick={() => setQty(tier.preset)}
                    className={`rounded-xl border p-2.5 transition ${
                      tier.active
                        ? "border-[#590d14] bg-[#590d14] text-[#f4ede2]"
                        : "border-[#e5dac9] bg-white text-[#2b1014] hover:border-[#b9977b]"
                    }`}
                  >
                    <span className="block text-[11px] opacity-80">{tier.label}</span>
                    <span className="mt-0.5 block text-sm font-bold">
                      {formatCurrency(tier.price, currency)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <ul className="mt-4 space-y-1.5">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2 text-xs text-[#4e2024]">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#b9977b]" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 border-t border-[#e5dac9] pt-4">
            <div className="mb-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-[#6c5649]">Qty:</span>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-20 rounded-lg border border-[#d6bfa9] bg-white px-2.5 py-1.5 text-center text-sm font-semibold text-[#2b1014] focus:border-[#590d14] focus:outline-none"
                />
              </div>
              <div className="text-right">
                <span className="block text-[11px] text-[#6c5649]">Estimate</span>
                <span className="font-serif text-xl font-bold text-[#590d14]">
                  {formatCurrency(activeUnitPrice * qty, currency)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => {
                  onAddToBag(product, qty);
                  onClose();
                }}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-[#590d14] px-3 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#f4ede2] hover:bg-[#38070b]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to List
              </button>

              <a
                href={buildWhatsAppLink(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#590d14] bg-white px-3 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#590d14] hover:bg-[#f4ede2]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
