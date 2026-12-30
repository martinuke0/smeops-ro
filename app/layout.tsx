import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMEOps RO | Digitalizare simplă pentru IMM-uri",
  description: "Toolkit practic de operațiuni pentru IMM-uri din România: facturare, clienți, inventar. Rezolvă decalajul de digitalizare.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
