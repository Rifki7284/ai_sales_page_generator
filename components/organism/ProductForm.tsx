"use client";

// components/CreatePageForm.tsx  ← CLIENT COMPONENT

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  X,
  Wand2,
  Layout,
  FileText,
  Tag,
  Users,
  DollarSign,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { TEMPLATES } from "@/lib/templates";
import { z } from "zod";
import { SalesPageResponse } from "@/app/features/preview/types/salesPageResponse";

const SECTIONS = [
  { id: "template", label: "Template", icon: Layout },
  { id: "product", label: "Produk", icon: FileText },
  { id: "features", label: "Fitur", icon: Tag },
  { id: "audience", label: "Audience", icon: Users },
  { id: "pricing", label: "Harga & USP", icon: DollarSign },
];

export const createPageSchema = z.object({
  productName: z.string().min(1, "Nama produk wajib diisi"),
  description: z.string().min(1, "Deskripsi wajib diisi"),
  features: z
    .array(z.string())
    .refine((arr) => arr.some((f) => f.trim().length > 0), {
      message: "Minimal 1 fitur diperlukan",
    }),
  targetAudience: z.string().min(1, "Target audience wajib diisi"),
  price: z.string().min(1, "Harga wajib diisi"),
  usp: z.string().optional(),
  template: z.string().min(1),
});
export type CreatePageInput = z.infer<typeof createPageSchema>;

export function ProductForm({
  initialData,
  id,
}: {
  initialData: SalesPageResponse;
  id: string;
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const input = initialData?.data.input_data;
  const [formData, setFormData] = useState<CreatePageInput>(() => ({
    productName: input?.name,
    description: input?.description,
    features: input?.features?.length ? input.features : [""],
    targetAudience: input?.target_audience,
    price: input?.price,
    usp: input?.usp,
    template: input?.template,
  }));

  const completion = {
    template: !!formData.template,
    product: !!formData.productName.trim() && !!formData.description.trim(),
    features: formData.features.some((f) => f.trim()),
    audience: !!formData.targetAudience.trim(),
    pricing: !!formData.price.trim(),
  };
  const completedCount = Object.values(completion).filter(Boolean).length;
  const progressPct = Math.round((completedCount / SECTIONS.length) * 100);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    setFormData((prev) => {
      const updated = [...prev.features];
      updated[index] = value;
      return { ...prev, features: updated };
    });
  };

  const addFeature = () =>
    setFormData((p) => ({ ...p, features: [...p.features, ""] }));

  const removeFeature = (i: number) =>
    setFormData((p) => ({
      ...p,
      features: p.features.filter((_, idx) => idx !== i),
    }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const result = createPageSchema.safeParse(formData);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Form tidak valid");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/regenerate/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.productName,
          description: formData.description,
          features: formData.features.filter((f) => f.trim()),
          target_audience: formData.targetAudience,
          price: formData.price,
          usp: formData.usp,
          template: formData.template,
        }),
      });

      const data: { data: { id: string }; error?: string } = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal generate");

      setSuccess(true);
      setTimeout(() => router.push(`/preview/${data.data.id}`), 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border/60 bg-white/80 px-4 backdrop-blur-xl md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <SidebarTrigger className="-ml-1 text-black" />
          <Separator orientation="vertical" className="h-6" />
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold tracking-tight text-black md:text-lg">
              Generate Sales Page
            </h1>
            <p className="hidden text-xs text-black sm:block">
              Isi info produk, AI akan menulis copy untukmu.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <div className="h-2 w-32 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-linear-to-r from-violet-500 to-fuchsia-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs font-medium text-black">
              {progressPct}%
            </span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 md:px-8 md:py-10">
        {/* Hero */}
        <div className="mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
            <Sparkles className="h-3 w-3" /> AI Sales Page Generator
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-black md:text-3xl lg:text-4xl">
            Buat halaman penjualan yang{" "}
            <span className="bg-linear-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              convert tinggi
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-black md:text-base">
            Pilih template, isi detail produk, dan biarkan AI menyusun
            copywriting profesional dalam hitungan detik.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Template */}
          <Card id="template" className="border-border/60 p-4 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <Layout className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold">Pilih Template</h3>
                <p className="text-xs text-black">
                  Tentukan gaya visual halaman.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {Object.entries(TEMPLATES).map(([key, t]) => {
                const selected = formData.template === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      setFormData((p) => ({ ...p, template: key }))
                    }
                    className={`group relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all ${
                      selected
                        ? "border-violet-500 bg-violet-50/50 shadow-md shadow-violet-500/10"
                        : "border-border bg-white hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md"
                    }`}
                  >
                    <div className="mb-3 flex h-12 w-full items-center justify-center rounded-lg bg-linear-to-br text-2xl">
                      {t.emoji}
                    </div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-black">
                      {t.description}
                    </div>
                    {selected && (
                      <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-white">
                        <CheckCircle2 className="h-3 w-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Product */}
          <Card id="product" className="border-border/60 p-4 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold">Informasi Produk</h3>
                <p className="text-xs text-black">
                  Detail dasar tentang produk/jasa-mu.
                </p>
              </div>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="productName" className="text-sm font-medium">
                  Nama Produk / Jasa
                </label>
                <Input
                  id="productName"
                  name="productName"
                  placeholder="cth: CloudSync Pro, AI Writing Assistant"
                  value={formData.productName}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                  Deskripsi
                </label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Ceritakan apa yang produkmu lakukan, cara kerjanya, dan masalah apa yang dipecahkan..."
                  value={formData.description}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className="min-h-32"
                />
              </div>
            </div>
          </Card>

          {/* Features */}
          <Card id="features" className="border-border/60 p-4 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <Tag className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold">Fitur Utama</h3>
                <p className="text-xs text-black">
                  Tambahkan minimal 1 fitur unggulan.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {formData.features.map((f, i) => (
                <div key={i} className="flex gap-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-semibold text-black">
                    {i + 1}
                  </div>
                  <Input
                    placeholder={`Fitur ${i + 1} (cth: Real-time collaboration)`}
                    value={f}
                    onChange={(e) => handleFeatureChange(i, e.target.value)}
                    disabled={isLoading}
                    className="flex-1"
                  />
                  {formData.features.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeFeature(i)}
                      disabled={isLoading}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={addFeature}
                disabled={isLoading}
                className="w-full border-dashed"
              >
                + Tambah Fitur
              </Button>
            </div>
          </Card>

          {/* Audience */}
          <Card id="audience" className="border-border/60 p-4 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold">Target Audience</h3>
                <p className="text-xs text-black">
                  Siapa yang akan menggunakan produkmu?
                </p>
              </div>
            </div>
            <Input
              id="targetAudience"
              name="targetAudience"
              placeholder="cth: Pemilik UKM, Freelancer, Tim Marketing"
              value={formData.targetAudience}
              onChange={handleInputChange}
              disabled={isLoading}
            />
          </Card>

          {/* Pricing */}
          <Card id="pricing" className="border-border/60 p-4 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <DollarSign className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold">Harga &amp; USP</h3>
                <p className="text-xs text-black">
                  Tetapkan harga & keunggulan unik.
                </p>
              </div>
            </div>
            {/* 1 col mobile → 2 cols md+ */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="price" className="text-sm font-medium">
                  Harga
                </label>
                <Input
                  id="price"
                  name="price"
                  placeholder="cth: Rp99.000/bulan, $29 sekali bayar"
                  value={formData.price}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="usp" className="text-sm font-medium">
                  USP <span className="text-black">(Opsional)</span>
                </label>
                <Input
                  id="usp"
                  name="usp"
                  placeholder="Apa yang membuatmu berbeda?"
                  value={formData.usp}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>
            </div>
          </Card>

          {/* Alerts */}
          {error && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
              {error}
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Sales page berhasil dibuat! Mengarahkan...
            </div>
          )}

          {/* Sticky Action Bar */}
          <div className="sticky bottom-4 z-10">
            <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-white/90 p-4 shadow-lg shadow-black/5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-black">
                <span className="font-medium text-foreground">
                  {completedCount}/{SECTIONS.length}
                </span>{" "}
                bagian terisi · Template:{" "}
                <span className="font-medium capitalize text-foreground">
                  {formData.template}
                </span>
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="w-full bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/30 hover:opacity-90 sm:w-auto"
              >
                {isLoading ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" /> Sedang Generate...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" /> Generate Sales Page
                  </>
                )}
              </Button>
            </div>
          </div>

          <p className="pt-2 text-center text-xs text-black">
            Demo MVP. Di produksi, ini akan memanggil LLM seperti OpenAI /
            Anthropic / Groq.
          </p>
        </form>
      </main>
    </>
  );
}
