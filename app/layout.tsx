import type { Metadata } from "next";
import { locales } from "@/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beauty Salon",
  description: "Book your beauty appointments online",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
