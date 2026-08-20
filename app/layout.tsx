import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACES PVGCOET | Inauguration 2026–27",
  description: "Official 10-Year Journey & Inauguration Experience of ACES PVG COET (2017–2027)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#06020c] text-white font-sans overflow-x-hidden selection:bg-purple-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

