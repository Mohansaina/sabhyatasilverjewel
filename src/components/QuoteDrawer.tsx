"use client";

import React, { useState } from "react";
import { X, Plus, Minus, Trash2, MessageCircle, Check, Copy } from "lucide-react";
import { Product, buildWhatsAppLink, formatCurrency } from "@/data/catalog";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: "INR" | "USD";
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function getUnitPrice(product: Product, totalBagQty: number, itemQty: number): number {
  const effectiveQty = Math.max(totalBagQty, itemQty);
  if (effectiveQty >= 10) return product.bulkPriceInr;
  if (effectiveQty >= 3) return product.wholesalePriceInr;
  return product.retailPriceInr;
}

export function getTierLabel(totalBagQty: number): string {
  if (totalBagQty >= 10) return "Bulk / Gifting Rate (10+ pcs)";
  if (totalBagQty >= 3) return "Trousseau Rate (3–9 pcs)";
  return "Single Piece Rate (1–2 pcs)";
}

export function QuoteDrawer({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQty,
  onRemove,
  onClear,
}: QuoteDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalInr = items.reduce(
    (sum, item) => sum + getUnitPrice(item.product, totalQty, item.quantity) * item.quantity,
    0
  );
  const retailTotalInr = items.reduce(
    (sum, item) => sum + item.product.retailPriceInr * item.quantity,
    0
  );
  const savingsInr = Math.max(0, retailTotalInr - subtotalInr);

  const whatsappSummary = [
    "Hello Sabhyata Silver Jewels, please share availability and details for:",
    "",
    ...items.map(
      (i) =>
        `- ${i.product.name} (${i.product.sku}) x ${i.quantity} pc(s) @ ${formatCurrency(
          getUnitPrice(i.product, totalQty, i.quantity),
          currency
        )}`
    ),
    "",
    `Tier: ${getTierLabel(totalQty)}`,
    `Total Qty: ${totalQty} pc(s)`,
    `Estimate: ${formatCurrency(subtotalInr, currency)}`,
  ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#38070b]/60 backdrop-blur-xs" onClick={onClose} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#e5dac9] bg-[#faf7f2] text-[#2b1014] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e5dac9] bg-[#f4ede2] px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#590d14] sm:text-2xl">
              Enquiry &amp; Trousseau List
            </h2>
            <p className="mt-0.5 text-xs text-[#6c5649]">
              {totalQty > 0 ? getTierLabel(totalQty) : "Add 3+ pcs for trousseau / gifting rates"}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close enquiry list"
            className="rounded-full border border-[#e5dac9] bg-white p-2 text-[#590d14] transition hover:bg-[#f4ede2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="border-b border-[#e5dac9] bg-[#590d14] px-5 py-2.5 text-xs text-[#f4ede2] sm:px-6">
            {totalQty < 3
              ? `Add ${3 - totalQty} more piece(s) to unlock trousseau / gifting pricing.`
              : totalQty < 10
              ? `Trousseau rate active. Add ${10 - totalQty} more for bulk gifting rate.`
              : "Bulk / gifting rate (10+ pcs) applied."}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-xl text-[#590d14]">Your list is empty</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#6c5649]">
                Add necklaces, jhumkas, rings, or bangles from our 92.5 silver collection to enquire directly on WhatsApp.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, quantity }) => {
                const unitPrice = getUnitPrice(product, totalQty, quantity);
                return (
                  <div
                    key={product.id}
                    className="flex gap-3.5 rounded-xl border border-[#e5dac9] bg-white p-3 shadow-xs"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-[#1a0507]">
                      <video
                        src={product.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium text-[#2b1014] line-clamp-1">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#6c5649]">{product.sku}</p>
                        </div>
                        <button
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#8c7365] hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-[#e5dac9] bg-[#faf7f2]">
                          <button
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1 text-[#590d14] hover:bg-[#f4ede2]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[26px] text-center text-xs font-semibold text-[#2b1014]">
                            {quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Increase quantity"
                            className="px-2.5 py-1 text-[#590d14] hover:bg-[#f4ede2]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-semibold text-[#590d14]">
                            {formatCurrency(unitPrice * quantity, currency)}
                          </p>
                          <p className="text-[10px] text-[#6c5649]">
                            {formatCurrency(unitPrice, currency)} each
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#e5dac9] bg-[#f4ede2] px-5 py-4 sm:px-6 sm:py-5">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-[#6c5649]">
                <span>Total Pieces</span>
                <span className="font-medium text-[#2b1014]">{totalQty} pc(s)</span>
              </div>
              {savingsInr > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>Trousseau / Bulk Savings</span>
                  <span className="font-medium">-{formatCurrency(savingsInr, currency)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#e5dac9] pt-2 text-base font-semibold text-[#590d14]">
                <span>Estimated Total</span>
                <span>{formatCurrency(subtotalInr, currency)}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={buildWhatsAppLink(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#590d14] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4ede2] transition hover:bg-[#38070b] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Send Enquiry on WhatsApp
              </a>

              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#d6bfa9] bg-white px-3 py-2 text-xs font-medium text-[#590d14] hover:bg-[#faf7f2]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy Summary"}
                </button>
                <button
                  onClick={onClear}
                  className="rounded-lg border border-[#e5dac9] bg-white px-4 py-2 text-xs text-[#6c5649] hover:text-red-700"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
