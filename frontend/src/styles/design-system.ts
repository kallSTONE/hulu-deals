export const designSystem = {
  layout: {
    shell: "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8",
    content: "space-y-8 py-6 sm:py-8 lg:py-10",
    split: "grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]",
  },
  surface: {
    card:
      "rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-card)] shadow-[0_10px_30px_rgba(17,24,39,0.05)]",
    elevated:
      "rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-card)] shadow-[0_16px_40px_rgba(17,24,39,0.08)]",
    panel:
      "rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-alt)] shadow-[0_12px_30px_rgba(17,24,39,0.05)]",
    hero:
      "rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-card)] shadow-[0_20px_50px_rgba(17,24,39,0.08)]",
  },
  typography: {
    eyebrow:
      "text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--ds-text-secondary)]",
    title:
      "text-3xl font-semibold tracking-tight text-[color:var(--ds-text-primary)] sm:text-4xl",
    display:
      "text-4xl font-semibold tracking-tight text-[color:var(--ds-text-primary)] sm:text-5xl",
    body: "text-sm leading-6 text-[color:var(--ds-text-secondary)] sm:text-base",
  },
  controls: {
    primary:
      "inline-flex items-center justify-center rounded-[4px] bg-[color:var(--ds-primary)] px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-[color:var(--ds-primary-hover)] hover:shadow-[0_10px_24px_rgba(24,79,66,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ds-primary)]",
    secondary:
      "inline-flex items-center justify-center rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-card)] px-5 py-3 text-sm font-semibold text-[color:var(--ds-text-primary)] transition duration-200 hover:border-[color:var(--ds-primary)] hover:text-[color:var(--ds-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ds-primary)]",
    chip:
      "inline-flex items-center justify-center rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-card)] px-4 py-2 text-sm font-medium text-[color:var(--ds-text-primary)] transition duration-200 hover:border-[color:var(--ds-primary)] hover:text-[color:var(--ds-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ds-primary)]",
    chipActive:
      "inline-flex items-center justify-center rounded-[4px] border border-[color:var(--ds-primary)] bg-[color:var(--ds-primary-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--ds-primary)]",
    input:
      "w-full rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-card)] px-4 py-3 text-sm text-[color:var(--ds-text-primary)] placeholder:text-[color:var(--ds-text-secondary)] shadow-[0_1px_0_rgba(17,24,39,0.02)] transition duration-200 focus:border-[color:var(--ds-primary)] focus:outline-none focus:ring-4 focus:ring-[color:var(--ds-primary-soft)]",
    icon:
      "inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-card)] text-[color:var(--ds-text-primary)] transition duration-200 hover:border-[color:var(--ds-primary)] hover:text-[color:var(--ds-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ds-primary)]",
  },
  state: {
    skeleton:
      "animate-pulse rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-alt)]",
    badge:
      "inline-flex items-center rounded-[4px] px-3 py-1 text-xs font-semibold",
  },
} as const;

export type DesignSystem = typeof designSystem;
