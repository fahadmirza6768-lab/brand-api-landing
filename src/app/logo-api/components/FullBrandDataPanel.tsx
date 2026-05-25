import { API_ENDPOINTS } from "@/services/auth.endpoints";
import type { BrandApiData, BrandDetails } from "../types";

function DetailField({ label, value }: { label: string; value?: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-[10px] font-black uppercase tracking-widest text-text-40">
        {label}
      </div>
      <div className="break-words text-sm font-semibold leading-6 text-text-100">
        {value || "Not returned"}
      </div>
    </div>
  );
}

function ColorList({ label, colors }: { label: string; colors: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
        {label}
      </div>
      {colors.length ? (
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <span
              key={`${label}-${color}`}
              className="h-8 w-8 rounded-full border border-border"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      ) : (
        <div className="text-sm text-text-40">Not returned</div>
      )}
    </div>
  );
}

function ChipList({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
        {label}
      </div>
      {values.length ? (
        <div className="flex flex-wrap gap-2">
          {values.map((value) => (
            <span
              key={`${label}-${value}`}
              className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-bold text-text-70"
            >
              {value}
            </span>
          ))}
        </div>
      ) : (
        <div className="text-sm text-text-40">Not returned</div>
      )}
    </div>
  );
}

export function FullBrandDataPanel({
  details,
  rawData,
}: {
  details: BrandDetails;
  rawData: BrandApiData | null;
}) {
  const location = details.company.location;
  const hasLocation = Object.values(location).some(Boolean);

  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-text-100">
              Full Brand Fetch Response
            </h2>
            <p className="mt-3 max-w-[680px] text-sm leading-6 text-text-70">
              Every field below is mapped from the live response schema returned by the endpoint.
            </p>
          </div>
          <span className="rounded-full border border-syntax-blue/20 bg-syntax-blue/10 px-4 py-2 font-mono text-[11px] text-syntax-blue">
            {API_ENDPOINTS.brandPublic.fetch}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <DetailField label="id" value={details.id} />
          <DetailField label="name" value={details.name} />
          <DetailField label="domain" value={details.domain} />
          <DetailField label="urn" value={details.urn} />
          <DetailField label="claimed" value={details.claimed} />
          <DetailField label="isNsfw" value={details.isNsfw} />
          <DetailField label="qualityScore" value={details.qualityScore} />
          <DetailField label="logo" value={details.logo} />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <DetailField label="category.name" value={details.category?.name} />
          <DetailField label="category.slug" value={details.category?.slug} />
          <DetailField label="category.emoji" value={details.category?.emoji} />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <DetailField label="description" value={details.description} />
          <DetailField label="longDescription" value={details.longDescription} />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <ColorList label="colors" colors={details.colors} />
          <ColorList label="brandLogoColors" colors={details.brandLogoColors} />
          <ColorList label="brandColors" colors={details.brandColors} />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <ChipList label="fonts" values={details.fonts} />
          <ChipList
            label="financialIdentifiers.isin"
            values={details.company.financialIdentifiers.isin}
          />
          <ChipList
            label="financialIdentifiers.ticker"
            values={details.company.financialIdentifiers.ticker}
          />
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
              links
            </div>
            {details.links.length ? (
              <div className="grid gap-2">
                {details.links.map((link) => (
                  <a
                    key={`${link.name}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate rounded-lg border border-border bg-muted px-3 py-2 text-sm font-semibold text-text-70 transition-colors hover:text-text-100"
                  >
                    {link.name}: {link.url}
                  </a>
                ))}
              </div>
            ) : (
              <div className="text-sm text-text-40">Not returned</div>
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <DetailField label="company.employees" value={details.company.employees} />
          <DetailField label="company.foundedYear" value={details.company.foundedYear} />
          <DetailField label="company.kind" value={details.company.kind} />
        </div>

        <div className="mt-4 rounded-xl border border-border bg-card p-4">
          <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
            company.location
          </div>
          {hasLocation ? (
            <div className="grid gap-3 md:grid-cols-3">
              <DetailField label="city" value={location.city} />
              <DetailField label="state" value={location.state} />
              <DetailField label="region" value={location.region} />
              <DetailField label="country" value={location.country} />
              <DetailField label="countryCode" value={location.countryCode} />
              <DetailField label="subregion" value={location.subregion} />
            </div>
          ) : (
            <div className="text-sm text-text-40">Not returned</div>
          )}
        </div>

        <div className="mt-4 rounded-xl border border-border bg-card p-4">
          <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
            company.industries
          </div>
          {details.company.industries.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              {details.company.industries.map((industry, index) => (
                <div
                  key={`${industry.slug ?? industry.name ?? index}-${index}`}
                  className="rounded-lg border border-border bg-muted p-4"
                >
                  <div className="text-sm font-black text-text-100">
                    {industry.emoji ? `${industry.emoji} ` : ""}
                    {industry.name || "Unnamed industry"}
                  </div>
                  <div className="mt-2 grid gap-2 text-xs text-text-70">
                    <span>id: {industry.id || "Not returned"}</span>
                    <span>slug: {industry.slug || "Not returned"}</span>
                    <span>score: {industry.score || "Not returned"}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-text-40">Not returned</div>
          )}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
              logos
            </div>
            {details.logos.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {details.logos.map((logo, index) => (
                  <div
                    key={`${logo.url}-${index}`}
                    className="rounded-lg border border-border bg-muted p-3"
                  >
                    <div className="mb-3 flex h-20 items-center justify-center rounded bg-background">
                      <img src={logo.url} alt="" className="max-h-14 max-w-[80%] object-contain" />
                    </div>
                    <div className="space-y-1 text-xs text-text-70">
                      <div className="break-all">url: {logo.url}</div>
                      <div>type: {logo.type || "Not returned"}</div>
                      <div>variant: {logo.variant || "Not returned"}</div>
                      <div>theme: {logo.theme || "Not returned"}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-text-40">Not returned</div>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
              banner & images
            </div>
            {details.banner && (
              <div className="mb-3 overflow-hidden rounded-lg border border-border">
                <img src={details.banner} alt="" className="h-36 w-full object-cover" />
              </div>
            )}
            {details.images.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {details.images.map((image, index) => (
                  <div
                    key={`${image.url}-${index}`}
                    className="overflow-hidden rounded-lg border border-border bg-muted"
                  >
                    <img
                      src={image.url}
                      alt={image.alt ?? ""}
                      className="h-28 w-full object-cover"
                    />
                    <div className="p-3 text-xs text-text-70">
                      <div>{image.alt || "No alt text"}</div>
                      <div className="mt-1 break-all">{image.url}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-text-40">
                {details.banner ? "No images array returned" : "Not returned"}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-background p-4">
          <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-text-40">
            raw response
          </div>
          <pre className="custom-scrollbar max-h-[420px] overflow-auto text-xs leading-6 text-text-70">
            {rawData ? JSON.stringify(rawData, null, 2) : "Search a brand to load response data."}
          </pre>
        </div>
      </div>
    </section>
  );
}
