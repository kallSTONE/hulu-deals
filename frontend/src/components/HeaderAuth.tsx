"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/services/api";
import { logout as firebaseLogout } from "@/services/auth.service";

export default function HeaderAuth() {
  const { user, loading } = useAuth();
  const [fullName, setFullName] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!user) {
        setFullName(null);
        return;
      }

      try {
        const profile = await apiRequest<{
          full_name?: string;
          email?: string;
        }>("/users/me");

        if (!active) return;

        setFullName(profile.full_name ?? profile.email ?? null);
      } catch {
        if (active) setFullName(null);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [user]);

  if (loading) {
    return (
      <span className="ds-chip animate-pulse px-5 text-transparent">Account</span>
    );
  }

  if (!user) {
    return (
      <>
        <Link
          className="ds-chip"
          href="/login"
        >
          Login
        </Link>
        <Link
          className="ds-pill-button ds-button-primary"
          href="/register"
        >
          Register
        </Link>
      </>
    );
  }

  const initial = (fullName ?? user.email ?? "?")
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <>
      <button
        type="button"
        title={fullName ?? user.email ?? "User"}
        onClick={async () => {
          await firebaseLogout();
          // reload to update header state
          window.location.href = "/";
        }}
        className="ds-chip"
      >
        Logout
      </button>
      <Link
        title={fullName ?? user.email ?? "User"}
        href="/profile"
        className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[color:var(--ds-primary)] text-white transition hover:bg-[color:var(--ds-primary-hover)]"
        aria-label="Profile"
      >
        {initial}
      </Link>
    </>
  );
}
