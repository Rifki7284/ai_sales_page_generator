"use client";

// app/features/history/components/HistoryClient.tsx
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Tag,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ProjectCard } from "../molecules/ProjectCard";
import { PagesResponse } from "@/app/features/preview/types/page-item";
import buildPageRange from "@/app/features/preview/utils/buildPageRange";

export function HistoryClient({ initialData }: { initialData: PagesResponse }) {
  const router = useRouter();
  const [data, setData] = useState<PagesResponse>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const goToPage = async (page: number) => {
    if (page === data.current_page) return;
    setIsLoading(true);
    try {
      const res = await fetch(`/api/projects?page=${page}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Gagal mengambil data");
      const json: PagesResponse = await res.json();
      setData(json);
      router.push(`?page=${page}`, { scroll: false });
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };
  const handleDeleteSuccess = (id: string) => {
    setData((prev) => ({
      ...prev,
      data: prev.data.filter((item) => item.id.toString() !== id),
      total: prev.total - 1,
    }));

    router.push(`/dashboard`, { scroll: false });
  };
  const { data: items = [], current_page, last_page, total } = data;
  const pageRange = buildPageRange(current_page, last_page);

  return (
    <>
      {/* ── Topbar ── */}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border/60 bg-white/80 px-4 backdrop-blur-xl md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <SidebarTrigger className="-ml-1 text-black" />
          <Separator orientation="vertical" className="h-6" />
          <div>
            <h1 className="text-base font-semibold tracking-tight text-black md:text-lg">
              Riwayat
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:block">
              {total} halaman tersimpan
            </p>
          </div>
        </div>
        <Link href="/builder/new">
          <Button
            size="sm"
            className="gap-1.5 bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/25 hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Buat Baru</span>
          </Button>
        </Link>
      </header>

      {/* ── Main ── */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-8 md:py-10">
        {/* Empty */}
        {items.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-24 text-center">
            <Sparkles className="mb-3 h-8 w-8 text-violet-300" />
            <p className="text-sm font-medium text-black">
              Belum ada sales page
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Buat halaman pertamamu sekarang.
            </p>
            <Link href="/builder/new" className="mt-4">
              <Button
                size="sm"
                className="gap-1.5 bg-linear-to-r from-violet-600 to-fuchsia-600 text-white"
              >
                <Plus className="h-4 w-4" /> Buat Sekarang
              </Button>
            </Link>
          </div>
        )}

        {/* Skeleton — 2 kolom */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-2xl bg-muted"
              />
            ))}
          </div>
        )}

        {/* ── Grid 2 kolom ── */}
        {!isLoading && items.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <ProjectCard
                onDeleted={handleDeleteSuccess}
                key={item.id}
                item={item}
              />
            ))}
          </div>
        )}

        {/* ── Pagination ── */}
        {last_page > 1 && !isLoading && (
          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              Halaman{" "}
              <span className="font-semibold text-black">{current_page}</span>{" "}
              dari <span className="font-semibold text-black">{last_page}</span>
            </p>

            <div className="flex items-center gap-1">
              {/* Prev — icon only */}
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 text-black"
                disabled={!data.prev_page_url || isLoading}
                onClick={() => goToPage(current_page - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {/* Angka + ellipsis */}
              {pageRange.map((p, i) =>
                p === "..." ? (
                  <span
                    key={`e-${i}`}
                    className="flex h-9 w-9 items-center justify-center text-xs text-muted-foreground"
                  >
                    …
                  </span>
                ) : (
                  <Button
                    key={p}
                    variant="outline"
                    size="icon"
                    disabled={isLoading}
                    onClick={() => goToPage(p as number)}
                    className={`h-9 w-9 text-xs font-medium ${
                      p === current_page
                        ? "border-transparent bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm hover:opacity-90"
                        : "hover:border-violet-300 text-violet-700"
                    }`}
                  >
                    {p}
                  </Button>
                ),
              )}

              {/* Next — icon only */}
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 text-black"
                disabled={!data.next_page_url || isLoading}
                onClick={() => goToPage(current_page + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
