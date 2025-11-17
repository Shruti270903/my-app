import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import {ConvexClientProvider} from "./ConvexClientProvider";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Content Platform",
  Description: "Content creation powered by AI ",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
         <ConvexClientProvider>
          {/* Header */}
<main className="bg-slate-900 min-h-screen text-white overflow-x-hidden">
{children}
</main>
        </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
