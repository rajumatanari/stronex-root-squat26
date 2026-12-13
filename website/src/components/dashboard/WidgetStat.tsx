import GlassCard from "@/components/ui/GlassCard";

interface WidgetStatProps {
  icon?: string;
  label: string;
  nilai: string;
  sub?: string;
  warna?: string;
  /** Nomor urut untuk delay animasi berjenjang. */
  urutan?: number;
}

/** Kartu statistik ringkas: label, nilai besar, dan catatan opsional. */
export default function WidgetStat({ label, nilai, sub }: WidgetStatProps) {
  return (
    <GlassCard className="h-full">
      <div className="p-5">
        <p className="text-xs font-medium text-ink-soft dark:text-ink-faint">{label}</p>
        <p className="mt-1.5 font-heading text-2xl font-bold leading-tight tracking-tight tabular-nums text-ink dark:text-white">
          {nilai}
        </p>
        {sub && <p className="mt-1 text-xs text-ink-soft dark:text-ink-faint">{sub}</p>}
      </div>
    </GlassCard>
  );
}
