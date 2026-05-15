import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coach AI — EMCC-aligned session evaluation",
  description:
    "Upload a recording of a coaching session and receive a professional, EMCC-aligned evaluation report.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
