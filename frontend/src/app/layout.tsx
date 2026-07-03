import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import type { ReactNode } from "react";
import AppShell from "../components/AppShell";
import { WishlistProvider } from "../components/WishlistProvider";
import { ThemeProvider } from "../components/ThemeProvider";
import "../styles/globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

// Applied before first paint to avoid a flash of the wrong theme (FOUC).
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("aggregator-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");
    if (theme === "dark") document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  title: "Hulu Deals - E-commerce Product Aggregator",
  description:
    "E-commerce product aggregation frontend powered by the live backend APIs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={mulish.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="icon" type="image/x-icon" href="/icon/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icon/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/icon/apple-touch-icon.png" />
        <link rel="manifest" href="/icon/site.webmanifest" />
      </head>
      <body>
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0" />
          <ThemeProvider>
            <WishlistProvider>
              <AppShell>{children}</AppShell>
            </WishlistProvider>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}
