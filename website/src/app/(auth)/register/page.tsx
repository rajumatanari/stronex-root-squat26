"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterInput } from "@/lib/validators/auth";
import { TextInput } from "@/components/ui/form/Inputs";
import { toastError } from "@/components/ui/swal";
import AuthShell from "@/components/auth/AuthShell";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        toastError(json.pesan ?? "Pendaftaran gagal");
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
      eyebrow="Trial 14 hari"
      title="Daftarkan toko baru"
      subtitle="Gratis trial 14 hari — tanpa kartu kredit."
      footer={
        <>
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Masuk di sini
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <TextInput
          id="namaToko"
          label="Nama Toko"
          placeholder="Toko Maju Jaya"
          error={errors.namaToko?.message}
          {...register("namaToko")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            id="emailOwner"
            label="Email"
            type="email"
            placeholder="nama@email.com"
            autoComplete="email"
            error={errors.emailOwner?.message}
            {...register("emailOwner")}
          />
          <TextInput
            id="namaLengkap"
            label="Nama Lengkap"
            placeholder="Budi Santoso"
            error={errors.namaLengkap?.message}
            {...register("namaLengkap")}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            id="password"
            label="Password"
            type="password"
            placeholder="Minimal 6 karakter"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password")}
          />
          <TextInput
            id="konfirmasiPassword"
            label="Ulangi Password"
            type="password"
            placeholder="Ulangi password"
            autoComplete="new-password"
            error={errors.konfirmasiPassword?.message}
            {...register("konfirmasiPassword")}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true" />
              Mendaftarkan…
            </>
          ) : (
            <>
              Daftar &amp; Mulai Trial
              <i className="fa-solid fa-arrow-right ml-2" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}
