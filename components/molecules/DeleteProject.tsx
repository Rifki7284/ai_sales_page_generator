"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { Trash2, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";

interface DeleteProjectDialogProps {
  pageId: string;
  pageName: string;
  onDeleted: (id: string) => void;
}

export function DeleteProjectDialog({
  pageId,
  pageName,
  onDeleted,
}: DeleteProjectDialogProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  // components/molecules/DeleteProject.tsx
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/projects/${pageId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setShowDialog(false);
        // PENTING: Gunakan refresh untuk memberitahu server data telah berubah
        router.refresh();
        onDeleted(pageId);
        // Jika Anda ingin memaksa kembali ke halaman 1 setiap kali hapus:
        router.push("/dashboard?page=1");
      }
    } catch (err) {
      setError("Gagal menghapus");
    } finally {
      setIsLoading(false);
    }
  };

  const dialog = (
    <div className="fixed inset-0 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/25 backdrop-blur-sm"
        onClick={() => !isLoading && setShowDialog(false)}
      />

      {/* Card */}
      <div className="relative bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 w-full max-w-sm p-6">
        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-red-50 mx-auto mb-4">
          <AlertTriangle size={22} className="text-red-500" />
        </div>

        {/* Text */}
        <h3 className="text-center text-gray-900 font-semibold text-lg mb-1">
          Hapus halaman ini?
        </h3>
        <p className="text-center text-gray-500 text-sm mb-1">
          Kamu akan menghapus
        </p>
        <p className="text-center text-gray-800 font-semibold text-sm mb-4 px-4 truncate">
          &ldquo;{pageName}&rdquo;
        </p>
        <p className="text-center text-gray-400 text-xs mb-6">
          Tindakan ini tidak dapat dibatalkan dan data akan hilang permanen.
        </p>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-lg mb-4 text-xs text-center">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => setShowDialog(false)}
            disabled={isLoading}
            className="flex-1 h-11 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 active:bg-gray-100 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Batal
          </button>
          <button
            onClick={handleDelete}
            disabled={isLoading}
            className="flex-1 h-11 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-sm font-semibold transition-all duration-150 shadow-md shadow-red-100 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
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
                Menghapus...
              </>
            ) : (
              <>
                <Trash2 size={14} />
                Hapus
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setShowDialog(true)}
        className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md text-[11px] font-medium text-red-500 hover:text-red-600 hover:bg-red-50 active:bg-red-100 transition-all duration-150"
      >
        <Trash2 className="h-3 w-3" />
        Hapus
      </button>

      {showDialog &&
        typeof document !== "undefined" &&
        createPortal(dialog, document.getElementById("logout-portal")!)}
    </>
  );
}
