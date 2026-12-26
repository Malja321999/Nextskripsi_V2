const page = () => {
  return (
    <section className="mx-auto w-full max-w-5xl">
      <header className="rounded-t-3xl bg-gradient-to-r from-[#082d78] via-[#145bd0] to-[#2678ec] px-6 py-8 text-white sm:px-9">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-100">Kurikulum • Kelas VII SMP</p>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Capaian Pembelajaran</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">Tujuan pembelajaran Bilangan Bulat pada akhir fase D.</p>
      </header>
      <div className="rounded-b-3xl border border-t-0 border-blue-100 bg-white p-6 shadow-lg shadow-blue-950/5 sm:p-9">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl font-black text-blue-700">01</div>
        <h2 className="text-lg font-extrabold text-[#102f70]">Bilangan Bulat</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Di akhir fase D, peserta didik dapat membaca, menulis, dan membandingkan bilangan bulat. Mereka dapat menerapkan operasi aritmetika pada bilangan bulat, dan memberikan estimasi/perkiraan dalam menyelesaikan masalah (termasuk berkaitan dengan literasi finansial).
        </p>
      </div>
    </section>
  );
};

export default page;
