export function BrandApiTestimonialSection() {
  return (
    <section className="bg-bg-page px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-[1160px] text-center">
        <div className="mb-12 text-[28px] font-black tracking-[-0.04em] text-text-100">
          crunchbase
        </div>

        <blockquote className="mx-auto max-w-[1060px] text-[28px] font-black leading-[1.34] tracking-[-0.03em] text-text-100 sm:text-[34px] lg:text-[38px]">
          &quot;Partnering with Brand API has given Crunchbase a unique opportunity to leverage
          their brand database. To say their library has been a game changer would be quite the
          understatement.&quot;
        </blockquote>

        <div className="mx-auto mt-14 h-1 w-8 rounded-full bg-accent-volt" />

        <div className="mt-12 flex flex-col items-center">
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#F2C0A4,#5D6FA7)] text-[18px] font-black text-white">
            J
          </div>
          <div className="mt-5 text-[18px] font-black text-text-100">Jeanie Fang</div>
          <p className="mt-2 text-[16px] text-text-70">
            Director Data Management at <span className="font-black text-text-100">Crunchbase</span>
          </p>
        </div>
      </div>
    </section>
  );
}
