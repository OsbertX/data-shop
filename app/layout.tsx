import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DATA SHOP | Ghana Data Bundles",
  description: "Choose a network, select a data bundle and get connected."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}