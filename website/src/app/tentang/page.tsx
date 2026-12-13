import FloatingNavbar from "@/components/marketing/FloatingNavbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import DetailHero from "@/components/marketing/DetailHero";
import DetailCta from "@/components/marketing/DetailCta";
import ScrollWordReveal from "@/components/marketing/ScrollWordReveal";
import MotionCard from "@/components/marketing/MotionCard";
import SectionIntro from "@/components/marketing/SectionIntro";
import CinematicReveal, { Parallax } from "@/components/marketing/CinematicReveal";
import StronexLogo, { BrandMark } from "@/components/brand/StronexLogo";

export const metadata = {
  title: "Tentang — STRONEX oleh ROOT SQUAD",
  description:
    "Kenali STRONEX, platform POS dan manajemen bisnis untuk toko, kafe, dan multi-outlet. Dibangun oleh ROOT SQUAD untuk operasional yang lebih rapi.",
};

const PRINSIP = [
  {
    icon: "fa-solid fa-bullseye",
    judul: "Mulai dari masalah nyata",
    desc: "Setiap fitur lahir dari kebutuhan operasional toko, bukan dari daftar fitur pesaing.",
  },
  {
    icon: "fa-solid fa-feather",
    judul: "Sederhana untuk dipakai",
    desc: "Alur yang jelas lebih penting daripada banyak tombol. Tim baru bisa langsung bekerja.",
  },
  {
    icon: "fa-solid fa-database",
    judul: "Data yang bisa dipercaya",
    desc: "Satu sumber data untuk semua modul, sehingga laporan selalu konsisten.",
  },
];

const NILAI = [
  {
    icon: "fa-solid fa-feather",
    judul: "Sederhana",
    desc: "Antarmuka yang bersih dan alur yang mudah dipahami oleh tim di lapangan.",
    warna: "bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light",
  },
  {
    icon: "fa-solid fa-magnifying-glass-chart",
    judul: "Jelas",
    desc: "Setiap angka bisa ditelusuri ke transaksinya. Tidak ada laporan yang membingungkan.",
    warna: "bg-accent-soft text-accent-dark dark:bg-accent/10 dark:text-accent",
  },
  {
    icon: "fa-solid fa-gauge-high",
    judul: "Cepat",
    desc: "Transaksi dan pencarian dirancang untuk antrean nyata, bukan demo.",
    warna: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  },
  {
    icon: "fa-solid fa-shield-halved",
    judul: "Terpercaya",
    desc: "Hak akses per peran dan riwayat data menjaga bisnis tetap aman.",
    warna: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300",
  },
];

const PERJALANAN = [
  {
    tahap: "Riset",
    icon: "fa-solid fa-compass-drafting",
    judul: "Dimulai dari masalah nyata",
    desc: "Kami mendengarkan pemilik toko, admin, dan kasir tentang alur kerja yang paling menyita waktu.",
  },
  {
    tahap: "Bangun",
    icon: "fa-solid fa-code",
    judul: "Dibangun bersama pengguna",
    desc: "STRONEX dirancang iteratif bersama pengguna agar setiap modul benar-benar terpakai.",
  },
  {
    tahap: "Tumbuh",
    icon: "fa-solid fa-seedling",
    judul: "Terus berkembang",
    desc: "Dari satu outlet ke banyak cabang, sistem tumbuh tanpa memaksa bisnis berubah total.",
  },
];

export default function TentangPage() {
  return (
    <div className="stronex-mesh min-h-screen overflow-x-clip">
      <FloatingNavbar />

      <main>
        <DetailHero
          ikon="fa-solid fa-people-group"
          eyebrow="Tentang"
          judul={
            <>
              Teknologi yang membantu bisnis <span className="text-primary">bekerja lebih rapi.</span>
            </>
          }
          deskripsi="STRONEX adalah platform POS dan manajemen bisnis untuk toko, kafe, dan multi-outlet. Kami percaya sistem yang baik membuat tim lebih fokus melayani pelanggan."
          aksiUtama={{ label: "Mulai Gratis", href: "/register" }}
          aksiKedua={{ label: "Lihat Fitur", href: "/fitur" }}
          catatan={
            <p className="text-xs font-medium text-ink-soft dark:text-slate-400">
              Dibuat oleh <span className="font-semibold text-ink dark:text-slate-200">ROOT SQUAD</span>{" "}
              — One Platform. Every Transaction.
            </p>
          }
          samping={
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-[2.6rem] bg-primary/[0.06] blur-2xl dark:bg-primary/10"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-7 shadow-lift dark:border-line-dark dark:bg-surface-dark sm:p-8">
                <StronexLogo href="/" size="md" />
                <p className="mt-6 font-heading text-2xl font-extrabold leading-tight tracking-tight text-ink dark:text-white sm:text-[1.7rem]">
                  One Platform.
                  <br />
                  Every Transaction.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                  Satu sistem untuk transaksi, stok, pembelian, dan laporan.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {[
                    { nilai: "1", label: "Platform" },
                    { nilai: "6", label: "Modul inti" },
                    { nilai: "14", label: "Hari trial" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-line/70 bg-surface-muted/60 px-3 py-3 text-center dark:border-line-dark/70 dark:bg-white/[0.03]"
                    >
                      <p className="font-heading text-xl font-extrabold text-primary">{s.nilai}</p>
                      <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-[11px] font-semibold text-primary dark:bg-primary/15 dark:text-primary-light">
                  <i className="fa-solid fa-people-group" aria-hidden="true" />
                  ROOT SQUAD
                </p>
              </div>
            </div>
          }
        />

        <section className="stronex-container py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <SectionIntro
              align="left"
              eyebrow="Misi"
              ikon="fa-solid fa-bullseye"
              judul="Membuat operasional bisnis terasa lebih ringan"
              deskripsi="Banyak bisnis kecil dan menengah masih mengelola transaksi, stok, dan laporan di tempat terpisah. STRONEX menyatukannya agar pemilik bisa fokus bertumbuh."
            />

            <div className="space-y-3">
              {PRINSIP.map((p, i) => (
                <MotionCard key={p.judul} delay={i * 100} className="h-full">
                  <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-soft dark:border-line-dark dark:bg-surface-dark">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light">
                      <i className={`${p.icon} text-sm`} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-ink dark:text-white">
                        {p.judul}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft dark:text-slate-400">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-line/70 bg-surface/50 py-20 sm:py-24 dark:border-line-dark/70 dark:bg-surface-dark/30">
          <div className="stronex-container">
            <SectionIntro
              eyebrow="Nilai"
              ikon="fa-solid fa-heart"
              judul="Nilai yang kami pegang"
              deskripsi="Prinsip sederhana yang membentuk setiap keputusan produk dan pengalaman pengguna STRONEX."
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {NILAI.map((n, i) => (
                <MotionCard key={n.judul} delay={i * 90} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:shadow-card dark:border-line-dark dark:bg-surface-dark">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${n.warna}`}>
                      <i className={`${n.icon} text-base`} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-base font-bold text-ink dark:text-white">
                      {n.judul}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft dark:text-slate-400">
                      {n.desc}
                    </p>
                  </div>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <section className="stronex-container py-20 sm:py-24">
          <SectionIntro
            eyebrow="Perjalanan"
            ikon="fa-solid fa-route"
            judul="Dari riset menuju sistem yang dipakai"
            deskripsi="Kami membangun STRONEX selangkah demi selangkah, selalu bersama pengguna."
          />

          <div className="relative mt-12 grid gap-5 md:grid-cols-3">
            {PERJALANAN.map((p, i) => (
              <MotionCard key={p.tahap} delay={i * 110} className="h-full">
                <div className="relative h-full rounded-2xl border border-line bg-surface p-6 shadow-soft dark:border-line-dark dark:bg-surface-dark sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light">
                      <i className={`${p.icon} text-lg`} aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-faint">
                      {p.tahap}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-ink dark:text-white">
                    {p.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                    {p.desc}
                  </p>
                  {i < PERJALANAN.length - 1 && (
                    <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-primary shadow-soft md:flex dark:border-line-dark dark:bg-surface-dark">
                      <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </MotionCard>
            ))}
          </div>
        </section>

        <section className="stronex-container pb-4">
          <CinematicReveal variant="zoom">
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 shadow-lift dark:border-line-dark dark:bg-surface-dark sm:p-12">
              <Parallax
                speed={22}
                dekoratif
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/[0.06] blur-2xl dark:bg-primary/10"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <span className="stronex-eyebrow">
                    <i className="fa-solid fa-people-group" aria-hidden="true" />
                    Tim
                  </span>
                  <ScrollWordReveal
                    as="h2"
                    className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-ink dark:text-white sm:text-3xl"
                  >
                    Di balik STRONEX ada ROOT SQUAD
                  </ScrollWordReveal>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                    Tim kecil yang percaya bahwa perangkat lunak bisnis harus terasa ringan. Kami merancang,
                    membangun, dan merawat STRONEX agar tetap relevan dengan kebutuhan lapangan.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Produk", "Rekayasa", "Desain", "Dukungan"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line bg-surface-muted px-3 py-1.5 text-[11px] font-semibold text-ink-soft dark:border-line-dark dark:bg-white/5 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] border border-line bg-surface-muted shadow-soft dark:border-line-dark dark:bg-white/[0.03]">
                    <BrandMark size={64} />
                  </div>
                </div>
              </div>
            </div>
          </CinematicReveal>
        </section>

        <DetailCta
          judul="Mari bertumbuh bersama STRONEX"
          deskripsi="Bergabung dengan bisnis yang sudah merapikan transaksi, stok, dan laporan dalam satu platform."
          labelKedua="Lihat Solusi"
          hrefKedua="/solusi"
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
