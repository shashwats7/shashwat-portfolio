export default function Introduction() {
  return (
    <section
      id="introduction"
      className="scroll-mt-24 bg-black px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl">

        <div className="mb-10 text-center">

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-green-400">
            Meet Shash
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            A Quick Introduction.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-400">
            Get to know me, my sales background,
            and what I bring to your team.
          </p>

        </div>

        <div className="relative aspect-video overflow-hidden rounded-3xl border border-green-500/20 bg-white/[0.03] shadow-[0_0_60px_rgba(34,197,94,0.08)]">

          <iframe
            src="https://www.loom.com/embed/49b8f5b094a64edfa617825f97a405de"
            title="Shash - Sales Introduction"
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="fullscreen"
            allowFullScreen
          />

        </div>

      </div>
    </section>
  );
}
