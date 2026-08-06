import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Portfolio Hub",
  description: "Capstone Skeleton Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
          <div className="mx-auto max-w-[1280px] min-w-[375px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg text-indigo-600 tracking-tight">
              PortfolioHub
            </Link>
            <nav className="flex space-x-6 text-sm font-medium text-slate-600">
              <Link href="/projects" className="relative py-1 transition hover:text-indigo-600 group">
                Projects
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/contact" className="relative py-1 transition hover:text-indigo-600 group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/health" className="relative py-1 transition hover:text-indigo-600 group">
                Health
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 w-full mx-auto max-w-[1280px] min-w-[375px] px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
