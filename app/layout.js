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
          <footer className="bg-blue-50 py-12">
            <div className="container mx-auto text-center text-gray-600 px-4">
              <p>Copyright 2025 Finance Building</p>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
