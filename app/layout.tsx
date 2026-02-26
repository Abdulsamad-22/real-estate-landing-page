import type { Metadata } from "next";
import { Agbalumo } from "next/font/google";
import "./globals.css";

const agbalumo = Agbalumo({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-agbalumo",
});

export const metadata: Metadata = {
  title:
    "Elora Homes | Real estate that provides you all your housing solutions",
  description:
    "A modern real estate company that provides you with the shelter of your dreams",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={` ${agbalumo.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
