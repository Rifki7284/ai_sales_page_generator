"use client";

import { useRouter } from "next/navigation";
export default function PreviewToolbar({
  id,
  content,
}: {
  id: string;
  content: any;
}) {
  const router = useRouter();

  const handleDownloadHtml = () => {
    const element = document.getElementById("preview-content");
    if (!element) return;
    const htmlContent = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${content.product_name} - Landing Page</title>
        <style>
          body { margin: 0; padding: 0; }
          * { box-sizing: border-box; }
          a { text-decoration: none; }
        </style>
      </head>
      <body>
        ${element.innerHTML}
      </body>
      </html>
    `;

    // Proses Download
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `landing-page-${content.product_name.toLowerCase().replace(/\s+/g, "-")}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        background: "#16162a",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ color: "#fff", fontWeight: 600 }}>Preview Mode</div>

      <div style={{ display: "flex", gap: "1rem" }}>
        {/* Button Edit */}
        <button
          onClick={() => router.push(`/builder/${id}`)} // Sesuaikan path edit Anda
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.6rem 1.2rem",
            background: "rgba(255,255,255,0.05)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "0.9rem",
            fontWeight: 500,
            transition: "all 0.2s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,0.05)")
          }
        >
          Edit Konten
        </button>

        {/* Button Download */}
        <button
          onClick={handleDownloadHtml}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.6rem 1.2rem",
            background: "#4f46e5", // Indigo color
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "0.9rem",
            fontWeight: 600,
            transition: "opacity 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.9")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Download HTML
        </button>
      </div>
    </div>
  );
}
