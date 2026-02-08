import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KENTSUJI - Refine Chaos Into Clarity",
  description: "AI-Powered Content Repurposing Tool. Transform raw content into polished threads, scripts, and summaries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
