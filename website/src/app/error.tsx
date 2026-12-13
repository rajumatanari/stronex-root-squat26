"use client";

import GlassButton from "@/components/ui/GlassButton";
import GlassCard from "@/components/ui/GlassCard";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="stronex-mesh flex min-h-[70vh] items-center justify-center px-4 py-16">
      <GlassCard className="w-full max-w-lg p-10 text-center">
        <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-danger/10 text-danger">
          <i className="fa-solid fa-triangle-exclamation text-3xl" aria-hidden="true" />
        </span>
        <h1 className="font-heading text-2xl font-bold text-ink dark:text-white">Ups, terjadi kesalahan!</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
          Ada gangguan saat memuat halaman ini. Coba lagi, dan jika masih berlanjut hubungi tim STRONEX.
        </p>
        {error.digest && <p className="mt-2 font-data text-xs text-ink-faint">Ref: {error.digest}</p>}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <GlassButton ikon="fa-solid fa-rotate-right" onClick={reset}>
            Coba Lagi
          </GlassButton>
          <GlassButton varian="ghost" ikon="fa-solid fa-house" onClick={() => (window.location.href = "/")}>
            Beranda
          </GlassButton>
        </div>
      </GlassCard>
    </div>
  );
}
