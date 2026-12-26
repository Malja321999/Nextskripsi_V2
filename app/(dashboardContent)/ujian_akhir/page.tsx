"use client";

import { useRouter } from "next/navigation";
import { FaClipboardCheck, FaClock, FaListOl, FaAward } from "react-icons/fa";

const FinalExamPage = () => {
  const router = useRouter();

  const rules = [
    { icon: FaListOl, title: "20 pertanyaan", description: "Soal pilihan ganda untuk menguji pemahaman dari seluruh bab." },
    { icon: FaClock, title: "30 menit", description: "Atur waktu pengerjaanmu dan periksa jawaban sebelum selesai." },
    { icon: FaAward, title: "10 poin", description: "Setiap jawaban yang benar mendapatkan 10 poin." },
  ];

  return (
    <main className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-5xl items-center justify-center px-2 py-8">
      <section className="w-full overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-[0_24px_70px_-42px_rgba(15,60,140,.5)]">
        <div className="bg-gradient-to-r from-[#0b347f] via-[#1455b8] to-[#2479df] px-6 py-10 text-white sm:px-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl"><FaClipboardCheck /></div>
          <p className="text-xs font-bold uppercase tracking-[.22em] text-blue-100">Evaluasi pembelajaran</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">Ujian Akhir</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Saatnya mengukur pemahamanmu tentang materi Bilangan Bulat. Baca petunjuk berikut sebelum memulai.
          </p>
        </div>
        <div className="p-6 sm:p-10">
          <div className="grid gap-4 md:grid-cols-3">
            {rules.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-blue-100 bg-[#f7faff] p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-lg text-blue-700"><Icon /></span>
                <h2 className="mt-4 font-extrabold text-[#123b78]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900">
            Pastikan koneksi internet stabil dan kamu sudah siap. Waktu akan berjalan setelah ujian dimulai.
          </div>
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button onClick={() => router.back()} className="rounded-full border border-slate-200 px-7 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50">Kembali</button>
            <button onClick={() => router.replace("/pagekuis/kuis_akhir")} className="rounded-full bg-gradient-to-r from-[#145bd0] to-[#2678ec] px-8 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5">Mulai Ujian Akhir →</button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FinalExamPage;
