import { Building2, Calendar, MapPin, Tags } from "lucide-react";

const logoTiles = [
  { label: "I", bg: "bg-[#D8DEE8]", fg: "text-bg-page", mark: "bars" },
  { label: "hulu", bg: "bg-[#071D20]", fg: "text-[#1CE783]", mark: "word" },
  { label: "N", bg: "bg-[#090909]", fg: "text-[#E50914]", mark: "word" },
  { label: "N", bg: "bg-[#F2F2F2]", fg: "text-bg-page", mark: "outline" },
  { label: "S", bg: "bg-[#7AAA45]", fg: "text-white", mark: "bag" },
  { label: "Z", bg: "bg-[#8CC65C]", fg: "text-[#15380C]", mark: "word" },
  { label: "A", bg: "bg-[#CBD5E1]", fg: "text-[#E54D2E]", mark: "block" },
  { label: "Disney", bg: "bg-[#1A0AAE]", fg: "text-white", mark: "word" },
  { label: "D", bg: "bg-[#C985B6]", fg: "text-[#8B2D73]", mark: "ball" },
  { label: "A", bg: "bg-[#D7DADF]", fg: "text-[#E25A4A]", mark: "dots" },
  { label: "P", bg: "bg-[#2F6AA3]", fg: "text-white", mark: "flag" },
  { label: "D", bg: "bg-[#161B22]", fg: "text-[#B74F3B]", mark: "diamond" },
  { label: "D", bg: "bg-[#0B4A93]", fg: "text-[#85A8D9]", mark: "diamond" },
  { label: "H", bg: "bg-[#7B351F]", fg: "text-[#A4C2C8]", mark: "hub" },
  { label: "S", bg: "bg-[#C7D1C7]", fg: "text-[#611F69]", mark: "slack" },
  { label: "G", bg: "bg-[#0B1C1F]", fg: "text-[#00A884]", mark: "loop" },
  { label: "P", bg: "bg-[#B91646]", fg: "text-white", mark: "pin" },
] as const;

const firmographicItems = [
  { icon: Tags, value: "Technology" },
  { icon: Calendar, value: "2010" },
  { icon: Building2, value: "1,001-5,000" },
  { icon: MapPin, value: "South Jordan, Utah" },
] as const;

const logoRows = [
  { tiles: logoTiles.slice(0, 6), duration: "10s", delay: "-2s" },
  { tiles: logoTiles.slice(6, 12), duration: "12s", delay: "-6s" },
  { tiles: logoTiles.slice(12, 18), duration: "11s", delay: "-4s" },
];

function LogoTile({ tile }: { tile: (typeof logoTiles)[number] }) {
  return (
    <div
      className={`flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-md ${tile.bg} ${tile.fg} shadow-[0_18px_40px_rgba(0,0,0,0.28)]`}
    >
      {tile.mark === "bars" && (
        <span className="flex h-9 w-9 items-end justify-center gap-1 rounded-lg border-2 border-current p-1.5">
          {[18, 24, 30, 22].map((height, index) => (
            <span key={index} className="w-1 rounded-full bg-current" style={{ height }} />
          ))}
        </span>
      )}

      {tile.mark === "outline" && (
        <span className="-rotate-6 rounded-md border-4 border-current px-2 py-0.5 text-2xl font-black">
          {tile.label}
        </span>
      )}

      {tile.mark === "bag" && (
        <span className="relative rounded-md bg-white/25 px-2 py-1 text-3xl font-black">
          {tile.label}
          <span className="absolute -top-2 left-1/2 h-3 w-5 -translate-x-1/2 rounded-t-full border-2 border-current border-b-0" />
        </span>
      )}

      {tile.mark === "block" && (
        <span className="relative h-8 w-10">
          <span className="absolute left-0 top-2 h-4 w-6 bg-current" />
          <span className="absolute right-0 top-0 h-4 w-6 bg-[#F0B90B]" />
          <span className="absolute bottom-0 right-0 h-4 w-6 bg-[#2F80ED]" />
        </span>
      )}

      {tile.mark === "ball" && (
        <span className="h-9 w-9 rounded-full border-4 border-current opacity-80" />
      )}

      {tile.mark === "dots" && (
        <span className="grid grid-cols-2 gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full bg-current" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#9461FF]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#9461FF]" />
          <span className="h-3.5 w-3.5 rounded-full bg-current" />
        </span>
      )}

      {tile.mark === "flag" && <span className="h-8 w-9 skew-x-[-14deg] rounded-sm bg-current" />}

      {tile.mark === "diamond" && (
        <span className="h-8 w-8 rotate-45 rounded-sm border-4 border-current" />
      )}

      {tile.mark === "hub" && (
        <span className="relative h-9 w-9">
          <span className="absolute left-1 top-1 h-2.5 w-2.5 rounded-full bg-current" />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-current" />
          <span className="absolute bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-current" />
          <span className="absolute left-3 top-3 h-0.5 w-5 rotate-45 bg-current" />
          <span className="absolute left-3 top-5 h-0.5 w-5 -rotate-45 bg-current" />
        </span>
      )}

      {tile.mark === "slack" && (
        <span className="grid grid-cols-2 gap-1">
          <span className="h-3 w-6 rounded-full bg-[#36C5F0]" />
          <span className="h-6 w-3 rounded-full bg-[#2EB67D]" />
          <span className="h-6 w-3 rounded-full bg-[#E01E5A]" />
          <span className="h-3 w-6 rounded-full bg-[#ECB22E]" />
        </span>
      )}

      {tile.mark === "loop" && (
        <span className="h-8 w-8 rounded-full border-4 border-current">
          <span className="block h-full w-full rounded-full border-4 border-current opacity-50" />
        </span>
      )}

      {tile.mark === "pin" && (
        <span className="text-4xl font-black leading-none">{tile.label}</span>
      )}

      {tile.mark === "word" && (
        <span className="px-1 text-xl font-black tracking-[-0.04em]">{tile.label}</span>
      )}
    </div>
  );
}

function LogoMarqueeRow({
  tiles,
  duration,
  delay,
}: {
  tiles: Array<(typeof logoTiles)[number]>;
  duration: string;
  delay: string;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className="brand-api-logo-track flex w-max gap-6"
        style={{
          animation: `brandApiLogoMarquee ${duration} linear ${delay} infinite`,
        }}
      >
        {[...tiles, ...tiles].map((tile, index) => (
          <LogoTile key={`${tile.label}-${tile.mark}-${index}`} tile={tile} />
        ))}
      </div>
    </div>
  );
}

export function BrandApiOneCallSection() {
  return (
    <section className="bg-bg-page px-4 pt-20 pb-6 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="mx-auto max-w-[620px] text-center text-[35px] font-black leading-[1.25] text-text-100 sm:text-[48px]">
          You're{" "}
          <span className="bg-gradient-to-r from-accent-volt to-syntax-blue bg-clip-text text-transparent">
            one API call
          </span>
          <br />
          away from...
        </h2>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-1">
            <div className="p-6 pb-5">
              <p className="mb-4 text-[13px] font-black uppercase text-accent-volt">Logos</p>
              <h3 className="text-2xl font-black text-text-100">Say Hello to Logos</h3>
            </div>

            <div className="relative h-[274px] overflow-hidden px-2 pb-6">
              <div className="flex flex-col gap-4 mt-5">
                {logoRows.map((row, index) => (
                  <LogoMarqueeRow
                    key={index}
                    tiles={row.tiles}
                    duration={row.duration}
                    delay={row.delay}
                  />
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-bg-surface-1 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-bg-surface-1 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg-surface-1 to-transparent" />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-1">
            <div className="p-6 pb-0">
              <p className="mb-4 text-[13px] font-black uppercase text-accent-volt">
                Firmographics
              </p>
              <h3 className="text-2xl font-black text-text-100">The what, when, where and why</h3>
            </div>

            <div className="border-border-subtle bg-bg-page/30 p-6">
              <div className="rounded-lg border border-border-subtle bg-bg-page/35 p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-md bg-[#252A36] text-text-100">
                    <span className="h-8 w-7 skew-x-[-18deg] bg-current" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-text-100">Lucid</h4>
                    <p className="text-sm text-text-70">lucid.co</p>
                  </div>
                </div>

                <p className="mt-7 max-w-[430px] text-[15px] leading-6 text-text-70">
                  Lucid Software is a visual collaboration suite that helps teams see and build the
                  future.
                </p>

                <div className="mt-7 grid gap-5 text-[14px] text-text-40 sm:grid-cols-2">
                  {firmographicItems.map((item) => (
                    <div key={item.value} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
