import Link from "next/link";
import StronexLogo from "@/components/brand/StronexLogo";

export const metadata = { title: "404 — Halaman Tidak Ditemukan" };

export default function NotFound() {
  return (
    <div className="stronex-mesh flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <StronexLogo href="/" size="md" className="mb-10" />
      <div className="w-full max-w-lg rounded-[2rem] border border-line bg-surface p-10 text-center shadow-lift dark:border-line-dark dark:bg-surface-dark">
        <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-white shadow-sm">
          <i className="fa-solid fa-map-signs text-3xl" aria-hidden="true" />
        </span>
        <h1 className="font-heading text-6xl font-extrabold tracking-tight text-primary">404</h1>
        <h2 className="mt-2 font-heading text-xl font-semibold text-ink dark:text-white">
          Halaman tidak ditemukan
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
          Sepertinya halaman yang kamu cari sudah dipindahkan, dihapus, atau alamatnya salah ketik.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/pos/dashboard"
            className="w-full rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark sm:w-auto"
          >
            <i className="fa-solid fa-gauge-high mr-2" aria-hidden="true" />
            Ke Dashboard
          </Link>
          <Link
            href="/"
            className="w-full rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink shadow-soft transition hover:border-primary/40 hover:text-primary dark:border-line-dark dark:bg-surface-dark dark:text-slate-200 sm:w-auto"
          >
            <i className="fa-solid fa-house mr-2" aria-hidden="true" />
            Beranda
          </Link>
        </div>
      </div>
      <p className="mt-8 text-xs text-ink-faint dark:text-slate-500">STRONEX · ROOT SQUAD</p>
    </div>
  );
}
