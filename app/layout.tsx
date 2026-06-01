import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FORMA Barbershop | New York",
  description:
    "Expert cuts, beard trims, and hot towel shaves in New York. A modern barbershop built for men who care. Book your appointment today.",
  keywords: ["barbershop", "haircut", "beard trim", "shave", "New York", "men's grooming"],
  openGraph: {
    title: "FORMA Barbershop",
    description: "Expert cuts. Refined grooming. A space built for men who care.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "FORMA Barbershop",
    description: "Expert cuts. Refined grooming. Book your appointment today.",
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
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
