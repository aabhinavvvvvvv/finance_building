import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
export const metadata = {
  title: "Finance Building",
  description: "For Better Finance Building",
};

const inter = Inter({
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${inter.className}`}
        >
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <footer className="py-10 text-center text-gray-500 text-sm border-t border-gray-200 bg-white/70 backdrop-blur-lg">
            © {new Date().getFullYear()} FinSight AI — All rights reserved.
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
