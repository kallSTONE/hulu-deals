"use client";

import Link from "next/link";
import Image from "next/image";
import { designSystem } from "@/styles/design-system";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--ds-border)] bg-[color:var(--ds-surface-alt)] text-[color:var(--ds-text-primary)]">
      <div className={`${designSystem.layout.shell} py-12`}>
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link
              className="inline-block mb-4"
              href="/"
              title="Hulu Deals - Home"
            >
              <Image
                src="/icon/logo.png"
                alt="Hulu Deals"
                width={96}
                height={48}
                priority
                className="h-12 w-24"
                />
            </Link>
            <p className="text-sm text-[color:var(--ds-text-secondary)] leading-relaxed mt-2">
              Find the best deals across all your favorite stores in one place.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Products
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Browse Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=electronics"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Account
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/profile"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/vendor/dashboard"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Vendor Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-[color:var(--ds-text-secondary)] hover:text-[color:var(--ds-text-primary)] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[color:var(--ds-border)] flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-[color:var(--ds-text-secondary)]">
          <p>
            &copy; {currentYear} Aggregator Market. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-[color:var(--ds-text-primary)] transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-[color:var(--ds-text-primary)] transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-[color:var(--ds-text-primary)] transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
