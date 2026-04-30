"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const LARAVEL_API_URL = process.env.NEXT_PUBLIC_LARAVEL_API_URL;

const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, "Nama wajib diisi")
      .min(2, "Nama minimal 2 karakter"),
    email: z
      .string()
      .min(1, "Email wajib diisi")
      .email("Format email tidak valid"),
    password: z
      .string()
      .min(1, "Password wajib diisi")
      .min(6, "Password minimal 6 karakter")
      .regex(/[A-Z]/, "Harus mengandung setidaknya 1 huruf kapital")
      .regex(/[0-9]/, "Harus mengandung setidaknya 1 angka"),
    passwordConfirm: z.string().min(1, "Konfirmasi password wajib diisi"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Password tidak cocok",
    path: ["passwordConfirm"],
  });

type RegisterForm = z.infer<typeof registerSchema>;
type FieldErrors = Partial<Record<keyof RegisterForm, string>>;

export default function RegisterPage() {
  const [form, setForm] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
    passwordConfirm: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof RegisterForm]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const getPasswordStrength = (password: string) => {
    if (!password) return { score: 0, label: "", color: "" };
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 2) return { score, label: "Lemah", color: "bg-red-500" };
    if (score <= 3) return { score, label: "Sedang", color: "bg-amber-400" };
    return { score, label: "Kuat", color: "bg-green-500" };
  };

  const passwordStrength = getPasswordStrength(form.password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const result = registerSchema.safeParse(form);
    if (!result.success) {
      const errors: FieldErrors = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof RegisterForm;
        if (!errors[field]) errors[field] = err.message;
      });
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          password: result.data.password,
          password_confirmation: result.data.passwordConfirm,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        setServerError(data.message || "Pendaftaran gagal");
        return;
      }

      router.push("/login?registered=true");
    } catch {
      setServerError("Terjadi kesalahan yang tidak terduga.");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = (field: keyof RegisterForm) =>
    `bg-white border text-gray-900 placeholder:text-gray-400 focus-visible:ring-purple-500/30 focus-visible:border-purple-500 h-11 ${
      fieldErrors[field] ? "border-red-400" : "border-gray-200"
    }`;

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-violet-600 via-purple-600 to-indigo-700 relative overflow-hidden flex-col items-center justify-center p-16">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full border-2 border-white" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full border border-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white" />
        </div>
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1L9.5 6.5H15L10.5 9.5L12 15L8 12L4 15L5.5 9.5L1 6.5H6.5L8 1Z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="text-3xl font-bold text-white tracking-tight">
              PageForge AI
            </span>
          </div>
          <p className="text-white/70 text-lg leading-relaxed max-w-sm">
            Bergabung dengan ribuan marketer yang sudah menggunakan PageForge AI
            untuk meningkatkan konversi mereka.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { num: "3x", label: "Rata-rata konversi" },
              { num: "30s", label: "Waktu generate" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur rounded-2xl p-4 text-left"
              >
                <p className="text-2xl font-bold text-white">{stat.num}</p>
                <p className="text-white/60 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Mobile branding */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1L9.5 6.5H15L10.5 9.5L12 15L8 12L4 15L5.5 9.5L1 6.5H6.5L8 1Z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">
              PageForge AI
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Buat akun baru
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            Mulai gratis, tanpa kartu kredit
          </p>

          {serverError && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm flex items-start gap-2">
              <svg
                className="mt-0.5 shrink-0"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <circle cx="7" cy="7" r="6.5" stroke="currentColor" />
                <path
                  d="M7 4v4M7 9.5v.5"
                  stroke="currentColor"
                  strokeLinecap="round"
                />
              </svg>
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Nama Lengkap
              </label>
              <Input
                type="text"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                className={inputClass("name")}
              />
              {fieldErrors.name && (
                <p className="text-red-500 text-xs mt-1.5">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <Input
                type="email"
                name="email"
                placeholder="kamu@contoh.com"
                value={form.email}
                onChange={handleChange}
                className={inputClass("email")}
              />
              {fieldErrors.email && (
                <p className="text-red-500 text-xs mt-1.5">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <Input
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                className={inputClass("password")}
              />
              {form.password && (
                <div className="mt-2 space-y-1.5">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          i <= passwordStrength.score
                            ? passwordStrength.color
                            : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">
                    Kekuatan:{" "}
                    <span
                      className={
                        passwordStrength.score <= 2
                          ? "text-red-500"
                          : passwordStrength.score <= 3
                            ? "text-amber-500"
                            : "text-green-600"
                      }
                    >
                      {passwordStrength.label}
                    </span>
                  </p>
                </div>
              )}
              {fieldErrors.password && (
                <p className="text-red-500 text-xs mt-1.5">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Konfirmasi Password
              </label>
              <Input
                type="password"
                name="passwordConfirm"
                placeholder="••••••••"
                value={form.passwordConfirm}
                onChange={handleChange}
                className={inputClass("passwordConfirm")}
              />
              {fieldErrors.passwordConfirm && (
                <p className="text-red-500 text-xs mt-1.5">
                  {fieldErrors.passwordConfirm}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold h-11 rounded-xl transition-all duration-150 shadow-md shadow-purple-200 disabled:opacity-60 disabled:cursor-not-allowed mt-1"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Membuat akun...
                </span>
              ) : (
                "Buat Akun"
              )}
            </Button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="text-purple-600 hover:text-purple-700 font-semibold transition-colors"
            >
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
