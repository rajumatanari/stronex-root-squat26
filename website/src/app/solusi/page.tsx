import FloatingNavbar from "@/components/marketing/FloatingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import DetailHero from "@/components/marketing/DetailHero";
import DetailCta from "@/components/marketing/DetailCta";
import SectionIntro from "@/components/marketing/SectionIntro";
import { Parallax } from "@/components/marketing/CinematicReveal";
import MotionCard from "@/components/marketing/MotionCard";

export const metadata = {
  title: "Solusi — Satu Sistem untuk Setiap Bagian Bisnis",
  description:
    "Solusi STRONEX untuk point of sale, produk & inventori, pembelian & supplier, serta laporan keuangan. Dirancang untuk pemilik, admin, dan kasir.",
};

type JenisPanel = "pos" | "stok" | "pembelian" | "laporan";

interface ModulSolusi {
  slug: string;
  icon: string;
  judul: string;
  desc: string;
  poin: string[];
  penanda: string;
  panel: JenisPanel;
}

const MODUL: ModulSolusi[] = [
  {
    slug: "point-of-sale",
    icon: "fa-solid fa-cash-register",
    judul: "Point of Sale",
    desc: "Alur kasir yang ringkas untuk transaksi harian yang cepat. Kasir bisa fokus melayani pelanggan tanpa tersendat di layar.",
    poin: [
      "Pencarian produk dan kategori yang instan.",
      "Diskon, pajak, dan metode pembayaran fleksibel.",
      "Struk transaksi siap cetak setelah pembayaran.",
      "Riwayat transaksi tersimpan otomatis.",
    ],
    penanda: "Kasir cepat, antrean lebih lancar",
    panel: "pos",
  },
  {
    slug: "produk-inventori",
    icon: "fa-solid fa-boxes-stacked",
    judul: "Produk & Inventori",
    desc: "Satu sumber data untuk semua produk dan pergerakan stok. Tidak ada lagi catatan terpisah antara gudang dan kasir.",
    poin: [
      "Master barang lengkap dengan kategori dan satuan.",
      "Harga jual dan status stok menipis terpantau.",
      "Pergerakan stok mengikuti penjualan dan pembelian.",
      "Pencarian cepat untuk ribuan SKU.",
    ],
    penanda: "Stok selalu selaras dengan transaksi",
    panel: "stok",
  },
  {
    slug: "pembelian-supplier",
    icon: "fa-solid fa-truck-field",
    judul: "Pembelian & Supplier",
    desc: "Kelola pasokan dan catat setiap pembelian dengan jelas. Data supplier dan riwayat pembelian tersimpan dalam satu tempat.",
    poin: [
      "Data supplier yang rapi dan mudah dicari.",
      "Pembelian dan penyetokkan stok dalam satu alur.",
      "Dampak ke stok dan laporan tercatat otomatis.",
      "Riwayat pembelian per supplier.",
    ],
    penanda: "Pasokan barang lebih terkendali",
    panel: "pembelian",
  },
  {
    slug: "laporan-keuangan",
    icon: "fa-solid fa-chart-pie",
    judul: "Laporan & Keuangan",
    desc: "Baca kondisi bisnis dari ringkasan yang mudah dipahami. Semua angka berasal dari transaksi yang sama, sehingga konsisten.",
    poin: [
      "Laporan penjualan dan pembelian per periode.",
      "Laba rugi dan HPP dari data transaksi.",
      "Biaya operasional terkelompok per kategori.",
      "Laporan siap dicetak untuk kebutuhan arsip.",
    ],
    penanda: "Keputusan bisnis berbasis data",
    panel: "laporan",
  },
];

const PERAN = [
  {
    icon: "fa-solid fa-crown",
    judul: "Pemilik",
    desc: "Memantau seluruh bisnis dan mengambil keputusan dari laporan yang ringkas.",
    wewenang: ["Laporan seluruh outlet", "Pengaturan bisnis", "Manajemen pengguna"],
    warna: "bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light",
  },
  {
    icon: "fa-solid fa-user-gear",
    judul: "Admin",
    desc: "Mengelola produk, stok, pembelian, dan transaksi agar operasional berjalan rapi.",
    wewenang: ["Produk & inventori", "Pembelian & supplier", "Transaksi harian"],
    warna: "bg-accent-soft text-accent-dark dark:bg-accent/10 dark:text-accent",
  },
  {
    icon: "fa-solid fa-cash-register",
    judul: "Kasir",
    desc: "Fokus melayani penjualan dan mencetak struk tanpa akses yang tidak diperlukan.",
    wewenang: ["Transaksi penjualan", "Cetak struk", "Cek stok produk"],
    warna: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  },
];

const BARIS_POS = [
  { nama: "Kopi Susu", detail: "2 × Rp 18.000", total: "Rp 36.000" },
  { nama: "Croissant", detail: "1 × Rp 22.000", total: "Rp 22.000" },
  { nama: "Teh Melati", detail: "1 × Rp 20.000", total: "Rp 20.000" },
];

const BARIS_STOK = [
  { nama: "Biji Kopi Arabika", sisa: "24", status: "Aman", warna: "bg-accent-soft text-accent-dark" },
  { nama: "Susu UHT 1L", sisa: "6", status: "Menipis", warna: "bg-amber-100 text-amber-700" },
  { nama: "Gelas 12oz", sisa: "180", status: "Aman", warna: "bg-accent-soft text-accent-dark" },
];

const BARIS_BELI = [
  { supplier: "CV Sumber Kopi", no: "PO-0241", total: "Rp 2.450.000", status: "Diterima", warna: "bg-accent-soft text-accent-dark" },
  { supplier: "PT Susu Segar", no: "PO-0242", total: "Rp 860.000", status: "Diproses", warna: "bg-amber-100 text-amber-700" },
];

function MockPanel({ jenis }: { jenis: JenisPanel }) {
  if (jenis === "pos") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-4 shadow-card dark:border-line-dark dark:bg-surface-dark">
        <div className="flex items-center justify-between border-b border-line pb-3 dark:border-line-dark">
          <span className="text-xs font-semibold text-ink dark:text-white">Kasir — Outlet Utama</span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[9px] font-bold text-accent-dark">
            Terbuka
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {BARIS_POS.map((b) => (
            <div
              key={b.nama}
              className="flex items-center justify-between rounded-lg border border-line/70 px-3 py-2 dark:border-line-dark/70"
            >
              <div>
                <p className="text-xs font-semibold text-ink dark:text-slate-100">{b.nama}</p>
                <p className="text-[10px] text-ink-faint">{b.detail}</p>
              </div>
              <span className="text-xs font-semibold tabular-nums text-ink-soft dark:text-slate-300">
                {b.total}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-surface-muted px-3 py-2.5 dark:bg-white/5">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">Total</span>
          <span className="font-heading text-sm font-bold tabular-nums text-primary">Rp 78.000</span>
        </div>
        <div className="mt-2 rounded-xl bg-primary py-2 text-center text-xs font-semibold text-white">
          Bayar sekarang
        </div>
      </div>
    );
  }

  if (jenis === "stok") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-4 shadow-card dark:border-line-dark dark:bg-surface-dark">
        <div className="flex items-center justify-between border-b border-line pb-3 dark:border-line-dark">
          <span className="text-xs font-semibold text-ink dark:text-white">Produk & Stok</span>
          <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[9px] font-bold text-primary dark:bg-primary/15 dark:text-primary-light">
            3 SKU
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {BARIS_STOK.map((b) => (
            <div
              key={b.nama}
              className="flex items-center justify-between gap-2 rounded-lg border border-line/70 px-3 py-2 dark:border-line-dark/70"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-ink dark:text-slate-100">{b.nama}</p>
                <p className="text-[10px] text-ink-faint">Sisa {b.sisa} unit</p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${b.warna}`}>
                {b.status}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface-muted px-3 py-2.5 text-[10px] text-ink-soft dark:bg-white/5 dark:text-slate-400">
          <i className="fa-solid fa-arrows-rotate text-primary" aria-hidden="true" />
          Stok bergerak otomatis dari transaksi.
        </div>
      </div>
    );
  }

  if (jenis === "pembelian") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-4 shadow-card dark:border-line-dark dark:bg-surface-dark">
        <div className="flex items-center justify-between border-b border-line pb-3 dark:border-line-dark">
          <span className="text-xs font-semibold text-ink dark:text-white">Pembelian Terakhir</span>
          <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[9px] font-bold text-primary dark:bg-primary/15 dark:text-primary-light">
            Bulan ini
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {BARIS_BELI.map((b) => (
            <div
              key={b.no}
              className="rounded-lg border border-line/70 px-3 py-2.5 dark:border-line-dark/70"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-ink dark:text-slate-100">{b.supplier}</p>
                <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${b.warna}`}>
                  {b.status}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[10px] text-ink-faint">
                <span className="font-data">{b.no}</span>
                <span className="font-semibold tabular-nums text-ink-soft dark:text-slate-300">
                  {b.total}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface-muted px-3 py-2.5 text-[10px] text-ink-soft dark:bg-white/5 dark:text-slate-400">
          <i className="fa-solid fa-boxes-packing text-accent" aria-hidden="true" />
          Penyetokkan langsung menambah stok.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-card dark:border-line-dark dark:bg-surface-dark">
      <div className="flex items-center justify-between border-b border-line pb-3 dark:border-line-dark">
        <span className="text-xs font-semibold text-ink dark:text-white">Ringkasan Bulan Ini</span>
        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[9px] font-bold text-accent-dark">
          +12,4%
        </span>
      </div>
      <div className="mt-4 flex items-end gap-1.5">
        {[38, 52, 46, 64, 58, 72, 66, 84, 78, 90].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-primary"
            style={{ height: `${h}px`, opacity: 0.35 + (i / 9) * 0.65 }}
          />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-surface-muted px-3 py-2 dark:bg-white/5">
          <p className="text-[9px] font-semibold uppercase tracking-wide text-ink-faint">Penjualan</p>
          <p className="mt-0.5 font-heading text-sm font-bold tabular-nums text-ink dark:text-white">
            Rp 4,32 jt
          </p>
        </div>
        <div className="rounded-lg bg-surface-muted px-3 py-2 dark:bg-white/5">
          <p className="text-[9px] font-semibold uppercase tracking-wide text-ink-faint">Laba</p>
          <p className="mt-0.5 font-heading text-sm font-bold tabular-nums text-accent-dark dark:text-accent">
            Rp 1,18 jt
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SolusiPage() {
  return (
    <div className="stronex-mesh min-h-screen overflow-x-clip">
      <FloatingNavbar />

      <main>
        <DetailHero
          ikon="fa-solid fa-compass"
          eyebrow="Solusi"
          judul={
            <>
              Satu sistem untuk <span className="text-primary">setiap bagian bisnis.</span>
            </>
          }
          deskripsi="Dari kasir sampai laporan keuangan, modul STRONEX saling terhubung sehingga setiap tim bekerja dengan data yang sama — tanpa saling menunggu rekap."
          aksiUtama={{ label: "Mulai Gratis", href: "/register" }}
          aksiKedua={{ label: "Jelajahi Fitur", href: "/fitur" }}
          catatan={
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-ink-soft dark:text-slate-400 lg:justify-start">
              {["Pemilik", "Admin", "Kasir"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <i className="fa-solid fa-circle-check text-accent" aria-hidden="true" />
                  Peran {t}
                </li>
              ))}
            </ul>
          }
          samping={
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-[2.6rem] bg-accent/[0.06] blur-2xl dark:bg-accent/10"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-lift dark:border-line-dark dark:bg-surface-dark sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                    Peran pengguna
                  </span>
                  <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-bold text-primary dark:bg-primary/15 dark:text-primary-light">
                    3 peran
                  </span>
                </div>
                <div className="mt-5 space-y-2.5">
                  {PERAN.map((p) => (
                    <div
                      key={p.judul}
                      className="flex items-center gap-3 rounded-xl border border-line/70 bg-surface-muted/50 p-3 dark:border-line-dark/70 dark:bg-white/[0.03]"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${p.warna}`}
                      >
                        <i className={`${p.icon} text-xs`} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-ink dark:text-white">{p.judul}</p>
                        <p className="truncate text-[10px] text-ink-soft dark:text-slate-400">
                          {p.wewenang[0]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-start gap-2 rounded-xl bg-surface-muted p-3 text-xs leading-relaxed text-ink-soft dark:bg-white/5 dark:text-slate-400">
                  <i className="fa-solid fa-user-shield mt-0.5 text-primary" aria-hidden="true" />
                  Setiap peran hanya melihat menu dan data yang relevan.
                </div>
              </div>
            </div>
          }
        />

        <section className="stronex-container py-16 sm:py-20">
          <SectionIntro
            eyebrow="Modul"
            ikon="fa-solid fa-diagram-project"
            judul="Empat modul, satu alur kerja"
            deskripsi="Pilih modul yang dibutuhkan sekarang, lalu kembangkan tanpa mengganti sistem saat bisnis bertumbuh."
          />

          <div className="mt-12 space-y-6 lg:space-y-8">
            {MODUL.map((m, i) => (
              <MotionCard key={m.slug} className="h-full">
                <article
                  id={m.slug}
                  className="grid overflow-hidden rounded-[2rem] border border-line bg-surface shadow-soft dark:border-line-dark dark:bg-surface-dark lg:grid-cols-2"
                >
                  <div className={`p-7 sm:p-9 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
                        <i className={`${m.icon} text-lg`} aria-hidden="true" />
                      </span>
                      <span className="font-heading text-2xl font-extrabold text-primary/15 dark:text-white/10">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold text-ink dark:text-white sm:text-2xl">
                      {m.judul}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                      {m.desc}
                    </p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {m.poin.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft dark:text-slate-400"
                        >
                          <i className="fa-solid fa-circle-check mt-0.5 text-accent" aria-hidden="true" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-[11px] font-semibold text-primary dark:bg-primary/15 dark:text-primary-light">
                      <i className="fa-solid fa-bolt" aria-hidden="true" />
                      {m.penanda}
                    </p>
                  </div>

                  <div
                    className={`relative flex items-center border-t border-line bg-surface-muted/60 p-7 dark:border-line-dark dark:bg-surface-darkmuted sm:p-9 lg:border-t-0 ${
                      i % 2 === 1 ? "lg:order-1 lg:border-r" : "lg:border-l"
                    }`}
                  >
                    <Parallax speed={i % 2 === 0 ? 14 : -14} className="w-full">
                      <div className="mx-auto max-w-md">
                        <MockPanel jenis={m.panel} />
                      </div>
                    </Parallax>
                  </div>
                </article>
              </MotionCard>
            ))}
          </div>
        </section>

        <section className="border-y border-line/70 bg-surface/50 py-20 sm:py-24 dark:border-line-dark/70 dark:bg-surface-dark/30">
          <div className="stronex-container">
            <SectionIntro
              eyebrow="Peran"
              ikon="fa-solid fa-users-gear"
              judul="Tim bekerja sesuai perannya"
              deskripsi="Hak akses diatur per menu, sehingga setiap orang fokus pada tugasnya tanpa mengorbankan keamanan data."
            />

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {PERAN.map((p, i) => (
                <MotionCard key={p.judul} delay={i * 100} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:shadow-card dark:border-line-dark dark:bg-surface-dark sm:p-7">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${p.warna}`}
                    >
                      <i className={`${p.icon} text-lg`} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-ink dark:text-white">
                      {p.judul}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                      {p.desc}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {p.wewenang.map((w) => (
                        <li
                          key={w}
                          className="flex items-start gap-2 text-xs text-ink-soft dark:text-slate-400"
                        >
                          <i className="fa-solid fa-circle-check mt-0.5 text-accent" aria-hidden="true" />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <DetailCta
          judul="Solusi yang mengikuti cara bisnis Anda bekerja"
          deskripsi="Mulai dari satu outlet, lalu tumbuh tanpa mengganti sistem. Coba seluruh modul gratis selama 14 hari."
          labelKedua="Lihat Fitur"
          hrefKedua="/fitur"
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
