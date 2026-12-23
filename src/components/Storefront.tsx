"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  ExternalLink,
  Gem,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
} from "lucide-react";
import {
  DISPLAY_PHONE,
  INSTAGRAM_URL,
  LOCATION_TEXT,
  PRODUCTS,
  Product,
  ProductCategory,
  SHOWROOM_REELS,
  buildWhatsAppLink,
  formatCurrency,
} from "@/data/catalog";
import { BrandLogo } from "./BrandLogo";
import { CartItem, QuoteDrawer } from "./QuoteDrawer";
import { ProductModal } from "./ProductModal";

const CATEGORIES: ProductCategory[] = [
  "All",
  "Necklaces & Harams",
  "Earrings & Jhumkas",
  "Rings",
  "Bracelets & Bangles",
];

export function Storefront() {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [bagItems, setBagItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
  ]);

  // Custom Order Form
  const [customName, setCustomName] = useState("");
  const [customCategory, setCustomCategory] = useState("Bridal / Trousseau Set");
  const [customMetal, setCustomMetal] = useState("92.5 Silver (22K Gold-Plated)");
  const [customStone, setCustomStone] = useState("Uncut Polki & Gemstones");
  const [customQty, setCustomQty] = useState("Single Custom Piece");
  const [customNotes, setCustomNotes] = useState("");
  const [customSubmitted, setCustomSubmitted] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.metal.toLowerCase().includes(query) ||
        item.stoneSpec.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.retailPriceInr - b.retailPriceInr);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.retailPriceInr - a.retailPriceInr);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (product: Product, quantity = 1) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsDrawerOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const customOrderMessage = [
    "Hello Sabhyata Silver Jewels, Custom / Bespoke Jewellery Enquiry:",
    `- Name: ${customName || "Client"}`,
    `- Requirement: ${customCategory}`,
    `- Metal: ${customMetal}`,
    `- Stones: ${customStone}`,
    `- Quantity: ${customQty}`,
    customNotes ? `- Notes: ${customNotes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomSubmitted(true);
    window.open(buildWhatsAppLink(customOrderMessage), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] pb-20 text-[#2b1014] md:pb-0">
      {/* Sticky Ivory Header */}
      <header className="sticky top-0 z-40 border-b border-[#e5dac9] bg-[#f4ede2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" aria-label="Sabhyata Silver Jewels Home">
            <BrandLogo tone="dark" />
          </a>

          <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#590d14] lg:flex">
            <a href="#catalog" className="transition hover:text-[#b9977b]">
              Collection
            </a>
            <a href="#showroom" className="transition hover:text-[#b9977b]">
              Showroom
            </a>
            <a href="#trousseau" className="transition hover:text-[#b9977b]">
              Trousseau &amp; Bulk
            </a>
            <a href="#custom-orders" className="transition hover:text-[#b9977b]">
              Custom Gold &amp; Diamond
            </a>
            <a href="#contact" className="transition hover:text-[#b9977b]">
              Visit Us
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex rounded-full border border-[#d6bfa9] bg-white p-0.5 text-[11px] font-semibold">
              {(["INR", "USD"] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`rounded-full px-2.5 py-1 transition ${
                    currency === curr
                      ? "bg-[#590d14] text-[#f4ede2]"
                      : "text-[#6c5649] hover:text-[#590d14]"
                  }`}
                >
                  {curr === "INR" ? "₹" : "$"}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative flex items-center gap-2 rounded-full border border-[#d6bfa9] bg-white px-3 py-1.5 text-xs font-semibold text-[#590d14] transition hover:border-[#590d14] sm:px-3.5 sm:py-2"
            >
              <ShoppingBag className="h-4 w-4 text-[#590d14]" />
              <span className="hidden sm:inline">Enquiry List</span>
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#590d14] px-1 text-[10px] font-bold text-[#f4ede2]">
                {totalBagCount}
              </span>
            </button>

            <a
              href={buildWhatsAppLink("Hello Sabhyata Silver Jewels, I'd like to enquire about your jewellery.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#590d14] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f4ede2] transition hover:bg-[#38070b] sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Full-Bleed Hero Video Section */}
      <section
        id="top"
        className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#38070b] sm:min-h-[84vh]"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover object-center"
          src="/videos/hero-sabhyata.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#38070b]/65 via-[#38070b]/45 to-[#38070b]/85"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-5 py-16 text-center text-[#faf7f2]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#d6bfa9] sm:text-xs">
            SABHYATA SILVER JEWELS &bull; @sabhyatasilverjewelsofficial
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#faf7f2] sm:text-5xl lg:text-6xl">
            Fourth-Generation Heritage in 92.5 Silver, Gold &amp; Diamond
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#f4ede2]/90 sm:text-base">
            Handcrafted 92.5 hallmarked silver, bridal temple &amp; polki heirlooms, and custom-crafted gold &amp; diamond jewellery from our {LOCATION_TEXT} flagship.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#catalog"
              className="w-full rounded-sm bg-[#f4ede2] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#38070b] transition hover:bg-white sm:w-auto"
            >
              Explore Collection
            </a>
            <a
              href={buildWhatsAppLink("Hello Sabhyata Silver Jewels, please share details & pricing.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#f4ede2]/70 bg-[#38070b]/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#faf7f2] backdrop-blur-xs transition hover:bg-[#38070b]/80 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Heritage Editorial Strip */}
      <section className="border-b border-[#e5dac9] bg-[#f4ede2]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-[#e5dac9] px-2 py-5 text-center sm:px-6 lg:px-8">
          <div className="px-2">
            <p className="font-serif text-lg font-semibold text-[#590d14] sm:text-2xl">
              4th Generation
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#6c5649] sm:text-xs">
              Jewellery House
            </p>
          </div>
          <div className="px-2">
            <p className="font-serif text-lg font-semibold text-[#590d14] sm:text-2xl">
              92.5 Silver
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#6c5649] sm:text-xs">
              Hallmarked Craft
            </p>
          </div>
          <div className="px-2">
            <p className="font-serif text-lg font-semibold text-[#590d14] sm:text-2xl">
              Custom Crafted
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#6c5649] sm:text-xs">
              Gold &amp; Diamond
            </p>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9977b]">
              92.5 Silver &amp; Polki Creations
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#590d14] sm:text-4xl">
              Curated Inventory
            </h2>
          </div>

          <div className="flex gap-2.5">
            <div className="relative flex-1 sm:w-56 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6c5649]" />
              <input
                type="text"
                placeholder="Search SKU, polki, pearl..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-[#d6bfa9] bg-white py-2 pl-9 pr-3 text-xs text-[#2b1014] placeholder-[#8c7365] focus:border-[#590d14] focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
              aria-label="Sort products"
              className="rounded-lg border border-[#d6bfa9] bg-white px-3 py-2 text-xs text-[#590d14] focus:border-[#590d14] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>

        {/* Horizontal Swipeable Categories on Mobile */}
        <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === category
                  ? "bg-[#590d14] text-[#f4ede2]"
                  : "border border-[#d6bfa9] bg-white text-[#6c5649] hover:border-[#590d14] hover:text-[#590d14]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#e5dac9] bg-white p-10 text-center">
            <p className="font-serif text-xl text-[#590d14]">No matching pieces found</p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-lg border border-[#590d14] px-4 py-2 text-xs font-semibold text-[#590d14]"
            >
              Show All Pieces
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#e5dac9] bg-white shadow-[0_8px_24px_rgba(56,7,11,0.06)] transition hover:border-[#b9977b]"
              >
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-[4/5] cursor-pointer overflow-hidden bg-[#1a0507]"
                >
                  <video
                    src={product.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                  />
                  {product.tag && (
                    <span className="absolute left-3 top-3 rounded-sm bg-[#590d14] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f4ede2]">
                      {product.tag}
                    </span>
                  )}
                  <span className="absolute bottom-2.5 right-2.5 rounded-sm bg-[#faf7f2]/90 px-2 py-0.5 text-[10px] font-medium text-[#590d14]">
                    {product.sku}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9977b]">
                      {product.category}
                    </p>
                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="mt-1 cursor-pointer font-serif text-xl font-semibold text-[#590d14] hover:text-[#73514c]"
                    >
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#6c5649]">
                      {product.metal} &bull; {product.stoneSpec}
                    </p>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between rounded-lg border border-[#e5dac9] bg-[#faf7f2] px-3.5 py-2.5">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#6c5649]">
                        Single Piece
                      </span>
                      <span className="font-serif text-xl font-bold text-[#590d14]">
                        {formatCurrency(product.retailPriceInr, currency)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-[#8c7365]">
                        Trousseau (3+)
                      </span>
                      <span className="text-xs font-semibold text-[#6c5649]">
                        {formatCurrency(product.wholesalePriceInr, currency)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleAddToBag(product, 1)}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-[#590d14] px-3 py-2.5 text-xs font-semibold text-[#f4ede2] transition hover:bg-[#38070b]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to List
                    </button>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="rounded-lg border border-[#d6bfa9] bg-white px-3 py-2.5 text-xs font-semibold text-[#590d14] transition hover:bg-[#f4ede2]"
                    >
                      View Video
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Showroom & Exhibitions Reels */}
      <section id="showroom" className="border-t border-[#e5dac9] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9977b]">
                Banjara Hills Flagship &amp; Exhibitions
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#590d14] sm:text-4xl">
                Inside Sabhyata Silver Jewels
              </h2>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#590d14] hover:text-[#b9977b]"
            >
              Follow @sabhyatasilverjewelsofficial
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="no-scrollbar -mx-4 mt-7 flex gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {SHOWROOM_REELS.map((reel) => (
              <div
                key={reel.id}
                className="group relative w-56 shrink-0 overflow-hidden rounded-xl border border-[#e5dac9] bg-[#1a0507] sm:w-auto"
              >
                <div className="relative aspect-[9/16]">
                  <video
                    src={reel.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#38070b]/90 via-[#38070b]/40 to-transparent p-3.5 text-[#faf7f2]">
                    <p className="font-serif text-base font-semibold leading-tight">
                      {reel.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#d6bfa9]">{reel.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trousseau, Gifting & Wholesale Slabs */}
      <section id="trousseau" className="border-y border-[#e5dac9] bg-[#f4ede2] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9977b]">
              Bridal Trousseau, Gifting &amp; Trade
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#590d14] sm:text-4xl">
              Privileged Pricing &amp; Curation
            </h2>
            <p className="mt-2.5 text-sm text-[#6c5649]">
              Whether you are curating a bridal trousseau, wedding return gifts, or boutique stock, multi-piece orders enjoy special tiered pricing.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                range: "1 – 2 Pieces",
                title: "Signature Retail",
                points: [
                  "92.5 hallmarked silver & polki craft",
                  "Live WhatsApp video inspection before dispatch",
                  "Insured delivery & Banjara Hills store pickup",
                ],
              },
              {
                range: "3 – 9 Pieces",
                title: "Bridal Trousseau",
                points: [
                  "Special multi-piece trousseau pricing",
                  "Complimentary velvet bridal boxes",
                  "Coordinated necklace, jhumka & bangle styling",
                ],
              },
              {
                range: "10+ Pieces",
                title: "Wedding Gifting & Trade",
                points: [
                  "Preferred bulk rates on silver gifting",
                  "Custom gold & diamond orders on request",
                  "Dedicated family consultation in Hyderabad",
                ],
              },
            ].map((slab) => (
              <div
                key={slab.title}
                className="flex flex-col justify-between rounded-xl border border-[#e5dac9] bg-white p-5 shadow-xs sm:p-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#b9977b]">
                    {slab.range}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#590d14]">
                    {slab.title}
                  </h3>
                  <ul className="mt-4 space-y-2 border-t border-[#e5dac9] pt-4">
                    {slab.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-[#4e2024]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b9977b]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppLink(
                    `Hello Sabhyata Silver Jewels, I'd like to enquire about ${slab.title} (${slab.range}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-[#590d14] bg-[#faf7f2] px-4 py-2.5 text-xs font-semibold text-[#590d14] transition hover:bg-[#590d14] hover:text-[#f4ede2]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Enquire on WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Crafted Gold & Diamond Orders */}
      <section id="custom-orders" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9977b]">
              Custom Crafted Gold &amp; Diamond
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#590d14] sm:text-4xl">
              Bespoke Jewellery, Crafted for You
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6c5649]">
              As a fourth-generation jewellery house, we also custom-craft 18K/22K gold and natural or lab-grown diamond pieces tailored to your design, budget, and occasion.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="rounded-xl border border-[#e5dac9] bg-white p-4">
                <p className="font-semibold text-[#590d14]">1. Share Your Inspiration</p>
                <p className="mt-1 text-xs text-[#6c5649]">
                  Send a reference photo or visit our Banjara Hills showroom — call or WhatsApp {DISPLAY_PHONE}.
                </p>
              </div>
              <div className="rounded-xl border border-[#e5dac9] bg-white p-4">
                <p className="font-semibold text-[#590d14]">2. 3D CAD &amp; Stone Selection</p>
                <p className="mt-1 text-xs text-[#6c5649]">
                  Approve the 3D design, gold purity, and diamond/polki specifications before crafting begins.
                </p>
              </div>
              <div className="rounded-xl border border-[#e5dac9] bg-white p-4">
                <p className="font-semibold text-[#590d14]">3. Handcrafted Finish &amp; Delivery</p>
                <p className="mt-1 text-xs text-[#6c5649]">
                  Final video showcase shared on WhatsApp before showroom pickup or insured courier.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5dac9] bg-white p-5 shadow-xs sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Gem className="h-4 w-4 text-[#b9977b]" />
              <h3 className="font-serif text-2xl font-semibold text-[#590d14]">
                Book a Custom Order Consultation
              </h3>
            </div>

            <form onSubmit={handleCustomSubmit} className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2024]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2b1014] placeholder-[#8c7365] focus:border-[#590d14] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2024]">Occasion / Type</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2b1014] focus:border-[#590d14] focus:outline-none"
                >
                  <option>Bridal / Trousseau Set</option>
                  <option>Custom Gold &amp; Diamond Piece</option>
                  <option>92.5 Silver Custom Design</option>
                  <option>Wedding Gifting / Bulk</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2024]">Metal</label>
                <select
                  value={customMetal}
                  onChange={(e) => setCustomMetal(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2b1014] focus:border-[#590d14] focus:outline-none"
                >
                  <option>92.5 Silver (22K Gold-Plated)</option>
                  <option>925 Sterling Silver (Rhodium)</option>
                  <option>22K / 18K Yellow Gold</option>
                  <option>18K Rose / White Gold</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e2024]">Stones</label>
                <select
                  value={customStone}
                  onChange={(e) => setCustomStone(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2b1014] focus:border-[#590d14] focus:outline-none"
                >
                  <option>Uncut Polki &amp; Gemstones</option>
                  <option>Natural Diamonds</option>
                  <option>Lab-Grown Diamonds</option>
                  <option>Temple Kemp &amp; South Sea Pearls</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[#4e2024]">Order Size</label>
                <select
                  value={customQty}
                  onChange={(e) => setCustomQty(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2b1014] focus:border-[#590d14] focus:outline-none"
                >
                  <option>Single Custom Piece</option>
                  <option>Bridal Trousseau (3–9 Pieces)</option>
                  <option>Gifting / Bulk (10+ Pieces)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[#4e2024]">
                  Design Notes / Preferences
                </label>
                <textarea
                  rows={3}
                  placeholder="Share preferred necklace style, ring size, gemstone colour, or appointment date in Banjara Hills..."
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  className="w-full rounded-lg border border-[#d6bfa9] bg-[#faf7f2] px-3.5 py-2.5 text-sm text-[#2b1014] placeholder-[#8c7365] focus:border-[#590d14] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#590d14] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4ede2] transition hover:bg-[#38070b] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Enquiry on WhatsApp
                </button>
                {customSubmitted && (
                  <p className="mt-2 text-center text-xs text-emerald-800">
                    WhatsApp opened. Direct line: {DISPLAY_PHONE}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Deep Maroon Heritage Footer */}
      <footer id="contact" className="bg-[#38070b] py-12 text-[#f4ede2]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <BrandLogo tone="light" />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#d6bfa9]">
              Fourth-generation jewellery house. 92.5 Silver Jewellery Store &amp; Custom Crafted Gold &amp; Diamond.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d6bfa9]">
              Enquiries &amp; Appointments
            </h4>
            <div className="mt-3 space-y-2.5 text-sm text-[#f4ede2]">
              <a href="tel:+919010281555" className="flex items-center gap-2 hover:text-[#d6bfa9]">
                <Phone className="h-4 w-4 text-[#b9977b]" />
                {DISPLAY_PHONE}
              </a>
              <a
                href={buildWhatsAppLink("Hello Sabhyata Silver Jewels, I have an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#d6bfa9]"
              >
                <MessageCircle className="h-4 w-4 text-[#b9977b]" />
                WhatsApp Direct
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#d6bfa9]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#b9977b]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                @sabhyatasilverjewelsofficial
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          <div className="text-xs text-[#d6bfa9]">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d6bfa9]">
              Flagship Showroom
            </h4>
            <p className="mt-3 flex items-start gap-2 leading-relaxed text-[#f4ede2]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b9977b]" />
              <span>{LOCATION_TEXT}</span>
            </p>
            <p className="mt-2 leading-relaxed">
              Live video check before dispatch. Insured delivery across India &amp; worldwide.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-[#590d14] px-4 pt-5 text-center text-[11px] text-[#b9977b] sm:px-6 lg:px-8">
          &copy; 2026 SABHYATA SILVER JEWELS. All rights reserved.
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e5dac9] bg-[#f4ede2]/95 px-3 py-2 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href="#catalog"
            className="flex items-center justify-center rounded-lg border border-[#d6bfa9] bg-white py-2.5 text-xs font-semibold text-[#590d14]"
          >
            Collection
          </a>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-[#590d14]/30 bg-white py-2.5 text-xs font-semibold text-[#590d14]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            List ({totalBagCount})
          </button>
          <a
            href={buildWhatsAppLink("Hello Sabhyata Silver Jewels, I have an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#590d14] py-2.5 text-xs font-bold text-[#f4ede2]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>
      </div>

      <QuoteDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={bagItems}
        currency={currency}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setBagItems([])}
      />

      <ProductModal
        product={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />
    </div>
  );
}
