import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Script from "next/dist/client/script";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "OralCare | Modern Dental Care for Confident Smiles",
    template: "%s | OralCare",
  },
  description:
    "Personalized dental care, cosmetic dentistry, orthodontics, and smile treatments delivered with modern technology and a gentle approach.",
  keywords: [
    "dentist",
    "dental care",
    "cosmetic dentistry",
    "orthodontics",
    "teeth whitening",
    "oral health",
  ],
  openGraph: {
    title: "OralCare | Modern Dental Care for Confident Smiles",
    description:
      "Personalized dental care and modern smile treatments in a comfortable setting.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OralCare | Modern Dental Care for Confident Smiles",
    description:
      "Personalized dental care and modern smile treatments in a comfortable setting.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} h-full antialiased`}
    >
      <Script 
  src="https://app.broqly.com/widget.js" 
  data-widget-key="wk_ee599895bd6043b69e829f9b8b72e598"
  data-backend-url="https://app.broqly.com"
  async
></Script>
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
