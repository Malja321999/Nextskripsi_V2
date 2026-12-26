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
import GHome from "../../asset/home.png";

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
        <div className="text-white">
          <h1 className="bg-white p-2 rounded-md text-teal-500 flex justify-start text-left text-2xl font-bold md:w-[412px] w-auto">
            BILANGAN BULAT KELAS VII SMP
          </h1>
          <p className="font-medium flex text-justify md:w-[400px] w-[380px] my-2">
            Pembelajaran online untuk Kelas VII SMP. Media pembelajaran yang
            membuat proses belajar menjadi menyenangkan dan menarik bagi siswa
            dalam mempelajari Bilangan Bulat.
          </p>
          <ul className="flex justify-start items-center gap-2 w-[420px]">
            <li className="flex justify-start items-center">
              <Icon.FaCheckCircle />
              Daring
            </li>
            <li className="flex justify-start items-center text-base">
              <Icon.FaCheckCircle />
              Kapan pun
            </li>
            <li className="flex justify-start items-center">
              <Icon.FaCheckCircle />
              Di mana pun
            </li>
            <li className="flex justify-start items-center">
              <Icon.FaCheckCircle />
              Tanpa batas
            </li>
          </ul>
        </div>
        {/* Image Home */}
        <div className="auth-signin-illustration">
          <div className="mx-auto">
            <Image src={GHome} alt="gambar home" width={350} />
          </div>
        </div>
      </section>
      {/* input login */}
      <section className="auth-signin-form-panel">
        <div className="auth-signin-form-card">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <h2 className="dark:text-white mb-5 text-center text-2xl font-bold leading-9 tracking-tight">
              <div className="w-10 h-10 flex justify-center items-center mx-auto ">
                <Image
                  src={Bilcon}
                  alt="Bilcon"
                  className="mx-auto h-10 w-auto"
                />
              </div>
              <span className="text-black dark:text-white">Login Siswa </span>{" "}
              <br />
              <span className="text-blue-600">BILANGAN BULAT</span>
            </h2>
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
              <div className="relative">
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
                    <Icon.FaEyeSlash className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Icon.FaEye className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors?.password?.message && (
                <div className="h-[1px] p-none m-none text-red-500 text-xs font-medium">
                  {errors?.password?.message}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-5 justify-center items-center">
              <button
                disabled={isLoading}
                type="submit"
                className="auth-primary-button"
              >
                {isLoading ? "Loading..." : "Masuk"}
              </button>
              <Link href="/signin_guru" className="auth-secondary-button">Masuk Sebagai Guru</Link>
            </div>
            <div className="flex justify-center items-center text-sm font-medium text-gray-500 dark:text-gray-300">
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
