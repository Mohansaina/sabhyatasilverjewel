export type ProductCategory =
  | "All"
  | "Necklaces & Harams"
  | "Earrings & Jhumkas"
  | "Rings"
  | "Bracelets & Bangles";

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  video: string;
  metal: string;
  stoneSpec: string;
  retailPriceInr: number;
  wholesalePriceInr: number;
  bulkPriceInr: number;
  tag?: string;
  description: string;
  specs: string[];
}

export interface ShowroomReel {
  id: string;
  title: string;
  subtitle: string;
  video: string;
}

export const WHATSAPP_NUMBER = "919010281555";
export const DISPLAY_PHONE = "+91 90102 81555";
export const INSTAGRAM_URL = "https://www.instagram.com/sabhyatasilverjewelsofficial/";
export const LOCATION_TEXT = "Banjara Hills, Hyderabad";

export const PRODUCTS: Product[] = [
  {
    id: "peacock-polki-jhumka",
    sku: "SR003252",
    name: "Peacock Polki & Emerald Jhumka Earrings",
    category: "Earrings & Jhumkas",
    video: "/videos/inventory/piece-01.mp4",
    metal: "92.5 Silver (22K Gold-Plated)",
    stoneSpec: "Uncut Polki & Emerald Beads",
    retailPriceInr: 18500,
    wholesalePriceInr: 15800,
    bulkPriceInr: 13900,
    tag: "Bridal",
    description:
      "Handcrafted peacock-motif bridal jhumkas in 92.5 hallmarked silver with 22K gold micron plating, uncut polki setting, and emerald bead drops.",
    specs: [
      "92.5 hallmarked sterling silver base",
      "22K antique gold micron finish",
      "Hand-strung emerald & pearl drops",
      "Customisable in gold & diamond on order",
    ],
  },
  {
    id: "radha-krishna-pearl-mala",
    sku: "SR003210",
    name: "Radha Krishna Pearl Mala & Polki Pendant",
    category: "Necklaces & Harams",
    video: "/videos/inventory/piece-02.mp4",
    metal: "92.5 Silver (Two-Tone Finish)",
    stoneSpec: "South Sea Pearls & Diamond-Cut Polki",
    retailPriceInr: 34500,
    wholesalePriceInr: 29500,
    bulkPriceInr: 26000,
    tag: "Signature",
    description:
      "Devotional Radha Krishna medallion framed in diamond-cut polki stones, suspended from a multi-strand lustrous pearl mala.",
    specs: [
      "Intricate temple relief pendant",
      "Multi-strand hand-knotted pearl mala",
      "Adjustable dori / clasp finish",
      "Available for bespoke gold casting",
    ],
  },
  {
    id: "octagonal-tourmaline-ring",
    sku: "SR000234",
    name: "Octagonal Pink Tourmaline Polki Ring",
    category: "Rings",
    video: "/videos/inventory/piece-03.mp4",
    metal: "92.5 Silver (22K Gold-Plated)",
    stoneSpec: "Pink Tourmaline & Uncut Polki",
    retailPriceInr: 9800,
    wholesalePriceInr: 8200,
    bulkPriceInr: 7100,
    tag: "In Stock",
    description:
      "Statement octagonal cocktail ring featuring a vibrant pink tourmaline center stone surrounded by a hand-set polki halo.",
    specs: [
      "92.5 hallmarked silver",
      "Custom ring sizing available",
      "Comfort-fit gallery under-bezel",
      "Can be crafted in 18K gold & diamond",
    ],
  },
  {
    id: "heritage-temple-pearl-haram",
    sku: "SR003188",
    name: "Heritage Temple Bridal Haram & Pearl Mala",
    category: "Necklaces & Harams",
    video: "/videos/inventory/piece-04.mp4",
    metal: "92.5 Silver (Antique Nakshi Gold)",
    stoneSpec: "Kemp Stones & Fresh Water Pearls",
    retailPriceInr: 52000,
    wholesalePriceInr: 44500,
    bulkPriceInr: 39000,
    tag: "Bridal",
    description:
      "Heirloom-grade South Indian temple bridal haram crafted in 92.5 silver with deep nakshi carving, ruby kemp accents, and layered pearl strands.",
    specs: [
      "Fourth-generation nakshi craftsmanship",
      "Matching earrings available on request",
      "Tarnish-resistant micron gold polish",
      "Bridal trousseau box included",
    ],
  },
  {
    id: "lakshmi-ruby-pearl-mala",
    sku: "SR003194",
    name: "Lakshmi Temple Pendant & Ruby-Pearl Mala",
    category: "Necklaces & Harams",
    video: "/videos/inventory/piece-05.mp4",
    metal: "92.5 Silver (22K Gold-Plated)",
    stoneSpec: "Ruby Beads, Pearls & Kemp",
    retailPriceInr: 38000,
    wholesalePriceInr: 32500,
    bulkPriceInr: 28500,
    tag: "Bestseller",
    description:
      "Classic Goddess Lakshmi pendant paired with rich ruby-red bead and pearl strands, ideal for weddings, festivals, and gifting.",
    specs: [
      "92.5 hallmarked silver",
      "Hand-carved Lakshmi motif",
      "Lightweight comfortable drape",
      "Re-polishing support at Banjara Hills",
    ],
  },
  {
    id: "nakshi-chandbali-haram",
    sku: "SR003201",
    name: "Antique Nakshi & Kundan Chandbali Haram",
    category: "Necklaces & Harams",
    video: "/videos/inventory/piece-06.mp4",
    metal: "92.5 Silver (Antique Gold Finish)",
    stoneSpec: "Kundan, Meenakari & Kemp",
    retailPriceInr: 56000,
    wholesalePriceInr: 48000,
    bulkPriceInr: 42000,
    tag: "Heirloom",
    description:
      "Grand antique nakshi necklace accented with red and green kundan-meenakari chandbali motifs and golden ghungroo drops.",
    specs: [
      "Statement bridal silhouette",
      "92.5 sterling silver core",
      "Hand-enameled meenakari details",
      "Customisable length & matching jhumkas",
    ],
  },
  {
    id: "aqua-chalcedony-polki-set",
    sku: "SR003218",
    name: "Aqua Chalcedony Hexagonal Polki Necklace Set",
    category: "Necklaces & Harams",
    video: "/videos/inventory/piece-07.mp4",
    metal: "92.5 Silver (Gold-Plated)",
    stoneSpec: "Aqua Chalcedony & Diamond-Cut Polki",
    retailPriceInr: 44000,
    wholesalePriceInr: 37500,
    bulkPriceInr: 33000,
    tag: "New Arrival",
    description:
      "Contemporary pastel-aqua chalcedony hexagonal drops framed in sparkling polki, complete with matching drop earrings.",
    specs: [
      "Includes necklace & matching earrings",
      "Pastel aqua gemstone cut",
      "92.5 hallmarked silver",
      "Ideal for sangeet & reception",
    ],
  },
  {
    id: "lotus-ruby-polki-ring",
    sku: "SR000109",
    name: "Lotus Ruby & Polki Floral Cocktail Ring",
    category: "Rings",
    video: "/videos/inventory/piece-08.mp4",
    metal: "92.5 Silver (22K Gold-Plated)",
    stoneSpec: "Cabochon Ruby & Uncut Polki",
    retailPriceInr: 8900,
    wholesalePriceInr: 7400,
    bulkPriceInr: 6500,
    description:
      "Sculpted floral cocktail ring with a deep crimson center cabochon and petal-shaped polki surround.",
    specs: [
      "92.5 hallmarked silver",
      "Hand-set uncut polki petals",
      "Available in custom sizes",
      "Bespoke gold/diamond option available",
    ],
  },
  {
    id: "cascading-tourmaline-earrings",
    sku: "SR003253",
    name: "Cascading Pink Tourmaline & Polki Drop Earrings",
    category: "Earrings & Jhumkas",
    video: "/videos/inventory/piece-12.mp4",
    metal: "92.5 Silver (Gold-Plated)",
    stoneSpec: "Pink Tourmaline & CZ / Polki",
    retailPriceInr: 16500,
    wholesalePriceInr: 14000,
    bulkPriceInr: 12200,
    tag: "Bestseller",
    description:
      "Chandelier-style cascading drop earrings set with pear and cushion pink tourmalines framed in fine diamond-cut stones.",
    specs: [
      "Articulated chandelier movement",
      "Secure push-back post with support",
      "92.5 hallmarked silver",
      "Showroom favourite in Banjara Hills",
    ],
  },
  {
    id: "emerald-onyx-tennis-bracelet",
    sku: "SR000044",
    name: "Emerald-Cut Green Onyx Tennis Bracelet",
    category: "Bracelets & Bangles",
    video: "/videos/inventory/piece-13.mp4",
    metal: "925 Sterling Silver (Rhodium)",
    stoneSpec: "Emerald-Cut Green Onyx",
    retailPriceInr: 12500,
    wholesalePriceInr: 10500,
    bulkPriceInr: 9200,
    tag: "In Stock",
    description:
      "Sleek fine-jewelry tennis bracelet set with uniform emerald-cut green onyx stones in bright rhodium-plated 925 sterling silver.",
    specs: [
      "925 sterling silver with rhodium finish",
      "Box clasp with double safety lock",
      "Available in 6.5\", 7\", and 7.5\"",
      "Customisable in natural emerald & 18K gold",
    ],
  },
  {
    id: "ombre-sapphire-tennis-bracelet",
    sku: "SR000037",
    name: "Ombre Sapphire & Ruby Baguette Tennis Bracelet",
    category: "Bracelets & Bangles",
    video: "/videos/inventory/piece-14.mp4",
    metal: "925 Sterling Silver (Rhodium)",
    stoneSpec: "Gradient Baguette Sapphires & Rubies",
    retailPriceInr: 13800,
    wholesalePriceInr: 11600,
    bulkPriceInr: 10200,
    tag: "Trending",
    description:
      "Vibrant rainbow-ombre baguette tennis bracelet transitioning from pink ruby to violet and deep royal blue sapphire tones.",
    specs: [
      "Channel-set baguette stones",
      "925 hallmarked sterling silver",
      "Tarnish-resistant rhodium polish",
      "Gift box & certificate included",
    ],
  },
  {
    id: "polki-solitaire-bangles-pair",
    sku: "SR000005",
    name: "Single-Line Polki Solitaire Bangles (Pair)",
    category: "Bracelets & Bangles",
    video: "/videos/inventory/piece-18.mp4",
    metal: "92.5 Silver (22K Gold-Plated)",
    stoneSpec: "Rose-Cut Polki Solitaires",
    retailPriceInr: 22500,
    wholesalePriceInr: 19200,
    bulkPriceInr: 16800,
    tag: "Classic",
    description:
      "Timeless pair of single-line polki solitaire kadas/bangles crafted in 92.5 silver with rich 22K gold finish. Ideal for stacking or solo wear.",
    specs: [
      "Sold as a matched pair",
      "Sizes: 2.2, 2.4, 2.6, 2.8",
      "92.5 hallmarked silver",
      "Also made to order in 22K/18K gold",
    ],
  },
];

export const SHOWROOM_REELS: ShowroomReel[] = [
  {
    id: "reel-hyderabad-love",
    title: "Banjara Hills Showroom",
    subtitle: "Four generations of trust & craftsmanship",
    video: "/videos/inventory/piece-11.mp4",
  },
  {
    id: "reel-exhibition-1",
    title: "Hyderabad Exhibition",
    subtitle: "Live showcase of 92.5 silver bridal sets",
    video: "/videos/inventory/piece-09.mp4",
  },
  {
    id: "reel-exhibition-2",
    title: "Bridal Trousseau Curation",
    subtitle: "Personalised styling at our boutique",
    video: "/videos/inventory/piece-10.mp4",
  },
  {
    id: "reel-clients-1",
    title: "Clientele Showcase",
    subtitle: "Handpicked polki & temple creations",
    video: "/videos/inventory/piece-16.mp4",
  },
  {
    id: "reel-clients-2",
    title: "Bespoke Consultations",
    subtitle: "Custom gold, diamond & silver orders",
    video: "/videos/inventory/piece-17.mp4",
  },
];

export function formatCurrency(amountInr: number, currency: "INR" | "USD"): string {
  if (currency === "USD") {
    const usd = Math.round(amountInr / 84);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usd);
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amountInr);
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
