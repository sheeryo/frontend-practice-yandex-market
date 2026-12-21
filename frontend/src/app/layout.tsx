import type { Metadata } from "next";
import { Header } from '@/widgets/Header/Header';
import { Footer } from '@/widgets/Footer/Footer';
import { HeaderNavigation } from "@/widgets/HeaderNavigation";
import { BannerCarousel } from "@/widgets/BannerCarousel";
import { Inter } from 'next/font/google';
import "./globals.css";

const inter = Inter({subsets: ['cyrillic', 'latin']});

export const metadata: Metadata = {
  title: "Яндекс Маркет - покупки с быстрой доставкой",
  description: "",
};

export default function RootLayout({children}: {children: React.ReactNode}){
  return(
    <html lang="ru">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <div className="mx-auto flex flex-col w-full px-4 md:px-10 xl:px-48">

          <div className="sticky top-0 z-50 bg-background">
            <Header />
          </div>
    
          <HeaderNavigation />

          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        
      </body>
    </html>
  )
}

