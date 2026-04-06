import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DermaAI - Personal Skin Intelligence Platform",
  description:
    "AI-powered skin intelligence platform for analysis, tone detection, personalized routines, and wellness guidance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#050505] font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
