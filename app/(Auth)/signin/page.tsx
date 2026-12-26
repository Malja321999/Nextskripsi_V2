"use client";
import Bilcon from "../../asset/Bilcon.svg";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { Input } from "@material-tailwind/react";
import { useForm, Controller } from "react-hook-form";
import { collection, getDocs, query, where } from "firebase/firestore";
import { firestore } from "@/app/lib/firebase/init";
import * as Icon from "react-icons/fa";

const SignIn = ({ searchParams }: any) => {
  const { push } = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const callbackUrl = searchParams?.callbackUrl || "/HomePage";

  type Inputs = {
    fullname: string;
    nisn: string;
    password: string;
    confirmPassword: string;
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
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (e: any) => {
    setError("");
    setIsLoading(true);
    console.log(e.nisn, e.password);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: e.email,
        nisn: e.nisn,
        password: e.password,
        callbackUrl: callbackUrl,
      });
      if (!res?.error) {
        setIsLoading(false);
        const q = query(
          collection(firestore, "users"),
          where("nisn", "==", e.nisn)
        );
        const shapshot = await getDocs(q);
        const user = shapshot.docs.map((doc) => ({
          id: doc.id,
          role: doc.data().role,
        }));
        console.log(user[0]?.role);
        if (user[0]?.role === "admin") {
          push("/halaman_guru/data_siswa");
        } else if (user[0]?.role === "member") {
          push(callbackUrl);
        }
      } else {
        setIsLoading(false);
        console.log(res);
        if (res.status === 401) {
          setError("NISN atau Password salah");
          alert("NISN atau Password salah");
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <main className="auth-signin-shell">
      {/* pengenalan aplikasi */}
      <section className="auth-signin-intro">
        <div className="auth-brand-lockup">
          <Icon.FaBookOpen className="auth-brand-logo auth-brand-book" aria-hidden="true" />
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
      </section>
      {/* input login */}
      <section className="auth-signin-form-panel">
        <div className="auth-signin-form-card">
          <div className="auth-mobile-brand"><Image src={Bilcon} alt="Logo Nextskripsi" className="auth-mobile-brand-logo" /><span>BILANGAN BULAT</span></div>
          <form className="auth-form-stack" onSubmit={handleSubmit(onSubmit)}>
            <h2 className="auth-form-heading">Selamat Datang, Siswa!<span>Masuk untuk melanjutkan belajar</span></h2>
            <div className="text-sm font-medium text-gray-900 block mb-2 dark:text-gray-300">
              <label htmlFor="nisn">NISN</label>
              <div className="text-black dark:text-white">
                <Controller
                  name="nisn"
                  rules={{
                    required: "Mohon Masukkan NISN Anda",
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
            <div className="text-sm font-medium text-gray-900 block mb-2 dark:text-gray-300">
              <label htmlFor="password">Password</label>
              <div className="auth-password-field">
                <Controller
                  name="password"
                  control={control}
                  rules={{
                    required: "Masukkan Password Anda",
                    minLength: {
                      value: 8,
                      message: "Password minimal 8 karakter",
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
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-blue-gray-50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {showPassword ? (
                    <Icon.FaEye className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Icon.FaEyeSlash className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors?.password?.message && (
                <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                  {errors?.password?.message}
                </div>
              )}
            </div>
            <div className="auth-form-actions">
              <button
                disabled={isLoading}
                type="submit"
                className="auth-primary-button"
              >
                {isLoading ? "Loading..." : "Masuk"}
              </button>
              <Link href="/signin_guru" className="auth-secondary-button">Masuk Sebagai Guru</Link>
            </div>
            <div className="auth-form-footnote">
              Belum punya akun?
              <Link
                href="signup"
                className="ml-1 text-blue-700 hover:underline dark:text-blue-500"
              >
                Buat Akun
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default SignIn;
