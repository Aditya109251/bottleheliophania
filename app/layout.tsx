import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Heliophania Anamorphe - Smart Cooling & Heating Bottles",
  description:
    "Battery-powered Peltier bottle engineered to chill or warm your drink anywhere – without a fridge. Coming soon.",
  icons: {
    icon: "/lower.ico",
  },
  openGraph: {
    title: "Heliophania Anamorphe",
    description:
      "Smart active-cooling & heating bottles. Building the future of portable temperature control.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-black`}
      >
        {children}
      </body>
    </html>
  );
}
