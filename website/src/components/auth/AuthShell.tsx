import type { ReactNode } from "react";
import Link from "next/link";
import StronexLogo from "@/components/brand/StronexLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";

interface AuthShellProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Panel kiri versi pengelola platform. */
  variant?: "pos" | "platform";
}

const NILAI_POS = [
  {
    icon: "fa-solid fa-bolt",
    judul: "Kasir cepat & akurat",
    desc: "Transaksi, stok, dan struk berjalan dalam satu alur.",
  },
  {
    icon: "fa-solid fa-chart-line",
    judul: "Laporan langsung terlihat",
    desc: "Pantau penjualan dan laba tanpa menunggu rekap manual.",
  },
  {
    icon: "fa-solid fa-user-shield",
    judul: "Akses sesuai peran",
    desc: "Atur hak kasir, admin, dan pemilik per menu.",
  },
];

const NILAI_PLATFORM = [
  {
    icon: "fa-solid fa-store",
    judul: "Kelola seluruh toko",
    desc: "Pantau status, paket, dan aktivitas setiap tenant.",
  },
  {
    icon: "fa-solid fa-file-invoice-dollar",
    judul: "Verifikasi pembayaran",
    desc: "Tinjau invoice dan rekening dalam satu tempat.",
  },
  {
    icon: "fa-solid fa-clipboard-list",
    judul: "Jejak audit lengkap",
    desc: "Riwayat aktivitas platform tercatat rapi.",
  },
];

/** Kerangka halaman autentikasi STRONEX: panel brand + kartu formulir. */
export default function AuthShell({
  title,
  subtitle,
  eyebrow,
  children,
  footer,
  variant = "pos",
}: AuthShellProps) {
  const nilai = variant === "platform" ? NILAI_PLATFORM : NILAI_POS;
  return (
    <div className="stronex-mesh min-h-screen">
      <ThemeToggle className="fixed right-5 top-5 z-20" />
      <div className="mx-auto grid min-h-screen max-w-6xl lg:grid-cols-[1.05fr_1fr]">
        {/* Panel brand */}
        <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-line/70 p-10 lg:flex xl:p-14 dark:border-line-dark/70">
          <div className="relative">
            <StronexLogo href="/" size="lg" />
          </div>
          <div className="relative my-10">
            <span className="stronex-eyebrow">
              <i className="fa-solid fa-sparkles" aria-hidden="true" />
              {variant === "platform" ? "Panel Pengelola" : "One Platform. Every Transaction."}
            </span>
            <h2 className="mt-5 max-w-sm font-heading text-3xl font-extrabold leading-tight text-ink dark:text-white xl:text-4xl">
              {variant === "platform" ? (
                <>
                  Kendalikan seluruh <span className="text-primary">ekosistem toko</span> dari satu panel.
                </>
              ) : (
                <>
                  Kelola bisnis <span className="text-primary">lebih cerdas</span>, setiap hari.
                </>
              )}
            </h2>
            <ul className="mt-8 space-y-4">
              {nilai.map((n) => (
                <li key={n.judul} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-primary shadow-soft dark:bg-white/10 dark:text-primary-light">
                    <i className={`${n.icon} text-sm`} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink dark:text-slate-100">{n.judul}</p>
                    <p className="mt-0.5 text-sm text-ink-soft dark:text-ink-faint">{n.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex items-center justify-between text-xs text-ink-faint dark:text-ink-soft">
            <span>© {new Date().getFullYear()} STRONEX</span>
            <span className="font-semibold tracking-wide">ROOT SQUAD</span>
          </div>
        </aside>
        {/* Panel formulir */}
        <main className="flex flex-col items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <div className="mb-6 flex justify-center lg:hidden">
              <StronexLogo href="/" size="md" />
            </div>
            <div className="animate__animated animate__fadeInUp rounded-3xl border border-line bg-surface p-7 shadow-lift dark:border-line-dark dark:bg-surface-dark sm:p-8">
              {eyebrow && (
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  {eyebrow}
                </p>
              )}
              <h1 className="font-heading text-2xl font-bold text-ink dark:text-white">{title}</h1>
              <p className="mt-1.5 text-sm text-ink-soft dark:text-ink-faint">{subtitle}</p>
              <div className="mt-6">{children}</div>
            </div>
            {footer && (
              <div className="mt-5 text-center text-sm text-ink-soft dark:text-ink-faint">{footer}</div>
            )}
            <p className="mt-6 text-center text-xs text-ink-faint dark:text-ink-soft">
              <Link href="/" className="font-medium hover:text-primary hover:underline">
                Kembali ke beranda
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
