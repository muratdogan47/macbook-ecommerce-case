import type { Metadata } from "next";
import "./globals.css";
import Cart from "../components/Cart";

export const metadata: Metadata = {
  title: "MacBook E-Ticaret Case",
  description: "E-ticaret sepet simülasyonu case study",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased bg-white text-gray-900 min-h-screen flex flex-col">
        
    
        <div className="flex-grow">
          {children}
        </div>

     
        <Cart />

    
        <footer className="border-t border-gray-200 bg-white py-8 mt-10">
          <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 gap-4">
            <p>© 2026 - Murat Doğan</p>
            <p>Case Study</p>
          </div>
        </footer>

      </body>
    </html>
  );
}