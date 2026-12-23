import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/navbar";
import Header from "@/components/header";

const font = Schibsted_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Adrian Castro, desarrollador full stack en Cartagena",
    template: "%s | Adrian Castro",
  },
  description:
    "Software a la medida para negocios: CRM, portales y asistentes con IA. Adrian Castro, desarrollador full stack en Cartagena, Colombia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={font.className}>
        <Header />
        <main className="mx-auto w-full max-w-6xl px-5 pb-32 pt-10 sm:px-8 sm:pt-16 md:pb-24">
          {children}
        </main>
        <Navbar />
      </body>
    </html>
  );
}
