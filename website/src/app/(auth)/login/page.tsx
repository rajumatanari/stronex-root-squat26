"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validators/auth";
import { TextInput, PasswordInput } from "@/components/ui/form/Inputs";
import { toastError } from "@/components/ui/swal";
import AuthShell from "@/components/auth/AuthShell";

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
      router.push(json.redirect ?? "/pos/dashboard");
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

      <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-surface-muted p-3 text-center text-xs text-ink-soft dark:border-line-dark dark:bg-white/[0.03] dark:text-slate-400">
        <i className="fa-solid fa-circle-info mr-1.5 text-primary" aria-hidden="true" />
        Demo toko: <span className="font-data">owner@toko-demo.test</span> /{" "}
        <span className="font-data">password123</span>
      </div>
    </AuthShell>
  );
}
