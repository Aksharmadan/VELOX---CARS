"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--surface)] px-6 py-16 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="font-display text-4xl tracking-[0.18em] accent-text">VELOX</div>
          <p className="caption mt-2">Two worlds. One obsession.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-3">
          {["Supercar", "Apex F1", "Configurator", "Drivers", "Circuits", "Test Drive"].map((l) => (
            <span key={l} className="body text-sm transition-colors hover:text-[var(--white)]" data-cursor="hover">
              {l}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl items-center justify-between border-t border-[var(--border)] pt-6">
        <span className="font-data text-[10px] tracking-[0.2em] text-[var(--neutral)]">
          © {new Date().getFullYear()} VELOX — A CINEMATIC AUTOMOTIVE UNIVERSE
        </span>
        <span className="font-data text-[10px] tracking-[0.2em] text-[var(--neutral)]">LATIN · SWIFT</span>
      </div>
    </footer>
  );
}
