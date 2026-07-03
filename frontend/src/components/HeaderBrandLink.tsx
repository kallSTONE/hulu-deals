"use client";

import Link from "next/link";
import Image from "next/image";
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
      className="inline-flex items-center gap-2 border border-red-900"
      href={href}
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
  );
}

