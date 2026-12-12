
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FIZZORA | A New Kind of Refreshment",
  description:
    "Discover FIZZORA. Explore bold flavours, refreshing experiences and moments that matter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
