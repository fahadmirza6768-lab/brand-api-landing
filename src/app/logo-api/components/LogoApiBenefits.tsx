import { LOGO_API_BENEFITS } from "../constants/logoApi";

export function LogoApiBenefits() {
  return (
    <section className="border-t border-border py-32">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {LOGO_API_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-[40px] border border-border bg-card p-10 hover:border-syntax-blue/20"
            >
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-syntax-blue/10 text-syntax-blue">
                <benefit.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">{benefit.title}</h3>
              <p className="leading-relaxed text-text-70">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
