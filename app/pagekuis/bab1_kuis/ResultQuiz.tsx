"use client";
import { useAppContext } from "@/app/context/AppWrapper";
import { useSession } from "next-auth/react";
import Link from "next/link";

const ResultQuiz = ({
  Pass,
  TotalQuestion,
  correct,
  incorrect,
  points,
}: any) => {
  const { data: session }: { data: any; status: string } = useSession();

  function ResetQuiz() {
    window.location.reload();
  }
  return (
    <div className="min-h-[calc(100vh-5rem)] w-full flex justify-center items-start px-3 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl bg-gradient-to-br from-blue-700 to-blue-950 rounded-3xl p-3 sm:p-5 shadow-xl text-base sm:text-lg">
        <h1 className="font-bold bg-white text-blue-950 rounded-2xl text-center p-5 w-full mb-4 text-2xl sm:text-3xl">
          Kuis Selesai!
        </h1>
        <div className="w-full mx-auto bg-slate-50 rounded-2xl p-4 sm:p-8">
          {/* Display result table here */}
          <div className="flex justify-center items-center">
            <div className="w-full max-w-3xl mb-5">
              {Pass ? (
                <div className="flex flex-col gap-5 justify-center items-center">
                  <h1 className="text-lg w-fit p-5 bg-teal-500 text-center rounded-md shadow-md border-4 border-indigo-200">
                    Selamat Kamu Lulus Kuis Bab 1!
                  </h1>
                  <h2 className="text-sm sm:text-base w-full font-semibold p-4 sm:p-5 bg-blue-50 text-blue-900 text-center rounded-2xl border border-blue-100">
                    "Selamat! Usaha keras dan dedikasimu telah membuahkan hasil
                    yang luar biasa. Kegigihanmu dalam mempelajari materi telah
                    terbayar dengan keberhasilan ini. Teruslah bersemangat dan
                    jadikan ini sebagai batu loncatan untuk meraih lebih banyak
                    lagi prestasi di masa depan. Kita semua bangga padamu!"
                  </h2>
                </div>
              ) : (
                <div className="flex flex-col gap-5 justify-center items-center">
                  <h1 className="text-lg w-fit p-5 bg-rose-500 text-center rounded-md shadow-md border-4 border-indigo-200">
                    Kamu Belum Lulus Kuis Bab 1
                  </h1>
                  <h2 className="text-sm sm:text-base w-full font-semibold p-4 sm:p-5 bg-blue-50 text-blue-900 text-center rounded-2xl border border-blue-100">
                    "Kamu mungkin belum lulus kali ini, tapi jangan menyerah!
                    Ingatlah bahwa kegagalan adalah awal dari kesuksesan. Ayo
                    pelajari kembali materi sebelumnya dengan tekun, agar kamu
                    dapat mengatasi kesulitan dan berhasil lulus di kuis
                    berikutnya."
                  </h2>
                </div>
              )}
            </div>
          </div>
          <ul className="p-4 sm:p-6 bg-white text-slate-700 rounded-2xl border border-slate-200 text-sm sm:text-base space-y-3">
            <li className="flex justify-between">
              <span>Nama Pengguna:</span>
              <span>{session?.user?.fullname}</span>
            </li>
            <li className="flex justify-between">
              <span>Total Soal:</span>
              <span>{TotalQuestion}</span>
            </li>
            <li className="flex justify-between">
              <span>Total Benar:</span>
              <span>{correct}</span>
            </li>
            <li className="flex justify-between">
              <span>Total Salah:</span>
              <span>{incorrect}</span>
            </li>
            <li className="flex justify-between">
              <span>Total Nilai:</span>
              <span>{points}</span>
            </li>
          </ul>
          <div className="mt-6 w-full flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center">
            <div>
              <Link href={"/bab1_1"}>
                <button className="mx-auto bg-blue-700 hover:bg-blue-800 text-white rounded-xl w-full sm:w-auto sm:min-w-56 p-4 font-bold text-base transition-colors">
                  Kembali Ke Bab 1
                </button>
              </Link>
            </div>
            {Pass ? (
              <div>
                <Link href={"/bab2"}>
                  <button className="mx-auto bg-blue-700 hover:bg-blue-800 text-white rounded-xl w-full sm:w-auto sm:min-w-56 p-4 font-bold text-base transition-colors">
                    Lanjutkan Ke Bab 2
                  </button>
                </Link>
              </div>
            ) : (
              <div>
                <button
                  onClick={() => ResetQuiz()}
                  className="mx-auto bg-blue-700 hover:bg-blue-800 text-white rounded-xl w-full sm:w-auto sm:min-w-56 p-4 font-bold text-base transition-colors"
                >
                  Ulang Kuis
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultQuiz;
