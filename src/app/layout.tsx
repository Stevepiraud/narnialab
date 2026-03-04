import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NarniaLab",
  description:
    "A design laboratory where experiments are crafted by AI with the judgment, taste, and direction of a designer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
