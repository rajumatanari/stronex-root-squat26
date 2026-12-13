import Link from "next/link";
import FloatingNavbar from "@/components/marketing/FloatingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import DetailHero from "@/components/marketing/DetailHero";
import DetailCta from "@/components/marketing/DetailCta";
import SectionIntro from "@/components/marketing/SectionIntro";
import MotionCard from "@/components/marketing/MotionCard";

export const metadata = {
  title: "Fitur — Semua yang Dibutuhkan Operasional Harian",
  description:
    "Jelajahi fitur STRONEX: multi-outlet, kasir cepat, produk & stok, pembelian, laporan keuangan, dan hak akses per peran dalam satu platform POS.",
};

const MODUL = [
  {
    slug: "multi-outlet",
    icon: "fa-solid fa-store",
    judul: "Multi-Outlet",
    desc: "Kelola banyak toko dari satu akun. Setiap outlet memiliki data yang terpisah, sehingga laporan dan stok tetap akurat tanpa saling bercampur.",
    poin: [
      "Data setiap outlet terisolasi otomatis dan tetap rapi.",
      "Berpindah outlet tanpa logout atau membuka akun lain.",
      "Ringkasan performa seluruh cabang dalam satu dasbor.",
    ],
    penanda: "Untuk bisnis yang sedang bertumbuh",
  },
  {
    slug: "kasir-cepat",
    icon: "fa-solid fa-cart-shopping",
    judul: "Kasir Cepat",
    desc: "Alur transaksi yang ringkas untuk antrean panjang. Cari produk, atur diskon, terima pembayaran, lalu cetak struk dalam satu alur.",
    poin: [
      "Pencarian produk instan dengan kategori dan satuan.",
      "Diskon, pajak, dan metode pembayaran yang fleksibel.",
      "Struk transaksi tercetak rapi untuk pelanggan.",
    ],
    penanda: "Transaksi harian tanpa langkah berulang",
  },
  {
    slug: "produk-stok",
    icon: "fa-solid fa-boxes-stacked",
    judul: "Produk & Stok",
    desc: "Satu sumber data untuk semua barang. Stok bergerak mengikuti transaksi sehingga catatan fisik dan sistem selalu selaras.",
    poin: [
      "Master barang lengkap dengan kategori dan satuan.",
      "Harga jual dan status stok menipis terpantau.",
      "Pergerakan stok otomatis dari penjualan dan pembelian.",
    ],
    penanda: "Stok akurat tanpa rekap manual",
  },
  {
    slug: "pembelian",
    icon: "fa-solid fa-truck-ramp-box",
    judul: "Pembelian",
    desc: "Catat pembelian dan penyetokkan stok dari supplier dengan jelas. Setiap pembelian langsung memperbarui jumlah stok yang tersedia.",
    poin: [
      "Data supplier tersimpan rapi dan mudah dicari.",
      "Pembelian dan penyetokkan dalam satu alur.",
      "Dampak ke stok dan laporan tercatat otomatis.",
    ],
    penanda: "Pasokan barang lebih terkendali",
  },
  {
    slug: "laporan-keuangan",
    icon: "fa-solid fa-chart-line",
    judul: "Laporan Keuangan",
    desc: "Baca kondisi bisnis dari ringkasan yang mudah dipahami. Penjualan, pembelian, laba rugi, dan biaya operasional ada dalam satu tempat.",
    poin: [
      "Laporan penjualan dan pembelian per periode.",
      "Laba rugi dan HPP dihitung dari data transaksi.",
      "Biaya operasional terkelompok per kategori.",
    ],
    penanda: "Keputusan bisnis berbasis data",
  },
  {
    slug: "hak-akses",
    icon: "fa-solid fa-user-shield",
    judul: "Hak Akses per Peran",
    desc: "Atur izin akses berdasarkan peran. Kasir, admin, dan pemilik hanya melihat menu serta data yang memang dibutuhkan.",
    poin: [
      "Peran pengguna dengan izin per menu.",
      "Pemisahan tugas antara kasir, admin, dan pemilik.",
      "Data sensitif tetap terkendali di tangan yang tepat.",
    ],
    penanda: "Keamanan tanpa mempersulit tim",
  },
];

const ALUR = [
  {
    no: "01",
    icon: "fa-solid fa-receipt",
    judul: "Catat transaksi",
    desc: "Kasir memproses penjualan lewat alur cepat. Produk, diskon, dan pembayaran tercatat dalam satu langkah.",
  },
  {
    no: "02",
    icon: "fa-solid fa-boxes-packing",
    judul: "Stok menyesuaikan",
    desc: "Setiap transaksi langsung menggerakkan stok. Tidak ada lagi rekap manual yang rawan selisih.",
  },
  {
    no: "03",
    icon: "fa-solid fa-chart-simple",
    judul: "Laporan siap dibaca",
    desc: "Ringkasan penjualan, pembelian, dan laba rugi tersedia otomatis untuk pemilik dan admin.",
  },
];

const FONDASI = [
  {
    icon: "fa-solid fa-arrows-rotate",
    judul: "Data tersinkron",
    desc: "Semua modul membaca data yang sama, sehingga tidak ada entri ganda.",
  },
  {
    icon: "fa-solid fa-clock-rotate-left",
    judul: "Riwayat & audit",
    desc: "Perubahan transaksi dan stok tercatat agar mudah ditelusuri kembali.",
  },
  {
    icon: "fa-solid fa-lock",
    judul: "Akses terkendali",
    desc: "Izin per peran menjaga data bisnis tetap aman dan teratur.",
  },
];

export default function FiturPage() {
  return (
    <div className="stronex-mesh min-h-screen overflow-x-clip">
      <FloatingNavbar />

      <main>
        <DetailHero
          ikon="fa-solid fa-layer-group"
          eyebrow="Fitur"
          judul={
            <>
              Semua yang dibutuhkan operasional harian,{" "}
              <span className="text-primary">dalam satu sistem.</span>
            </>
          }
          deskripsi="Dari kasir sampai laporan keuangan, setiap modul STRONEX dirancang untuk saling terhubung — tanpa entri data berulang dan tanpa alat tambahan."
          aksiUtama={{ label: "Mulai Gratis", href: "/register" }}
          aksiKedua={{ label: "Lihat Solusi", href: "/solusi" }}
          catatan={
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-ink-soft dark:text-slate-400 lg:justify-start">
              {["Multi-outlet", "Hak akses per peran", "Berbasis cloud"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <i className="fa-solid fa-circle-check text-accent" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          }
          samping={
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-[2.6rem] bg-primary/[0.06] blur-2xl dark:bg-primary/10"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-lift dark:border-line-dark dark:bg-surface-dark sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                    Modul inti
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-bold text-accent-dark">
                    6 fitur
                  </span>
                </div>
                <ul className="mt-5 space-y-2">
                  {MODUL.map((m, i) => (
                    <li key={m.slug}>
                      <Link
                        href={`#${m.slug}`}
                        className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-surface-muted dark:hover:border-line-dark dark:hover:bg-white/5"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-white dark:bg-primary/15 dark:text-primary-light">
                          <i className={`${m.icon} text-xs`} aria-hidden="true" />
                        </span>
                        <span className="flex-1 text-sm font-semibold text-ink dark:text-slate-100">
                          {m.judul}
                        </span>
                        <span className="font-data text-[10px] font-semibold text-ink-faint">
                          0{i + 1}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-start gap-2 rounded-xl bg-surface-muted p-3 text-xs leading-relaxed text-ink-soft dark:bg-white/5 dark:text-slate-400">
                  <i className="fa-solid fa-arrows-down-to-line mt-0.5 text-primary" aria-hidden="true" />
                  Klik modul untuk melompat ke detailnya di halaman ini.
                </div>
              </div>
            </div>
          }
        />

        <section className="stronex-container py-16 sm:py-20">
          <SectionIntro
            eyebrow="Modul"
            ikon="fa-solid fa-cubes"
            judul="Enam fitur yang saling terhubung"
            deskripsi="Setiap fitur bekerja di atas data yang sama. Aktifkan sesuai kebutuhan bisnis Anda dan biarkan alurnya berjalan."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {MODUL.map((m, i) => (
              <MotionCard key={m.slug} delay={(i % 3) * 90} className="h-full">
                <article
                  id={m.slug}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:border-primary/30 hover:shadow-card dark:border-line-dark dark:bg-surface-dark sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-sm transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                      <i className={`${m.icon} text-lg`} aria-hidden="true" />
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-primary/15 dark:text-white/10">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-ink dark:text-white">
                    {m.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                    {m.desc}
                  </p>
                  <ul className="mt-4 flex-1 space-y-2">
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
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-[11px] font-semibold text-primary dark:bg-primary/15 dark:text-primary-light">
                    <i className="fa-solid fa-bolt" aria-hidden="true" />
                    {m.penanda}
                  </p>
                </article>
              </MotionCard>
            ))}
          </div>
        </section>

        <section className="border-y border-line/70 bg-surface/50 py-20 sm:py-24 dark:border-line-dark/70 dark:bg-surface-dark/30">
          <div className="stronex-container">
            <SectionIntro
              eyebrow="Alur Kerja"
              ikon="fa-solid fa-diagram-project"
              judul="Transaksi → stok → laporan"
              deskripsi="Satu alur yang saling terhubung, tanpa entri data berulang di setiap langkah."
            />

            <div className="relative mt-12 grid gap-5 md:grid-cols-3">
              {ALUR.map((a, i) => (
                <MotionCard key={a.no} delay={i * 110} className="h-full">
                  <div className="relative h-full rounded-2xl border border-line bg-surface p-6 shadow-soft dark:border-line-dark dark:bg-surface-dark sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light">
                        <i className={`${a.icon} text-lg`} aria-hidden="true" />
                      </span>
                      <span className="font-heading text-3xl font-extrabold text-primary/15 dark:text-white/10">
                        {a.no}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-ink dark:text-white">
                      {a.judul}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                      {a.desc}
                    </p>
                    {i < ALUR.length - 1 && (
                      <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-primary shadow-soft md:flex dark:border-line-dark dark:bg-surface-dark">
                        <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <section className="stronex-container py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <SectionIntro
              align="left"
              eyebrow="Fondasi"
              ikon="fa-solid fa-shield-halved"
              judul="Fondasi yang sama di setiap modul"
              deskripsi="Fitur boleh berbeda, tetapi data, riwayat, dan keamanan selalu konsisten di seluruh sistem."
            />

            <div className="grid gap-5 sm:grid-cols-3">
              {FONDASI.map((f, i) => (
                <MotionCard key={f.judul} delay={i * 90} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-surface p-5 shadow-soft dark:border-line-dark dark:bg-surface-dark">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-dark dark:bg-accent/10 dark:text-accent">
                      <i className={`${f.icon} text-sm`} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-sm font-bold text-ink dark:text-white">
                      {f.judul}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft dark:text-slate-400">
                      {f.desc}
                    </p>
                  </div>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <DetailCta
          judul="Fitur lengkap, tanpa alat tambahan"
          deskripsi="Coba seluruh modul STRONEX selama 14 hari. Tanpa kartu kredit, tanpa komitmen."
          labelKedua="Lihat Solusi"
          hrefKedua="/solusi"
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
