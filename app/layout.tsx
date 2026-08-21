import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACES PVGCOET | Inauguration 2026–27",
  description: "Official 10-Year Journey & Inauguration Experience of ACES PVG COET (2017–2027)",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/ACES_LOGO.png", type: "image/png" },
    ],
    apple: "/ACES_LOGO.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <head>
        <link rel="icon" href="/favicon.ico?v=3" sizes="any" />
        <link rel="icon" href="/ACES_LOGO.png?v=3" type="image/png" />
        <link rel="apple-touch-icon" href="/ACES_LOGO.png?v=3" />
      </head>
      <body className="min-h-full flex flex-col bg-[#06020c] text-white font-sans overflow-x-hidden selection:bg-purple-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

