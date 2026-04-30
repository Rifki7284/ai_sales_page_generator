// app/create/page.tsx  ← SERVER COMPONENT (no "use client")

import { getPreview } from "@/app/features/preview/services/pagesService";
import { SalesPageResponse } from "@/app/features/preview/types/salesPageResponse";
import { ProductForm } from "@/components/organism/ProductForm";

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params;
  const data: SalesPageResponse = await getPreview(id);
  return <ProductForm initialData={data} id={id} />;
}
