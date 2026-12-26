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
          <p>Kelola pembelajaran dengan lebih efektif dan efisien bersama Nextskripsi v2.</p>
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
            <h2 className="auth-form-heading">Selamat Datang, Guru!<span>Masuk untuk mengelola pembelajaran</span></h2>
            <div className="text-sm font-medium text-gray-900 block mb-2 dark:text-gray-300">
              <label htmlFor="nisn">NIP</label>
              <div>
                <Controller
                  name="nisn"
                  rules={{
                    required: "Mohon Masukkan NIP Anda",
                    pattern: {
                      value: /^[0-9]{9}$/,
                      message:
                        "NIP tidak sesuai, pastikan NIP adalah angka minimal 10 karakter",
                    },
                  }}
                  control={control}
                  render={({ field }) => (
                    <Input
                      placeholder="NIP"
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
              <Link href="/signin" className="auth-secondary-button">Masuk Sebagai Siswa</Link>
            </div>
            {/*  <hr />
            <button
              type="button"
              onClick={() => signIn("google")}
              className="flex justify-center items-center w-full text-black bg-white border border-gray-400 hover:bg-blue-100 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center  dark:hover:bg-blue-100 dark:focus:ring-blue-800"
            >
              <span className="flex justify-between items-center px-[5px]">
                <FcGoogle className="w-5 h-5 mr-1" />
                Login with Google
              </span>
            </button> */}
            <div className="auth-form-footnote">
              Belum punya akun?
              <Link
                href="signup_guru"
                className="ml-1 text-blue-700 hover:underline dark:text-blue-500"
              >
                Buat Akun
              </Link>
            </div>
            {/* 
            <div className="flex justify-between items-center ">
              <div className=" bg-[#ccd0d5] rounded-md w-[8rem] h-[0.5px]"></div>
              <h1 className="text-black dark:text-white">OR</h1>
              <div className=" bg-[#ccd0d5] rounded-md w-[8rem] h-[0.5px]"></div>
            </div>
            <div className="flex justify-center items-center">
              <Link
                href={"/signinAdmin"}
                className="text-blue-700 hover:underline dark:text-blue-500 text-center text-sm font-medium"
              >
                Masuk Sebagai Guru
              </Link>
            </div> */}
          </form>
        </div>
      </section>
    </main>
  );
};

export default SignIn;
