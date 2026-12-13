import Link from "next/link";
import moment from "moment-timezone";
import GrafikTrenPenjualan from "@/components/charts/GrafikTrenPenjualan";
import { apiGet, sesiPos } from "@/lib/backend";
import { formatRupiah } from "@/lib/format";

export const dynamic = "force-dynamic";

// Visual pass adapted with guidance from unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.

interface DataUjiPos {
  jmlBarang: number;
  jmlPengguna: number;
  jualHariIni: { n: number; total: string };
  omzetBulan: { total: string };
  jual12: { tgl: string; total: string }[];
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export default async function DashboardPage() {
  await sesiPos();
  const data = await apiGet<DataUjiPos>("/api/dashboard/pos");
  if (!data) return null;
  const sekarang = moment.tz("Asia/Jakarta");
  // Agregasi penjualan per bulan (12 bulan terakhir)
  const perBulan = new Map<string, number>();
  for (let i = 11; i >= 0; i--) {
    const m = sekarang.clone().subtract(i, "months");
    perBulan.set(m.format("YYYY-MM"), 0);
  }
  for (const row of data.jual12) {
    if (!row.tgl) continue;
    const kunci = moment(row.tgl).tz("Asia/Jakarta").format("YYYY-MM");
    if (perBulan.has(kunci)) {
      perBulan.set(kunci, (perBulan.get(kunci) ?? 0) + parseFloat(row.total));
    }
  }
  const dataGrafik = Array.from(perBulan.entries()).map(([k, v]) => ({
    label: BULAN[Number(k.slice(5, 7)) - 1],
    nilai: v,
  }));
  const tanggal = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(sekarang.toDate());
  const stats: { label: string; nilai: string; detail: string; ikon: string }[] = [
    {
      label: "Total barang",
      nilai: new Intl.NumberFormat("id-ID").format(data.jmlBarang),
      detail: "Barang terdaftar",
      ikon: "fa-solid fa-boxes-stacked",
    },
    {
      label: "Transaksi hari ini",
      nilai: new Intl.NumberFormat("id-ID").format(data.jualHariIni.n),
      detail:
        data.jualHariIni.n > 0
          ? `Nilai ${formatRupiah(data.jualHariIni.total)}`
          : "Belum ada transaksi",
      ikon: "fa-solid fa-receipt",
    },
    {
      label: "Omzet bulan ini",
      nilai: formatRupiah(data.omzetBulan.total),
      detail: "Akumulasi bulan berjalan",
      ikon: "fa-solid fa-chart-line",
    },
    {
      label: "Pengguna toko",
      nilai: new Intl.NumberFormat("id-ID").format(data.jmlPengguna),
      detail: "Akun terdaftar",
      ikon: "fa-solid fa-users",
    },
  ];
  const bulanTeratas = [...dataGrafik].sort((a, b) => b.nilai - a.nilai).slice(0, 3);
  const adaOmzet = bulanTeratas.some((bulan) => bulan.nilai > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-ink-soft dark:text-ink-faint"
          >
            <span>Workspace</span>
            <i className="fa-solid fa-chevron-right text-[9px]" aria-hidden="true" />
            <span className="font-medium text-primary">Dashboard</span>
          </nav>
          <h1 className="mt-3 font-heading text-2xl font-semibold text-ink dark:text-white sm:text-3xl">
            Ringkasan penjualan
          </h1>
          <p className="mt-1 text-sm capitalize text-ink-soft dark:text-ink-faint">{tanggal}</p>
        </div>
        <Link
          href="/pos/penjualan"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
        >
          <i className="fa-solid fa-cash-register text-xs" aria-hidden="true" />
          Buka kasir
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <section
            key={s.label}
            className="rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-line-dark dark:bg-surface-dark"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-ink-soft dark:text-slate-300">{s.label}</p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light">
                <i className={`${s.ikon} text-sm`} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-4 font-heading text-2xl font-semibold tabular-nums text-ink dark:text-white sm:text-[28px]">
              {s.nilai}
            </p>
            <p className="mt-1 text-xs text-ink-soft dark:text-ink-faint">{s.detail}</p>
          </section>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.8fr)]">
        <GrafikTrenPenjualan data={dataGrafik} />

        <section className="rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-line-dark dark:bg-surface-dark sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-heading text-base font-semibold text-ink dark:text-white">
                Performa bulanan
              </h2>
              <p className="mt-1 text-xs text-ink-soft dark:text-ink-faint">
                Omzet tertinggi dalam 12 bulan
              </p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-ink-soft dark:bg-white/5 dark:text-slate-300">
              <i className="fa-solid fa-ranking-star text-sm" aria-hidden="true" />
            </span>
          </div>

          {adaOmzet ? (
            <ol className="mt-6 space-y-2">
              {bulanTeratas.map((bulan, index) => (
                <li
                  key={bulan.label}
                  className="flex items-center gap-3 rounded-xl border border-line/80 px-3 py-3 dark:border-line-dark"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      index === 0
                        ? "bg-primary text-white"
                        : "bg-surface-muted text-ink-soft dark:bg-white/5 dark:text-slate-300"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="flex-1 text-sm font-medium text-ink dark:text-slate-200">{bulan.label}</span>
                  <span className="text-right text-sm font-semibold tabular-nums text-ink dark:text-white">
                    {formatRupiah(String(bulan.nilai))}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <div className="mt-6 rounded-xl bg-surface-muted px-4 py-6 text-center dark:bg-white/5">
              <p className="text-sm font-medium text-ink dark:text-slate-200">Belum ada data omzet</p>
              <p className="mt-1 text-xs text-ink-soft dark:text-ink-faint">
                Data penjualan bulanan akan muncul di sini
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
