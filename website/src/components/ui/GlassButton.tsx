import type { ButtonHTMLAttributes, ReactNode } from "react";

type Varian = "primary" | "secondary" | "ghost" | "danger" | "success";

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  varian?: Varian;
  ikon?: string;
  children: ReactNode;
}

const VARIAN: Record<Varian, string> = {
  primary: "bg-primary text-white shadow-sm hover:bg-primary-dark active:scale-[0.98]",
  secondary:
    "bg-primary-soft text-primary hover:bg-primary/15 dark:bg-primary/15 dark:text-primary-light dark:hover:bg-primary/25",
  ghost:
    "border border-line bg-surface text-ink hover:border-primary/40 hover:bg-slate-50 dark:border-line-dark dark:bg-surface-dark dark:text-slate-200 dark:hover:bg-surface-muted/5",
  danger: "bg-danger text-white shadow-sm hover:bg-[#B91C1C] active:scale-[0.98]",
  success: "bg-accent text-white shadow-sm hover:bg-accent-dark active:scale-[0.98]",
};

/** Tombol reusable STRONEX dengan state hover, aktif, dan fokus yang konsisten. */
export default function GlassButton({
  varian = "primary",
  ikon,
  children,
  className = "",
  ...rest
}: GlassButtonProps) {
  return (
    <button
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-app disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-offset-app-dark ${VARIAN[varian]} ${className}`}
      {...rest}
    >
      {ikon && <i className={`${ikon} text-[0.9em]`} aria-hidden="true" />}
      {children}
    </button>
  );
}
