"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useWishlist } from "@/components/WishlistProvider";

export default function WishlistLink() {
  const { user, loading } = useAuth();
  const { count } = useWishlist();

  if (loading || !user) {
    return null;
  }

  return (
    <Link
      className="ds-chip relative pr-10"
      href="/wishlist"
    >
      Wishlist
      {count > 0 ? (
        <span className="absolute right-2 top-1 inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-[color:var(--ds-primary)] text-xs font-semibold text-white">
          {count}
        </span>
      ) : null}
    </Link>
  );
}
