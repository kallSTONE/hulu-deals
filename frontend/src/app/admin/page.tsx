"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchAdminStats } from "@/services/admin.service";
import type { AdminStats } from "@/types/admin";
import { designSystem } from "@/styles/design-system";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetchAdminStats();
        if (active) {
          setStats(response);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load admin stats",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadStats();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className={`${designSystem.state.skeleton} h-32`}
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[16px] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className={designSystem.surface.elevated}>
          <p className={designSystem.typography.eyebrow}>
            Total Users
          </p>
          <p className="mt-3 text-3xl font-semibold text-[color:var(--ds-text-primary)]">
            {stats?.total_users ?? 0}
          </p>
        </div>
        <div className={designSystem.surface.elevated}>
          <p className={designSystem.typography.eyebrow}>
            Total Vendors
          </p>
          <p className="mt-3 text-3xl font-semibold text-[color:var(--ds-text-primary)]">
            {stats?.total_vendors ?? 0}
          </p>
        </div>
        <div className={designSystem.surface.elevated}>
          <p className={designSystem.typography.eyebrow}>
            Suspended Accounts
          </p>
          <p className="mt-3 text-3xl font-semibold text-rose-600">
            {stats?.suspended_accounts ?? 0}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className={designSystem.surface.elevated}>
          <p className={designSystem.typography.eyebrow}>
            User Management
          </p>
          <h2 className="mt-2 text-xl font-semibold text-[color:var(--ds-text-primary)]">
            Manage platform users and roles
          </h2>
          <p className="mt-2 text-sm text-[color:var(--ds-text-secondary)]">
            Search, suspend, or update roles for any user account.
          </p>
          <Link
            href="/admin/users"
            className="mt-4 ds-pill-button ds-button-secondary"
          >
            Go to Users
          </Link>
        </div>
        <div className={designSystem.surface.elevated}>
          <p className={designSystem.typography.eyebrow}>
            Vendor Management
          </p>
          <h2 className="mt-2 text-xl font-semibold text-[color:var(--ds-text-primary)]">
            Create and manage vendor accounts
          </h2>
          <p className="mt-2 text-sm text-[color:var(--ds-text-secondary)]">
            Add new vendors and manage their access status.
          </p>
          <Link
            href="/admin/vendors"
            className="mt-4 ds-pill-button ds-button-secondary"
          >
            Go to Vendors
          </Link>
        </div>
      </div>

      <div className={designSystem.surface.elevated}>
        <p className={designSystem.typography.eyebrow}>
          System reports
        </p>
        <h2 className="mt-2 text-xl font-semibold text-[color:var(--ds-text-primary)]">
          Analytics, imports, and search trends
        </h2>
        <Link
          href="/admin/reports"
          className="mt-4 ds-pill-button ds-button-secondary"
        >
          View reports
        </Link>
      </div>
    </div>
  );
}
