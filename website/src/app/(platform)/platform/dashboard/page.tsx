import moment from "moment-timezone";
import GrafikBatang from "@/components/charts/GrafikBatang";
import { apiGet, sesiPlatform } from "@/lib/backend";
import { formatRupiah } from "@/lib/format";

export const dynamic = "force-dynamic";

interface DataUjiPlatform {
  toko: { total: number; aktif: number; trial: number; suspended: number };
  tagihan: { jumlah: number; total: string };
  mrr: { total: string };
  pendapatan: { periode: string; total: string }[];
  tokoBaru: { dibuatPada: string | null }[];
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export default async function PlatformDashboardPage() {
  await sesiPlatform();
  const data = await apiGet<DataUjiPlatform>("/api/dashboard/platform");
  if (!data) return null;
  // Grafik pendapatan per bulan (invoice PAID, isi 6 bulan terakhir)
  const pendapatanMap = new Map<string, number>();
  for (let i = 5; i >= 0; i--) {
    pendapatanMap.set(moment.tz("Asia/Jakarta").subtract(i, "months").format("YYYY-MM"), 0);
  }
  for (const r of data.pendapatan) {
    if (pendapatanMap.has(r.periode)) {
      pendapatanMap.set(r.periode, (pendapatanMap.get(r.periode) ?? 0) + parseFloat(r.total));
    }
  }
  const grafikPendapatan = Array.from(pendapatanMap.entries()).map(([k, v]) => ({
    label: BULAN[Number(k.slice(5, 7)) - 1],
    nilai: v,
  }));
  // Grafik toko baru per bulan
  const tokoBaruMap = new Map<string, number>();
  for (let i = 5; i >= 0; i--) {
    tokoBaruMap.set(moment.tz("Asia/Jakarta").subtract(i, "months").format("YYYY-MM"), 0);
  }
  for (const t of data.tokoBaru) {
    if (!t.dibuatPada) continue;
    const kunci = moment(t.dibuatPada).tz("Asia/Jakarta").format("YYYY-MM");
    if (tokoBaruMap.has(kunci)) {
      tokoBaruMap.set(kunci, (tokoBaruMap.get(kunci) ?? 0) + 1);
    }
  }
  const grafikTokoBaru = Array.from(tokoBaruMap.entries()).map(([k, v]) => ({
    label: BULAN[Number(k.slice(5, 7)) - 1],
    nilai: v,
  }));
  const stats: { label: string; nilai: string; sub?: string }[] = [
    { label: "Total toko", nilai: String(data.toko.total) },
    { label: "Toko aktif", nilai: String(data.toko.aktif) },
    { label: "Masa trial", nilai: String(data.toko.trial) },
    { label: "Ditangguhkan", nilai: String(data.toko.suspended) },
    {
      label: "Tagihan terbuka",
      nilai: String(data.tagihan.jumlah),
      sub: data.tagihan.jumlah > 0 ? `Total ${formatRupiah(data.tagihan.total)}` : undefined,
    },
    {
      label: "Pendapatan berulang",
      nilai: formatRupiah(data.mrr.total),
      sub: "Dari langganan aktif",
    },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-ink dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-soft dark:text-ink-faint">
          Pantau toko, tagihan, dan langganan.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line dark:border-line-dark dark:bg-line-dark lg:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-surface p-5 dark:bg-surface-dark">
            <p className="text-xs text-ink-soft dark:text-ink-faint">{s.label}</p>
            <p className="mt-1.5 font-heading text-xl font-bold tracking-tight tabular-nums text-ink dark:text-white sm:text-2xl">
              {s.nilai}
            </p>
            {s.sub && <p className="mt-0.5 text-xs text-ink-soft dark:text-ink-faint">{s.sub}</p>}
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <GrafikBatang
          judul="Pendapatan terbayar"
          keterangan="6 bulan terakhir"
          data={grafikPendapatan}
          tipe="rupiah"
          warna="#2563EB"
        />
        <GrafikBatang
          judul="Toko baru"
          keterangan="6 bulan terakhir"
          data={grafikTokoBaru}
          tipe="angka"
          warna="#64748B"
          tinggi={260}
        />
      </div>
    </div>
  );
}
