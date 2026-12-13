import Link from "next/link";

interface BrandMarkProps {
  className?: string;
  /** Ukuran sisi mark (px). */
  size?: number;
}

/**
 * Mark STRONEX — kotak gradien dengan monogram "S" geometris dan titik teal.
 * Dipakai berdiri sendiri (favicon, avatar) maupun di dalam wordmark.
 */
export function BrandMark({ className = "", size = 40 }: BrandMarkProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[30%] bg-primary shadow-sm ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        width={size * 0.62}
        height={size * 0.62}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17.2 6.1c-1.5-1.1-3.3-1.6-5-1.3-2.2.4-3.5 2.2-3 3.9.4 1.4 1.8 2.1 3.5 2.5l2.2.6c1.7.5 3 1.4 3 3 0 2.1-2 3.6-4.5 3.6-1.8 0-3.4-.6-4.6-1.9"
          stroke="#fff"
          strokeWidth="2.7"
          strokeLinecap="round"
        />
        <circle cx="17.6" cy="17.4" r="1.7" fill="#BFDBFE" />
      </svg>
    </span>
  );
}

interface StronexLogoProps {
  href?: string;
  showText?: boolean;
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  markClassName?: string;
}

const MARK_SIZE = { sm: 32, md: 38, lg: 46 };
const TEXT_SIZE = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

/**
 * Logo lengkap STRONEX (mark + wordmark). Bila `href` diberikan,
 * seluruh logo menjadi tautan (default ke beranda).
 */
export default function StronexLogo({
  href = "/",
  showText = true,
  subtitle,
  size = "md",
  className = "",
  markClassName = "",
}: StronexLogoProps) {
  const content = (
    <>
      <BrandMark size={MARK_SIZE[size]} className={markClassName} />
      {showText && (
        <span className="flex min-w-0 flex-col leading-none">
          <span
            className={`font-heading font-extrabold tracking-tight text-ink dark:text-white ${TEXT_SIZE[size]}`}
          >
            STRONEX
          </span>
          {subtitle && (
            <span className="mt-1 truncate text-[11px] font-medium tracking-wide text-ink-soft dark:text-slate-400">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </>
  );

  if (!href) {
    return <span className={`inline-flex items-center gap-2.5 ${className}`}>{content}</span>;
  }

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${className}`}
      aria-label="STRONEX — beranda"
    >
      {content}
    </Link>
  );
}
