import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SABHYATA SILVER JEWELS | Fourth-Generation Jewellery House • Banjara Hills, Hyderabad",
  description:
    "Fourth-generation jewellery house in Banjara Hills, Hyderabad. 92.5 Silver Jewellery Store & Custom Crafted Gold & Diamond. Direct enquiries on +91 90102 81555.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#faf7f2] text-[#2b1014] font-sans selection:bg-[#b9977b]/25 selection:text-[#3d080d]">
        {children}
      </body>
    </html>
  );
}
