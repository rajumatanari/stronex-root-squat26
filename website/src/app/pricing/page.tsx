import Link from "next/link";
import FloatingNavbar from "@/components/marketing/FloatingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import CinematicReveal from "@/components/marketing/CinematicReveal";
import ScrollWordReveal from "@/components/marketing/ScrollWordReveal";
import MotionCard from "@/components/marketing/MotionCard";
import { apiGetPublik } from "@/lib/backend";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Harga & Paket Langganan",
  description:
    "Pilih paket langganan STRONEX. Semua paket termasuk trial gratis 14 hari untuk toko, kafe, dan bisnis multi-outlet.",
};

interface PaketPublik {
  id: number;
  kodePaket: string;
  namaPaket: string;
  hargaBulanan: string;
  fitur: string[] | null;
}

function rupiah(nilai: string): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(parseFloat(nilai));
}

const TERMASUK = [
  { icon: "fa-solid fa-store", label: "Multi-outlet dalam satu akun" },
  { icon: "fa-solid fa-user-shield", label: "Hak akses pengguna per peran" },
  { icon: "fa-solid fa-chart-line", label: "Laporan penjualan & keuangan" },
  { icon: "fa-solid fa-cloud", label: "Akses berbasis cloud" },
];

export default async function PricingPage() {
  const paket = (await apiGetPublik<PaketPublik[]>("/api/paket")) ?? [];

  return (
    <div className="stronex-mesh min-h-screen overflow-x-clip">
      <FloatingNavbar />

      <main className="pt-28 sm:pt-32">
        <section className="stronex-container pb-16 pt-6 text-center sm:pb-20">
          <CinematicReveal parallax={12}>
            <span className="stronex-eyebrow">
              <i className="fa-solid fa-tags" aria-hidden="true" />
              Harga
            </span>
            <ScrollWordReveal
              as="h1"
              className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-tight text-ink dark:text-white sm:text-5xl"
            >
              Harga transparan, tanpa kejutan
            </ScrollWordReveal>
            <p className="mx-auto mt-4 max-w-xl text-base text-ink-soft dark:text-slate-300">
              Bayar bulanan per toko. Mulai dengan trial gratis 14 hari — tanpa kartu kredit.
            </p>
          </CinematicReveal>
        </section>

        <section className="stronex-container pb-20">
          {paket.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-line-strong bg-surface p-10 text-center shadow-soft dark:border-line-dark dark:bg-surface-dark">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light">
                <i className="fa-solid fa-box-open text-xl" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-ink dark:text-white">
                Paket belum tersedia
              </h2>
              <p className="mt-2 text-sm text-ink-soft dark:text-slate-400">
                Daftar sekarang untuk memulai trial, atau cek kembali nanti.
              </p>
              <Link
                href="/register"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark"
              >
                Mulai Gratis
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {paket.map((p, i) => {
                const unggulan = p.kodePaket === "PRO";
                return (
                  <MotionCard key={p.id} delay={i * 80} className="h-full">
                    <div
                      className={`relative flex h-full flex-col rounded-2xl border bg-surface p-7 shadow-soft transition-all duration-300 hover:shadow-card dark:bg-surface-dark ${
                        unggulan
                          ? "border-primary/50 shadow-card ring-2 ring-primary/20"
                          : "border-line dark:border-line-dark"
                      }`}
                    >
                      {unggulan && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                          Paling Populer
                        </span>
                      )}
                      <h2 className="font-heading text-lg font-bold text-ink dark:text-white">
                        {p.namaPaket}
                      </h2>
                      <p className="mt-3">
                        <span className="font-heading text-3xl font-extrabold tabular-nums text-primary">
                          {rupiah(p.hargaBulanan)}
                        </span>
                        <span className="text-sm text-ink-soft dark:text-slate-400"> /bulan</span>
                      </p>
                      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                        {(Array.isArray(p.fitur) ? p.fitur : []).map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-ink-soft dark:text-slate-300">
                            <i className="fa-solid fa-circle-check mt-0.5 text-accent" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="/register"
                        className={`mt-7 block rounded-xl py-3 text-center text-sm font-semibold transition ${
                          unggulan
                            ? "bg-primary text-white shadow-sm hover:bg-primary-dark"
                            : "border border-primary/40 text-primary hover:bg-primary-soft dark:hover:bg-primary/10"
                        }`}
                      >
                        Pilih {p.namaPaket}
                      </Link>
                    </div>
                  </MotionCard>
                );
              })}
            </div>
          )}
        </section>

        <section className="stronex-container pb-24">
          <CinematicReveal parallax={8}>
            <div className="rounded-[2rem] border border-line bg-surface p-7 shadow-soft dark:border-line-dark dark:bg-surface-dark sm:p-10">
              <ScrollWordReveal
                as="h2"
                className="text-center font-heading text-xl font-bold text-ink dark:text-white"
              >
                Yang sudah termasuk di setiap paket
              </ScrollWordReveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TERMASUK.map((t) => (
                  <div
                    key={t.label}
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface-muted p-4 dark:border-line-dark dark:bg-white/[0.03]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light">
                      <i className={`${t.icon} text-sm`} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-ink dark:text-slate-200">{t.label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-xs text-ink-faint dark:text-slate-500">
                Rincian fitur tiap paket mengikuti data paket yang aktif di platform.
              </p>
            </div>
          </CinematicReveal>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
