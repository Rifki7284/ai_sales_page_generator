import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-center relative overflow-hidden">
      {/* Decorative circles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-purple-100/60 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-violet-100/60 blur-3xl" />
      </div>

      {/* 404 big number */}
      <p className="text-[clamp(6rem,20vw,10rem)] font-black leading-none tracking-tighter text-black select-none mb-2">
        404
      </p>

      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-500 text-2xl mb-6 shadow-sm">
        ✦
      </div>

      {/* Text */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-3">
        Halaman tidak ditemukan
      </h1>
      <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-10">
        Landing page yang kamu cari tidak ada atau sudah dihapus. Coba buat yang
        baru dari dashboard.
      </p>

      {/* Actions */}
      <div className="flex gap-3 flex-wrap justify-center">
        <Link
          href="/dashboard"
          className="px-6 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 text-sm font-medium transition-all duration-150 shadow-sm"
        >
          Kembali Ke Dashboard
        </Link>
      </div>
    </div>
  );
}
