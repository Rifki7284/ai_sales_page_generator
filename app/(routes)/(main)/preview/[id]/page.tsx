import { getPreview } from "@/app/features/preview/services/pagesService";
import { SalesPageResponse } from "@/app/features/preview/types/salesPageResponse";
import LandingPreview from "@/components/landing-preview";
import PreviewToolbar from "@/components/organism/PreviewToolbar";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data: SalesPageResponse = await getPreview(id);
  console.log(data);
  if (!data?.data) {
    notFound();
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: "#0d0d1a",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      {/* Tombol Aksi */}
      <PreviewToolbar id={id} content={data.data} />

      <main style={{ flex: 1, overflowY: "auto" }}>
        <div id="preview-content">
          <LandingPreview templateId={data.data.template} content={data.data} />
        </div>
      </main>
    </div>
  );
}
