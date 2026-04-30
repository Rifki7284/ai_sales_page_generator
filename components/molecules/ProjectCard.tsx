"use client";

import Link from "next/link";
import { Calendar, Eye, Pencil, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { DeleteProjectDialog } from "./DeleteProject";
import { PageItem } from "@/app/features/preview/types/page-item";

interface ProjectCardProps {
  item: PageItem;
  onDeleted: (id: string) => void;
}

const templateClass = (template: string) => {
  const map: Record<string, string> = {
    modern: "bg-violet-100 text-violet-700",
    bold: "bg-orange-100 text-orange-700",
    elegant: "bg-amber-100 text-amber-700",
    minimal: "bg-gray-100 text-gray-600",
    startup: "bg-cyan-100 text-cyan-700",
  };
  return map[template.toLowerCase()] ?? "bg-gray-100 text-gray-600";
};

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

const formatDate = (dateStr: string) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateStr));

export function ProjectCard({ item, onDeleted }: ProjectCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden border-border/60 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      {/* Accent bar */}
      <div className="h-1 w-full bg-linear-to-r from-violet-500 to-fuchsia-500" />

      <CardContent className="flex flex-1 flex-col p-5">
        {/* Row 1: nama + badge + harga */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-sm font-bold text-gray-900">
                {item.product_name}
              </h3>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${templateClass(item.template)}`}
              >
                {item.template}
              </span>
            </div>
            <p className="mt-0.5 line-clamp-1 text-[11px] text-gray-400">
              {item.generated_content.headline}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm font-bold text-gray-900">
              {formatRupiah(item.generated_content.price.amount)}
            </p>
            <p className="text-[10px] text-gray-400">
              /{item.generated_content.price.unit}
            </p>
          </div>
        </div>

        {/* Row 2: description */}
        <p className="mt-2.5 line-clamp-2 text-[11px] leading-relaxed text-gray-400">
          {item.generated_content.description}
        </p>

        {/* Row 3: feature pills */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {item.generated_content.features.slice(0, 3).map((f) => (
            <span
              key={f.name}
              className="inline-flex items-center gap-1 rounded-md border border-gray-100 bg-gray-50 px-1.5 py-0.5 text-[10px] font-medium text-gray-600"
            >
              <Tag className="h-2.5 w-2.5 text-violet-500" />
              {f.name}
            </span>
          ))}
        </div>

        {/* Row 4: meta + actions */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <span className="flex items-center gap-1 text-[11px] text-gray-400">
            <Calendar className="h-3 w-3" />
            {formatDate(item.created_at)}
          </span>

          <div className="flex items-center gap-1">
            <Link href={`/preview/${item.id}`}>
              <button className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md text-[11px] font-medium text-gray-600 border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 active:bg-gray-100 transition-all duration-150">
                <Eye className="h-3 w-3" />
                Preview
              </button>
            </Link>

            <Link href={`/builder/${item.id}`}>
              <button className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md text-[11px] font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 active:bg-violet-200 transition-all duration-150">
                <Pencil className="h-3 w-3" />
                Edit
              </button>
            </Link>

            <DeleteProjectDialog
              pageId={item.id.toString()}
              onDeleted={onDeleted}
              pageName={item.product_name}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
