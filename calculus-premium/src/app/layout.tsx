import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { NavBar } from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Calculus Premium",
  description: "Premium differentiation and integration learning & quizzes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <Providers>
          <NavBar />
          <div className="mx-auto max-w-6xl px-6 py-6">{children}</div>
        </Providers>
      </body>
    </html>
  );
}

