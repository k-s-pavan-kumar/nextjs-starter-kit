// "use client";
// import { ThemeProvider } from "next-themes";
// import "../styles/globals.css";

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body>
//         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
//           {children}
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }

import "../styles/globals.css";
import { ThemeProvider } from "next-themes";

import Link from "next/link";
import ThemeToggle from "../components/theme/ThemeToggle";
import CookieBanner from "../components/cookie-banner";

export const metadata = {
  title: "Next Starter Kit",
  description: "Enterprise-ready Next.js + TypeScript starter template",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground transition-colors flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Header */}
          <header className="flex justify-between items-center p-4 shadow-sm dark:shadow-[0_1px_3px_0_rgb(0_0_0_0.5)]">
            <h1 className="font-semibold text-lg">Next Starter Kit</h1>
          </header>

          {/* Main Content */}
          <main className="flex-1 container mx-auto p-6">{children}</main>

          {/* Footer */}
          <footer className="py-4 px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground shadow-[0_-1px_3px_0_rgb(0_0_0_0.1)] dark:shadow-[0_-1px_3px_0_rgb(0_0_0_0.5)]">
            {/* Left: Theme Toggle */}
            <div className="border border-border rounded-full px-4 py-2.5 hover:bg-accent transition-colors">
              <ThemeToggle />
            </div>

            {/* Center: Copyright */}
            <div className="text-center flex-1 order-last md:order-0">
              © {new Date().getFullYear()} Next Starter Kit — v1.0.0
            </div>

            {/* Right: Legal Links */}
            <div className="flex gap-4 flex-wrap justify-center md:justify-end">
              <Link href="/terms" className="hover:text-foreground transition">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-foreground transition">
                Privacy
              </Link>
              <Link href="/cookies" className="hover:text-foreground transition">
                Cookies
              </Link>
            </div>
          </footer>
        </ThemeProvider>
        <CookieBanner />
      </body>
    </html>
  );
}
