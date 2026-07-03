"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import HeaderAuth from "./HeaderAuth";
import HeaderBrandLink from "./HeaderBrandLink";
import WishlistLink from "./WishlistLink";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";
import Footer from "./Footer";
import { SearchBar } from "./SearchBar";
import { useRouter } from "next/navigation";
import { designSystem } from "@/styles/design-system";

export default function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-[color:var(--ds-border)] bg-white/92 backdrop-blur-xl">
        <div className={`${designSystem.layout.shell} flex flex-col gap-4 py-4 lg:flex-row lg:items-center`}>
          <HeaderBrandLink />

          <div className="w-full lg:max-w-2xl lg:flex-1">
            <SearchBar
              variant="compact"
              showLabel={false}
              className="w-full"
              inputClassName="border-0 bg-transparent px-3 py-2 shadow-none focus:border-transparent focus:ring-0"
              buttonClassName="shrink-0 px-4 py-2"
              placeholder="Search products, brands, or categories"
              buttonLabel="Go"
              onSearch={(value) => {
                const query = value.trim();
                router.push(query ? `/products?search=${encodeURIComponent(query)}` : "/products");
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:ml-auto lg:justify-end">
            <Link className="ds-chip" href="/dashboard">
              Dashboard
            </Link>
            <WishlistLink />
            <NotificationBell />
            <ThemeToggle />
            <HeaderAuth />
          </div>
        </div>
      </header>

      <main className={`${designSystem.layout.shell} flex-1 ${designSystem.layout.content}`}>
        {children}
      </main>

      <Footer />
    </div>
  );
}
