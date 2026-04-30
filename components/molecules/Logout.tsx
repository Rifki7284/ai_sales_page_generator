"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const [showDialog, setShowDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      router.push("/login");
    } finally {
      setIsLoading(false);
      setShowDialog(false);
    }
  };

  const dialog = (
    <div className="fixed inset-0 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/25 backdrop-blur-sm"
        onClick={() => !isLoading && setShowDialog(false)}
      />

      {/* Dialog card */}
      <div className="relative bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 w-full max-w-sm p-6">
        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-red-50 mx-auto mb-4">
          <LogOut size={22} className="text-red-500" />
        </div>

        {/* Text */}
        <h3 className="text-center text-gray-900 font-semibold text-lg mb-1">
          Yakin ingin keluar?
        </h3>
        <p className="text-center text-gray-500 text-sm mb-6">
          Anda akan keluar dari akun PageForge AI dan diarahkan ke halaman
          login.
        </p>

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
            onClick={handleLogout}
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
                Keluar...
              </>
            ) : (
              "Ya, Keluar"
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Tombol di sidebar */}
      <button
        onClick={() => setShowDialog(true)}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all duration-150 group"
      >
        <LogOut
          size={16}
          className="text-gray-400 group-hover:text-red-500 transition-colors"
        />
        <span>Keluar</span>
      </button>

      {/* Portal — render ke #logout-portal di luar semua stacking context */}
      {showDialog &&
        typeof document !== "undefined" &&
        createPortal(dialog, document.getElementById("logout-portal")!)}
    </>
  );
}
