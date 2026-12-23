import Link from "next/link";
import { ArrowLeft, FolderSearch } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
        <FolderSearch size={24} aria-hidden="true" />
      </div>
      <h1 className="font-heading text-[30px] leading-[38px] font-bold text-neutral-900 dark:text-neutral-100">
        Proyek tidak ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm leading-5 text-neutral-600 dark:text-neutral-400">
        ID proyek yang Anda buka tidak tersedia atau formatnya tidak sesuai.
        Silakan pilih proyek dari halaman utama portofolio.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-base bg-primary-500 px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:bg-neutral-100 dark:text-primary-900"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Kembali ke Daftar Proyek</span>
      </Link>
    </div>
  );
}
