import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ELLY COMPANY | Network & Security Solutions Rwanda",
  description:
    "ELLY COMPANY provides professional CCTV installation, networking, Wi-Fi, access control and security solutions in Rwanda.",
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