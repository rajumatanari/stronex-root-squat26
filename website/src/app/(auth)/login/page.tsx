"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validators/auth";
import { TextInput, PasswordInput } from "@/components/ui/form/Inputs";
import { toastError, toastSuccess } from "@/components/ui/swal";
import AuthShell from "@/components/auth/AuthShell";

/** Hormati ?redirect= dari proxy, tetapi hanya untuk path internal /pos & /billing. */
function tujuanSetelahLogin(bawaan: string): string {
  if (typeof window === "undefined") return bawaan;
  const target = new URLSearchParams(window.location.search).get("redirect");
  if (!target) return bawaan;
  try {
    const url = new URL(target, window.location.origin);
    if (url.origin !== window.location.origin) return bawaan;
    if (!url.pathname.startsWith("/pos") && !url.pathname.startsWith("/billing")) return bawaan;
    return url.pathname + url.search + url.hash;
  } catch {
    return bawaan;
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        toastError(json.pesan ?? "Login gagal");
        return;
      }
      const bawaan = typeof json.redirect === "string" ? json.redirect : "/pos/dashboard";
      toastSuccess("Login berhasil. Membuka dashboard…");
      router.push(tujuanSetelahLogin(bawaan));
      router.refresh();
    } catch {
      toastError("Tidak dapat terhubung ke server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Masuk ke workspace"
      title="Selamat datang kembali"
      subtitle="Masuk untuk mengelola toko dan transaksi bisnismu."
      footer={
        <>
          Belum punya toko?{" "}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            Daftar gratis
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <TextInput
          id="email"
          label="Email"
          type="email"
          placeholder="nama@toko.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <PasswordInput
          id="password"
          label="Password"
          placeholder="••••••••"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true" />
              Memproses…
            </>
          ) : (
            <>
              Masuk
              <i className="fa-solid fa-arrow-right ml-2" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {process.env.NODE_ENV !== "production" && (
        <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-surface-muted p-3 text-center text-xs text-ink-soft dark:border-line-dark dark:bg-white/[0.03] dark:text-slate-400">
          <i className="fa-solid fa-circle-info mr-1.5 text-primary" aria-hidden="true" />
          Demo toko: <span className="font-data">owner@toko-demo.test</span> /{" "}
          <span className="font-data">password123</span>
        </div>
      )}
    </AuthShell>
  );
}
