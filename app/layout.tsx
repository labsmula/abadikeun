import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Photo Booth MVP",
  description: "Core MVP flow for template pick, camera capture, save, print, and share.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
