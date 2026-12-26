"use client";
import Bilcon from "../../asset/Bilcon.svg";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaBookOpen, FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@material-tailwind/react";
import { useForm, Controller } from "react-hook-form";
import { firestore } from "@/app/lib/firebase/init";
import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";

const SignUp = () => {
  const { push } = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  type Inputs = {
    fullname: string;
    nisn: string;
    email: string;
    password: string;
    confirmPassword: string;
    token: string;
  };

  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
    watch,
    unregister,
    reset,
  } = useForm<Inputs>({
    defaultValues: {
      fullname: "",
      nisn: "",
      email: "",
      password: "",
      confirmPassword: "",
      token: "",
    },
  });

  let FindClass;

  const onSubmit = async (e: any) => {
    if (e.token !== "G4R4") {
      const q = query(
        collection(firestore, "TokenClass"),
        where("token", "==", e.token)
      );
      const snapshot = await getDocs(q);
      interface UserData {
        class: string;
        // Add other properties as needed
      }
      const users = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as UserData),
      }));
      FindClass = users[0].class;
      console.log(FindClass);
      setError("");
      setIsLoading(true);
      console.log(FindClass);

      const res = await fetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          fullname: e.fullname,
          nisn: e.nisn,
          email: e.email,
          class: `${FindClass}`,
          role: "member",
          password: e.password,
          bab1_kuis: "Belum Mengerjakan Kuis Bab 1",
          bab2_kuis: "Belum Mengerjakan Kuis Bab 2",
          bab3_kuis: "Belum Mengerjakan Kuis Bab 3",
          ujian_akhir: "Belum Mengerjakan Ujian Akhir",
        }),
      });
      console.log(res.status);
      if (res.status === 200) {
        setIsLoading(false);
        push("/signin");
      } else {
        setIsLoading(false);
        console.log("catch", e.message);
        if (e === "catch" || e) {
          alert("email sudah digunakan");
        } else if (e.code === "auth/invalid-email") {
          alert("Invalid email");
        } else if (e.code === "auth/weak-password") {
          alert("password lemah");
        } else {
          alert("Ada kesalahan yang tidak diketahui, silahkan coba lagi");
        }
      }
    } else if (e.token === "G4R4") {
      alert("Token Salah atau Tidak Terdaftar, Silahkan Coba Lagi");
    }
  };

  return (
    <main className="auth-register-shell text-black dark:text-white">
      <section className="auth-register-intro">
        <div className="auth-brand-lockup">
          <FaBookOpen className="auth-brand-logo auth-brand-book" aria-hidden="true" />
          <span>Nextskripsi v2</span>
        </div>
        <div className="auth-intro-copy">
          <h1>Belajar Matematika <span>Lebih Mudah</span></h1>
          <p>Tingkatkan pemahamanmu tentang Bilangan Bulat dengan cara yang interaktif dan menyenangkan.</p>
        </div>
        <div className="auth-math-art" aria-hidden="true">
          <span className="auth-math-symbol auth-symbol-plus">＋</span><span className="auth-math-symbol auth-symbol-times">×</span><span className="auth-math-symbol auth-symbol-divide">÷</span>
          <div className="auth-calculator-illustration"><div className="auth-calculator-screen" /><div className="auth-calculator-keys"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
        </div>
        <p className="auth-intro-caption">Platform Pembelajaran Matematika Interaktif untuk Siswa SMP</p>
      </section>
      <section className="auth-register-card">
        <div className="auth-mobile-brand"><Image src={Bilcon} alt="Logo Nextskripsi" className="auth-mobile-brand-logo" /><span>BILANGAN BULAT</span></div>
        <form className="auth-form-stack" onSubmit={handleSubmit(onSubmit)}>
          <h2 className="auth-form-heading">Daftar Akun Siswa<span>Buat akun untuk mulai belajar</span></h2>
          <div className="text-sm font-medium text-gray-900 block dark:text-gray-300">
            <label htmlFor="fullname">Nama Lengkap</label>
            <div>
              <Controller
                name="fullname"
                rules={{
                  required: "Masukkan Nama Lengkap",
                  minLength: {
                    value: 3,
                    message: "Minimal 3 karakter",
                  },
                }}
                control={control}
                render={({ field }) => (
                  <Input
                    placeholder="Nama Lengkap"
                    crossOrigin={undefined}
                    size="lg"
                    {...field}
                    error={Boolean(errors?.fullname?.message)}
                  />
                )}
              />
              {errors?.fullname?.message && (
                <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                  {errors?.fullname?.message}
                </div>
              )}
            </div>
          </div>
          <div className="text-sm font-medium text-gray-900 block dark:text-gray-300">
            <label htmlFor="nisn">NISN</label>
            <div>
              <Controller
                name="nisn"
                rules={{
                  required: "Masukkan NISN",
                  pattern: {
                    value: /^[0-9]{9}$/,
                    message:
                      "NISN tidak sesuai, pastikan NISN adalah angka minimal 10 karakter",
                  },
                }}
                control={control}
                render={({ field }) => (
                  <Input
                    placeholder="NISN"
                    crossOrigin={undefined}
                    size="lg"
                    {...field}
                    error={Boolean(errors?.nisn?.message)}
                  />
                )}
              />
              {errors?.nisn?.message && (
                <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                  {errors?.nisn?.message}
                </div>
              )}
            </div>
          </div>
          <div className="text-sm font-medium text-gray-900 block dark:text-gray-300">
            <label htmlFor="email">Email</label>
            <div>
              <Controller
                name="email"
                rules={{
                  required: "Masukkan Email",
                  pattern: {
                    value: /^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
                    message: "Email tidak sesuai",
                  },
                }}
                control={control}
                render={({ field }) => (
                  <Input
                    placeholder="Email"
                    crossOrigin={undefined}
                    size="lg"
                    {...field}
                    error={Boolean(errors?.email?.message)}
                  />
                )}
              />
              {errors?.email?.message && (
                <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                  {errors?.email?.message}
                </div>
              )}
            </div>
          </div>
          <div className="text-sm font-medium text-gray-900 block dark:text-gray-300">
            <label htmlFor="password">Password</label>
            <div className="auth-password-field">
              <Controller
                name="password"
                control={control}
                rules={{
                  required: "Masukkan Password",
                  minLength: {
                    value: 8,
                    message: "Minimal 8 karakter",
                  },
                }}
                render={({ field }) => (
                  <Input
                    className="w-full pr-12"
                    crossOrigin={undefined}
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    {...field}
                    size="lg"
                    error={Boolean(errors?.password?.message)}
                  />
                )}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} aria-pressed={showPassword} className="auth-password-toggle"
              >
                {showPassword ? <FaEye aria-hidden="true" /> : <FaEyeSlash aria-hidden="true" />}
              </button>
            </div>
            {errors?.password?.message && (
              <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                {errors?.password?.message}
              </div>
            )}
          </div>
          <div className="text-sm font-medium text-gray-900 block dark:text-gray-300">
            <label htmlFor="confirmPassword">Konfirmasi Password</label>
            <div className="auth-password-field">
              <Controller
                name="confirmPassword"
                control={control}
                rules={{
                  required: "Masukkan Konfirmasi Password",
                  validate: (value) =>
                    getValues("password") === value || "Passwords tidak sama",
                }}
                render={({ field }) => (
                  <Input
                    className="flex-1"
                    crossOrigin={undefined}
                    placeholder="Konfirmasi Password"
                    type={showConfirmPassword ? "text" : "password"}
                    {...field}
                    size="lg"
                    error={Boolean(errors?.confirmPassword?.message)}
                  />
                )}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((current) => !current)}
                aria-label={showConfirmPassword ? "Sembunyikan konfirmasi password" : "Tampilkan konfirmasi password"}
                aria-pressed={showConfirmPassword}
                className="auth-password-toggle"
              >
                {showConfirmPassword ? <FaEye aria-hidden="true" /> : <FaEyeSlash aria-hidden="true" />}
              </button>
            </div>
            {errors?.confirmPassword?.message && (
              <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                {errors?.confirmPassword?.message}
              </div>
            )}
          </div>
          <div className="text-sm font-medium text-gray-900 block dark:text-gray-300">
            <label htmlFor="nisn">Token Kelas</label>
            <div>
              <Controller
                name="token"
                rules={{
                  required: "Masukkan Token",
                  minLength: {
                    value: 4,
                    message: "Minimal 4 karakter",
                  },
                }}
                control={control}
                render={({ field }) => (
                  <Input
                    placeholder="Token"
                    crossOrigin={undefined}
                    size="lg"
                    {...field}
                    error={Boolean(errors?.token?.message)}
                  />
                )}
              />
              {errors?.token?.message && (
                <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                  {errors?.token?.message}
                </div>
              )}
            </div>
          </div>
          <button
            disabled={isLoading}
            type="submit"
            className="cursor-pointer w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            {isLoading ? "Loading..." : "Daftar"}
          </button>
          <div className="auth-form-footnote">
            Sudah punya akun?
            <Link
              href="/signin"
              className="ml-1 text-blue-700 hover:underline dark:text-blue-500"
            >
              Login disini
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
};

export default SignUp;
