import "./globals.css";
import { Inter } from "next/font/google";
// BURAYI KONTROL ET: Süslü parantez içinde ve doğru yolda olmalı
import { Sidebar } from "@/components/layout/Sidebar"; 

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className={`${inter.className} bg-slate-50 dark:bg-slate-950`}>
        {/* flex yapısı menünün yan yana durmasını sağlar */}
        <div className="flex min-h-screen">
          <Sidebar />
          
          {/* Menü 64 birim (md:pl-64) genişliktedir. 
              Sayfanın menü altında kalmaması için bu padding şarttır. */}
          <main className="flex-1 pl-20 md:pl-64 transition-all duration-300">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}