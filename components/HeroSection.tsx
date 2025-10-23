import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden hero-gradient">
      {/* Decorative backdrop word */}
      <div className="pointer-events-none absolute inset-0 select-none opacity-10" aria-hidden>
        <div className="container-section h-full">
          <div className="absolute left-0 top-20 text-[10rem] font-bold leading-none text-white/60 md:text-[18rem]" style={{ fontFamily: 'var(--font-playfair)'}}>
            Loop
          </div>
        </div>
      </div>

      <div className="container-section relative">
        <div className="grid gap-10 py-28 sm:py-32 md:grid-cols-2 md:gap-8">
          {/* Left copy */}
          <div className="relative z-10 text-white">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl" style={{ fontFamily: 'var(--font-playfair)'}}>
              Money. Habits. Chaos. Let’s Fix That
            </h1>
            <p className="mt-5 max-w-xl text-base/7 text-white/90 sm:text-lg">
              You set the goals. Our AI builds your new bill plan — fast, fair, and even fun.
            </p>

            {/* Pills */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {[
                "AI Budget Coach",
                "Cool Money Check-ins",
                "Shared Funds",
                "Savers & Solo Plans",
                "Healthy Habits",
                "Cash Flow",
              ].map((label) => (
                <li key={label} className="pill">{label}</li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-rose-700 shadow hover:bg-rose-50">
                Start your Plan
              </Link>
              <Link href="#" className="rounded-full px-5 py-3 text-sm text-white/90 ring-1 ring-white/30 hover:bg-white/10">
                Take a tour
              </Link>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative z-0">
            <div className="absolute -left-6 top-24 hidden -rotate-6 md:block">
              {/* Floating tags near the image */}
              <div className="pill mb-2">Healthy Habits</div>
              <div className="pill">Shared Plans</div>
            </div>
            <div className="relative mx-auto max-w-md">
              <Image
                src="https://images.unsplash.com/photo-1614729944743-691637b019bd?q=80&w=1080&auto=format&fit=crop"
                alt="Happy couple in colorful outfits"
                width={720}
                height={900}
                priority
                className="relative z-10 h-auto w-full rounded-2xl object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* gradient bleed bottom */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}
