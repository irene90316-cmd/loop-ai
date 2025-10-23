export function SmartStartSection() {
  return (
    <section className="relative bg-zinc-50 py-16 sm:py-24">
      <div className="container-section grid items-center gap-12 md:grid-cols-2">
        {/* Copy column */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-rose-700/90">What it feels like</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl" style={{ fontFamily: 'var(--font-playfair)'}}>
            Start Fresh. Start Smart.
          </h2>
          <p className="mt-4 max-w-xl text-zinc-600">
            Share your goals. Our AI turns them into a clear, fair plan — in just minutes.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a className="rounded-full px-5 py-2 text-sm ring-1 ring-zinc-900/10 hover:bg-zinc-100" href="#">See a 30-sec demo</a>
            <a className="rounded-full bg-rose-600 px-5 py-2 text-sm font-medium text-white hover:bg-rose-500" href="#">Start your Plan</a>
          </div>
        </div>

        {/* Phone preview */}
        <div className="relative">
          <div className="device-frame mx-auto w-[320px] p-4 sm:w-[360px]">
            <div className="device-notch" />
            <div className="mt-8 space-y-3">
              {/* Incoming */}
              <div className="max-w-[80%] rounded-2xl bg-zinc-100 p-3 text-sm text-zinc-800">Hi Loop! You’ve saved €240 in 3 months. Want a treat?</div>
              <div className="ml-auto max-w-[80%] rounded-2xl bg-rose-600 p-3 text-sm text-white">I’m trying, okay?</div>
              <div className="max-w-[80%] rounded-2xl bg-zinc-100 p-3 text-sm text-zinc-800">Trying? You deserve a little boost — a treat that fits your budget.</div>
              <div className="ml-auto max-w-[80%] rounded-2xl bg-rose-600 p-3 text-sm text-white">Where do we start?</div>
              <div className="max-w-[80%] rounded-2xl bg-zinc-100 p-3 text-sm text-zinc-800">Alright. Let’s plan your summer trip. Here’s what’s coming your way now…</div>
            </div>
            <div className="mt-5 flex items-center justify-between text-xs text-zinc-500">
              <button className="rounded-full px-3 py-1 ring-1 ring-zinc-300">Add to Plan</button>
              <button className="rounded-full px-3 py-1 ring-1 ring-zinc-300">View Treats</button>
            </div>
            <div className="pointer-events-none absolute -left-10 top-4 hidden rotate-[-6deg] text-5xl text-rose-600/20 sm:block" style={{ fontFamily: 'var(--font-playfair)'}}>
              Loop
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
