import type React from "react";
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";

import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageTransition } from "@/components/page-transition";

import "@/app/globals.css";
import { Suspense } from "react";
import SplashCursor from "@/components/SplashCursor/spplash-cursor";
import BrandAttentionModal from "@/components/BrandAttentionModal/BrandAttentionModal";

// Use only Google Fonts to avoid any local font references
const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

const fontHeading = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Hyperframe Media",
  description:
    "A premium component library built with shadcn/ui and Aceternity UI for modern web applications",
  keywords: [
    "author",
    "Hyper frame media",
    "React",
    "Next.js",
    "shadcn/ui",
    "Aceternity UI",
  ],
  generator: "hyper frame media",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased font-light",
          fontSans.variable,
          fontHeading.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SiteHeader />
          <div>
            <Suspense>
              <div className="flex-1">{children}</div>
              {/* <SplashCursor /> */}
            </Suspense>
          </div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
