import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#10101a] text-white flex flex-col items-center justify-center p-6 text-center">
      <h1 className="font-serif text-6xl font-bold text-[#ff5d6c] mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-2">Halaman Tidak Ditemukan</h2>
      <p className="text-[#a6a4b3] text-sm mb-6 max-w-md">
        Halaman yang kamu cari tidak ada atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-[#ff5d6c] hover:bg-[#ea4e5e] text-white text-xs font-bold transition-all"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
