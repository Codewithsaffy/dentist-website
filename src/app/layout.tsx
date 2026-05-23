import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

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
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
