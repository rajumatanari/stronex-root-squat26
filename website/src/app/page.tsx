import Link from "next/link";
import FloatingNavbar from "@/components/marketing/FloatingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import ShopScene3D from "@/components/marketing/ShopScene3D";
import Reveal from "@/components/marketing/Reveal";
import { apiGetPublik } from "@/lib/backend";
import { envPublik } from "@/config/env";

export const dynamic = "force-dynamic";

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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "STRONEX",
      url: envPublik.NEXT_PUBLIC_SITE_URL,
      logo: "/icon.svg",
      founder: { "@type": "Organization", name: "ROOT SQUAD" },
    },
    {
      "@type": "WebSite",
      name: "STRONEX",
      url: envPublik.NEXT_PUBLIC_SITE_URL,
      inLanguage: "id-ID",
    },
    {
      "@type": "SoftwareApplication",
      name: "STRONEX",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Aplikasi kasir dan manajemen stok untuk toko, kafe, dan bisnis multi-outlet. Penjualan, stok, pembelian, dan laporan dalam satu sistem.",
    },
  ],
};

const FITUR = [
  {
    judul: "Kasir",
    desc: "Cari produk, atur diskon, pilih metode pembayaran, lalu cetak struk.",
  },
  {
    judul: "Produk & stok",
    desc: "Kelola barang, kategori, satuan, dan harga. Stok berkurang otomatis setiap penjualan.",
  },
  {
    judul: "Pembelian",
    desc: "Catat pembelian dari supplier dan stok bertambah tanpa rekap manual.",
  },
  {
    judul: "Laporan",
    desc: "Penjualan, pembelian, laba rugi, dan biaya operasional dalam satu halaman.",
  },
  {
    judul: "Multi-outlet",
    desc: "Satu akun untuk banyak toko. Data tiap outlet terpisah dan tidak tercampur.",
  },
  {
    judul: "Hak akses",
    desc: "Atur menu yang boleh dibuka kasir, admin, dan pemilik.",
  },
];

const PERAN = [
  {
    judul: "Pemilik",
    desc: "Penjualan, laba rugi, dan kondisi stok semua outlet.",
  },
  {
    judul: "Admin",
    desc: "Produk, pembelian, stok, dan pengaturan harian.",
  },
  {
    judul: "Kasir",
    desc: "Penjualan dan cetak struk, tanpa menu pengaturan.",
  },
];

const FAQ = [
  {
    q: "Apakah STRONEX bisa mengelola lebih dari satu toko?",
    a: "Ya. Satu akun bisa menampung banyak outlet. Data tiap toko terpisah, jadi laporan tidak tercampur.",
  },
  {
    q: "Bagaimana cara mencoba STRONEX?",
    a: "Daftar lewat halaman pendaftaran. Akun baru langsung aktif dengan trial 14 hari, tanpa kartu kredit.",
  },
  {
    q: "Apakah transaksi bisa mencetak struk?",
    a: "Setiap transaksi penjualan bisa dicetak sebagai struk. Laporan bisa diunduh sebagai PDF dengan QR verifikasi.",
  },
  {
    q: "Apakah hak akses pengguna bisa diatur?",
    a: "Bisa. Izin diatur per menu, jadi kasir, admin, dan pemilik hanya melihat fitur yang sesuai perannya.",
  },
  {
    q: "Bagaimana pembayaran langganan dilakukan?",
    a: "Paket dan pembayaran dikelola dari halaman Billing di dashboard. Daftar paket mengikuti data yang tersedia di platform.",
  },
];

export default async function LandingPage() {
  const paket = (await apiGetPublik<PaketPublik[]>("/api/paket")) ?? [];

  return (
    <div className="stronex-mesh min-h-screen overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FloatingNavbar />

      <main>
        {/* ============ HERO ============ */}
        <section className="stronex-container grid items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-40">
          <Reveal>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-ink dark:text-white sm:text-5xl lg:text-[3.4rem]">
              Catat penjualan sekali. Stok dan laporan{" "}
              <span className="text-primary">beres sendiri.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft dark:text-slate-300 sm:text-lg">
              Kasir untuk toko, kafe, dan bisnis multi-outlet. Setiap penjualan langsung mengurangi stok,
              menambah omzet, dan muncul di laporan.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
              >
                Mulai gratis
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
              <Link
                href="/#fitur"
                className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 transition hover:text-primary hover:underline dark:text-slate-100"
              >
                Lihat fitur
                <i className="fa-solid fa-arrow-down text-xs text-ink-faint" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 text-xs text-ink-faint dark:text-slate-500">
              Trial 14 hari. Tanpa kartu kredit.
            </p>
          </Reveal>

          <Reveal delay={120} className="relative">
            <ShopScene3D />
          </Reveal>
        </section>

        {/* ============ CONTOH ALUR ============ */}
        <section className="stronex-container pb-16 sm:pb-20">
          <Reveal>
            <h2 className="max-w-xl font-heading text-2xl font-extrabold tracking-tight text-ink dark:text-white sm:text-3xl">
              Satu transaksi, tiga catatan.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft dark:text-slate-400">
              Kasir, stok, dan laporan memakai data yang sama. Tidak ada rekap ulang.
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-line bg-surface shadow-soft dark:border-line-dark dark:bg-surface-dark">
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 dark:border-line-dark">
                <span className="text-xs font-semibold text-ink dark:text-slate-200">Contoh transaksi</span>
                <span className="font-data text-[11px] text-ink-faint">Hari ini, 14.32</span>
              </div>

              <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-line-dark">
                <div className="flex flex-col p-5 sm:p-6">
                  <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                    <span>01 / Kasir</span>
                    <span className="normal-case tracking-normal text-accent-dark dark:text-accent">Dibayar</span>
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink dark:text-slate-200">
                    <li className="flex items-baseline justify-between gap-3">
                      <span>
                        Kopi susu <span className="text-ink-faint">×2</span>
                      </span>
                      <span className="font-data tabular-nums">Rp44.000</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-3">
                      <span>
                        Croissant <span className="text-ink-faint">×1</span>
                      </span>
                      <span className="font-data tabular-nums">Rp17.000</span>
                    </li>
                  </ul>
                  <div className="mt-4 flex items-baseline justify-between border-t border-line pt-3 text-sm font-semibold text-ink dark:border-line-dark dark:text-white">
                    <span>Total</span>
                    <span className="font-data tabular-nums">Rp61.000</span>
                  </div>
                  <p className="mt-auto pt-2 text-xs text-ink-faint">Tunai, kembali Rp39.000.</p>
                </div>

                <div className="flex flex-col p-5 sm:p-6">
                  <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                    <span>02 / Stok</span>
                    <span className="normal-case tracking-normal text-ink-faint">Otomatis</span>
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink dark:text-slate-200">
                    <li className="flex items-baseline justify-between gap-3">
                      <span>Kopi susu</span>
                      <span className="font-data tabular-nums">
                        42 <span className="text-ink-faint">→</span> 40
                      </span>
                    </li>
                    <li className="flex items-baseline justify-between gap-3">
                      <span>Croissant</span>
                      <span className="font-data tabular-nums">
                        18 <span className="text-ink-faint">→</span> 17
                      </span>
                    </li>
                  </ul>
                  <p className="mt-auto pt-4 text-xs text-ink-faint">
                    Stok berkurang saat transaksi disimpan.
                  </p>
                </div>

                <div className="flex flex-col p-5 sm:p-6">
                  <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                    <span>03 / Laporan</span>
                    <span className="normal-case tracking-normal text-ink-faint">Hari ini</span>
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink dark:text-slate-200">
                    <li className="flex items-baseline justify-between gap-3">
                      <span>Omzet</span>
                      <span className="font-data tabular-nums">Rp4.320.000</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-3">
                      <span>Transaksi</span>
                      <span className="font-data tabular-nums">128</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-3">
                      <span>Laba kotor</span>
                      <span className="font-data tabular-nums">Rp1.180.000</span>
                    </li>
                  </ul>
                  <p className="mt-auto pt-4 text-xs text-ink-faint">
                    Angka ilustrasi. Data asli mengikuti toko Anda.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ============ FITUR ============ */}
        <section
          id="fitur"
          className="border-t border-line/80 dark:border-line-dark/80"
        >
          <div className="stronex-container py-16 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink dark:text-white sm:text-4xl">
                  Yang dipakai setiap hari
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                  Enam modul untuk operasional toko. Semuanya berbagi data yang sama.
                </p>
              </div>
              <Link
                href="/fitur"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark dark:hover:text-primary-light"
              >
                Detail fitur
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {FITUR.map((f, i) => (
                <li
                  key={f.judul}
                  className="flex gap-4 border-t border-line py-5 dark:border-line-dark"
                >
                  <span className="font-data pt-0.5 text-xs font-semibold text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-ink dark:text-white">{f.judul}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft dark:text-slate-400">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ PERAN ============ */}
        <section id="solusi" className="border-t border-line/80 dark:border-line-dark/80">
          <div className="stronex-container grid gap-8 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink dark:text-white sm:text-4xl">
                Satu akun, akses sesuai peran
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                Hak akses diatur per menu. Setiap orang melihat layar yang relevan dengan pekerjaannya.
              </p>
              <Link
                href="/solusi"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark dark:hover:text-primary-light"
              >
                Solusi per peran
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>

            <dl className="grid gap-6 sm:grid-cols-3">
              {PERAN.map((p) => (
                <div key={p.judul} className="border-t border-line pt-4 dark:border-line-dark">
                  <dt className="font-heading text-base font-bold text-ink dark:text-white">{p.judul}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-slate-400">{p.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ============ HARGA ============ */}
        <section id="harga" className="border-t border-line/80 dark:border-line-dark/80">
          <div className="stronex-container py-16 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink dark:text-white sm:text-4xl">
                  Harga per toko, per bulan
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                  Bayar bulanan per toko. Semua paket bisa dicoba gratis 14 hari.
                </p>
              </div>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark dark:hover:text-primary-light"
              >
                Bandingkan paket
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>

            {paket.length > 0 ? (
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {paket.map((p) => {
                  const unggulan = p.kodePaket === "PRO";
                  return (
                    <div
                      key={p.id}
                      className={`flex h-full flex-col rounded-xl border bg-surface p-6 dark:bg-surface-dark ${
                        unggulan
                          ? "border-primary/40 ring-1 ring-primary/15"
                          : "border-line dark:border-line-dark"
                      }`}
                    >
                      {unggulan && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                          Paling populer
                        </span>
                      )}
                      <h3 className="mt-1 font-heading text-lg font-bold text-ink dark:text-white">
                        {p.namaPaket}
                      </h3>
                      <p className="mt-3">
                        <span className="font-heading text-3xl font-extrabold tabular-nums text-ink dark:text-white">
                          {rupiah(p.hargaBulanan)}
                        </span>
                        <span className="text-sm text-ink-soft dark:text-slate-400"> /bulan</span>
                      </p>
                      <ul className="mt-6 flex-1 list-disc space-y-2 pl-4 text-sm text-ink-soft marker:text-line-strong dark:text-slate-400">
                        {(Array.isArray(p.fitur) ? p.fitur : []).map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <Link
                        href="/register"
                        className={`mt-7 block rounded-full py-2.5 text-center text-sm font-semibold transition ${
                          unggulan
                            ? "bg-primary text-white hover:bg-primary-dark"
                            : "border border-line text-ink hover:border-primary/40 hover:text-primary dark:border-line-dark dark:text-slate-200"
                        }`}
                      >
                        Mulai dengan {p.namaPaket}
                      </Link>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-8">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark dark:hover:text-primary-light"
                >
                  Lihat paket & harga
                  <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section id="faq" className="border-t border-line/80 dark:border-line-dark/80">
          <div className="stronex-container grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink dark:text-white sm:text-4xl">
                Pertanyaan umum
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                Belum ketemu jawabannya? Coba langsung, gratis 14 hari tanpa kartu kredit.
              </p>
              <Link
                href="/register"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark dark:hover:text-primary-light"
              >
                Mulai gratis
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>

            <div className="border-t border-line dark:border-line-dark">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group border-b border-line py-4 dark:border-line-dark"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink dark:text-slate-100 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <i
                      className="fa-solid fa-plus shrink-0 text-xs text-ink-faint transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CTA AKHIR ============ */}
        <section className="border-t border-line/80 dark:border-line-dark/80">
          <div className="stronex-container flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="max-w-xl font-heading text-3xl font-extrabold tracking-tight text-ink dark:text-white sm:text-4xl">
                Mulai dari transaksi pertama hari ini.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                Buat akun, tambahkan produk, lalu jalankan penjualan. Gratis 14 hari, tanpa kartu kredit.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
              >
                Buat akun gratis
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-1 py-2 text-sm font-semibold text-ink underline-offset-4 transition hover:text-primary hover:underline dark:text-slate-100"
              >
                Lihat harga
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
