"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/services/api";

type ProfileRole = string | { value?: string } | null | undefined;

type ProfileResponse = {
  role?: ProfileRole;
};

function getRoleValue(role: ProfileRole): string | null {
  if (typeof role === "string") {
    return role;
  }

  if (role && typeof role === "object" && "value" in role) {
    return String(role.value ?? "");
  }

  return null;
}

export default function HeaderBrandLink() {
  const { user, loading } = useAuth();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRole() {
      if (!user) {
        setRole(null);
        return;
      }

      try {
        const profile = await apiRequest<ProfileResponse>("/users/me");
        if (active) {
          setRole(getRoleValue(profile.role));
        }
      } catch {
        if (active) {
          setRole(null);
        }
      }
    }

    loadRole();

    return () => {
      active = false;
    };
  }, [user]);

  const href = !loading && role === "vendor" ? "/vendor/dashboard" : "/";

  return (
    <Link
      className="inline-flex items-center gap-3"
      href={href}
      title="Aggregator Market - Home"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-[color:var(--ds-primary)] text-white shadow-[0_12px_24px_rgba(108,71,255,0.22)]">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 7h14l-1 10H6L5 7Z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
      </div>
      <div className="hidden sm:block">
        <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[color:var(--ds-text-secondary)]">
          Aggregator
        </div>
        <div className="display-font text-xl font-semibold text-[color:var(--ds-text-primary)]">
          Market
        </div>
      </div>
    </Link>
  );
}

