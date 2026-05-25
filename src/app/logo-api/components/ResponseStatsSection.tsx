type ResponseStatsSectionProps = {
  name: string;
  domain: string;
  colorsCount: number;
  hasLogo: boolean;
};

export function ResponseStatsSection({
  name,
  domain,
  colorsCount,
  hasLogo,
}: ResponseStatsSectionProps) {
  const stats = [
    { label: "Name", value: name },
    { label: "Domain", value: domain || "Waiting" },
    { label: "Colors", value: `${colorsCount}` },
    { label: "Logo URL", value: hasLogo ? "Ready" : "Missing" },
  ];

  return (
    <section className="relative overflow-hidden border-y border-border bg-card/50 py-32">
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="mx-auto max-w-[1160px] px-6 text-center">
        <h2 className="mb-16 text-3xl font-bold tracking-tight">
          Response data shown from the selected brand.
        </h2>
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <div className="mb-2 truncate text-3xl font-black text-text-100 md:text-4xl">
                {stat.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-40">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
