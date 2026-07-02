export function TrustBadges() {
  const badges = [
    {
      title: "Verified merchants",
      text: "Trusted seller data and live store links.",
    },
    {
      title: "Daily price tracking",
      text: "Compare market movement at a glance.",
    },
    {
      title: "Fast, accessible UI",
      text: "Built for keyboard, screen reader, and mobile users.",
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {badges.map((badge) => (
        <div
          key={badge.title}
          className="rounded-[16px] border border-[color:var(--ds-border)] bg-white p-4 shadow-[0_10px_30px_rgba(17,24,39,0.05)]"
        >
          <p className="text-sm font-semibold text-[color:var(--ds-text-primary)]">
            {badge.title}
          </p>
          <p className="mt-1 text-sm leading-6 text-[color:var(--ds-text-secondary)]">
            {badge.text}
          </p>
        </div>
      ))}
    </div>
  );
}
