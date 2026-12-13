"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import MetisMenu from "metismenujs";
import StronexLogo from "@/components/brand/StronexLogo";

interface MenuAnak {
  kode: string;
  label: string;
  ikon: string;
  url: string;
}

interface MenuGrup {
  kode: string;
  label: string;
  ikon: string;
  anak: MenuAnak[];
}

interface SidebarProps {
  namaLengkap: string;
}

const GRUP: MenuGrup[] = [
  {
    kode: "kelola-saas",
    label: "Manajemen Toko",
    ikon: "fa-solid fa-store",
    anak: [
      { kode: "toko", label: "Daftar Toko", ikon: "fa-solid fa-store", url: "/platform/toko" },
      { kode: "paket", label: "Paket Langganan", ikon: "fa-solid fa-box-open", url: "/platform/paket" },
    ],
  },
  {
    kode: "pembayaran",
    label: "Pembayaran",
    ikon: "fa-solid fa-money-check-dollar",
    anak: [
      {
        kode: "invoice",
        label: "Invoice & Verifikasi",
        ikon: "fa-solid fa-file-invoice-dollar",
        url: "/platform/invoice",
      },
      {
        kode: "rekening",
        label: "Rekening",
        ikon: "fa-solid fa-building-columns",
        url: "/platform/rekening",
      },
    ],
  },
  {
    kode: "sistem",
    label: "Riwayat & Log",
    ikon: "fa-solid fa-clock-rotate-left",
    anak: [{ kode: "log", label: "Log Aktivitas", ikon: "fa-solid fa-clipboard-list", url: "/platform/log" }],
  },
];

function inisial(nama: string): string {
  return nama
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Sidebar panel pengelola platform — MetisMenuJS untuk akordeon.
 * Drawer mobile selalu mounted dan digeser dengan transform.
 */
export default function Sidebar({ namaLengkap }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [terbuka, setTerbuka] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const listRef = useRef<HTMLUListElement | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const ikut = () => setIsDesktop(mq.matches);
    ikut();
    mq.addEventListener("change", ikut);
    return () => mq.removeEventListener("change", ikut);
  }, []);
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const mm = new MetisMenu(el, { toggle: true });
    return () => mm.dispose();
  }, []);
  useEffect(() => {
    setTerbuka(false);
  }, [pathname]);
  useEffect(() => {
    if (!terbuka) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setTerbuka(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [terbuka]);
  async function logout() {
    const { confirmAksi } = await import("@/components/ui/swal");
    if (!(await confirmAksi("Keluar dari panel pengelola?", undefined, "Ya, Keluar"))) return;
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/masuk-pengelola");
    router.refresh();
  }
  function linkAnak(c: MenuAnak): string {
    const aktif = pathname === c.url || pathname.startsWith(`${c.url}/`);
    const dasar =
      "flex cursor-pointer items-center gap-3 px-3.5 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2";
    return aktif
      ? `${dasar} nav-terhubung font-semibold text-primary focus-visible:ring-primary/40 dark:text-primary-light`
      : `${dasar} rounded-xl text-ink-soft hover:bg-primary-soft hover:text-primary focus-visible:ring-primary/30 dark:text-slate-300 dark:hover:bg-surface-muted/10 dark:hover:text-white`;
  }
  return (
    <>
      <button
        type="button"
        onClick={() => setTerbuka(true)}
        aria-label="Buka menu sidebar"
        aria-controls="platform-drawer-menu"
        className="fixed left-4 top-3.5 z-[96] flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-ink shadow-soft transition hover:border-primary/40 hover:text-primary lg:hidden dark:border-line-dark dark:bg-surface-dark dark:text-slate-200"
      >
        <i className="fa-solid fa-bars" aria-hidden="true" />
      </button>
      <div
        aria-hidden="true"
        onClick={() => setTerbuka(false)}
        className={`fixed inset-0 z-[97] bg-[#0b1020]/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          terbuka ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        id="platform-drawer-menu"
        aria-hidden={!terbuka && !isDesktop}
        inert={!terbuka && !isDesktop}
        className={`fixed inset-y-0 left-0 z-[98] flex w-72 transform-gpu flex-col bg-surface shadow-2xl transition-[transform] duration-300 ease-out lg:translate-x-0 lg:shadow-none dark:bg-surface-dark ${
          terbuka ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-5 dark:border-line-dark">
          <StronexLogo href="/platform/dashboard" subtitle="Panel Pengelola" size="sm" />
          <button
            type="button"
            onClick={() => setTerbuka(false)}
            aria-label="Tutup menu sidebar"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-ink-soft transition hover:bg-slate-100 lg:hidden dark:text-ink-faint dark:hover:bg-surface-muted/10"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary dark:bg-primary/15 dark:text-primary-light">
            <i className="fa-solid fa-shield-halved" aria-hidden="true" />
            Superadmin
          </span>
        </div>
        <nav className="scrollbar-hide flex-1 overflow-y-auto px-3 py-3">
          <ul ref={listRef} id="platform-side-menu" className="metismenu space-y-1">
            <li>
              <Link
                href="/platform/dashboard"
                className={`flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 ${
                  pathname.startsWith("/platform/dashboard")
                    ? "nav-terhubung font-semibold text-primary focus-visible:ring-primary/40 dark:text-primary-light"
                    : "rounded-xl text-ink-soft hover:bg-primary-soft hover:text-primary focus-visible:ring-primary/30 dark:text-slate-300 dark:hover:bg-surface-muted/10 dark:hover:text-white"
                }`}
              >
                <i className="fa-solid fa-gauge-high w-5 text-center" aria-hidden="true" />
                Dashboard
              </Link>
            </li>
            {GRUP.map((g) => {
              const anakAktif = g.anak.some((c) => pathname === c.url || pathname.startsWith(`${c.url}/`));
              return (
                <li key={g.kode} className={anakAktif ? "mm-active" : ""}>
                  <a
                    href="#"
                    className={`has-arrow flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                      anakAktif
                        ? "bg-primary-soft text-primary dark:bg-primary/15 dark:text-primary-light"
                        : "text-ink hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-surface-muted/10"
                    }`}
                  >
                    <i
                      className={`${g.ikon} w-5 text-center ${anakAktif ? "text-primary dark:text-primary-light" : "text-ink-faint"}`}
                      aria-hidden="true"
                    />
                    {g.label}
                  </a>
                  <ul
                    className={`mm-collapse mt-1 space-y-1 border-l border-line pl-3 dark:border-line-dark ${
                      anakAktif ? "mm-show" : ""
                    }`}
                  >
                    {g.anak.map((c) => (
                      <li key={c.kode}>
                        <Link href={c.url} className={linkAnak(c)} onClick={() => setTerbuka(false)}>
                          <i className={`${c.ikon} w-4 text-center text-[0.8em]`} aria-hidden="true" />
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-line px-4 py-4 dark:border-line-dark">
          <div className="flex items-center gap-3 rounded-xl bg-surface-muted px-3 py-2.5 dark:bg-surface-dark">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              {inisial(namaLengkap) || "A"}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink dark:text-slate-100">{namaLengkap}</p>
              <p className="truncate text-[11px] text-ink-soft dark:text-ink-faint">Pengelola platform</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="mt-2 flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-ink-soft transition-colors hover:bg-danger/10 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/30 dark:text-ink-faint"
          >
            <i className="fa-solid fa-right-from-bracket w-5 text-center" aria-hidden="true" />
            Keluar
          </button>
        </div>
      </aside>
    </>
  );
}
