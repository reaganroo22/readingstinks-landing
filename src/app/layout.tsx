import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReadingStinks - Turn Documents into Audiobooks",
  description: "Transform any PDF into an intelligent audiobook with AI-powered summaries and high-quality text-to-speech.",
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
