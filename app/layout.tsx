import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
// import CustomCursor from "@/components/CustomCursor";
import AmbientSound from "@/components/AmbientSound";

export const metadata: Metadata = {
  title: "MsNaught Art",
  description:
    "Цифровые и традиционные рисунки, товары и услуги.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body className="font-sans antialiased "> // пока без cursor-none
        <Header />
        <main className="pt-0">{children}</main>
        <footer className="border-t border-decay/50 bg-dark-page text-warm-dark text-sm">
          <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center">

            <div className="mb-4 md:mb-0 w-full text-center">
              <span className="text-rust font-serif">
                © {new Date().getFullYear()} MsNaught. Все права защищены.
              </span>
            </div>
          </div>
        </footer>
        <AmbientSound />
        {/* <CustomCursor /> */}
      </body>
    </html>
  );
}