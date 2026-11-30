"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "@heroui/react";
// import { signIn } from "@/lib/auth-client";
import { signIn } from "@/app/api/auth/[...all]/auth-client";

function SigninForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get("redirect");
  const redirectTo =
    rawRedirect && rawRedirect.startsWith("/") ? rawRedirect : "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { error: authError } = await signIn.email({
        email,
        password,
        callbackURL: redirectTo,
      });

      if (authError) {
        const message = authError.message || "Invalid email or password";
        setError(message);
        toast.error(message);
        return;
      }

      toast.success("Signed in successfully");
      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      const message = err?.message || "Something went wrong. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border border-white/[0.08] bg-[#1A1A1F] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#665DF5] focus:outline-none";

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#09090B] px-4 py-12 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.07] bg-[#121216] p-7 shadow-xl sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Welcome Back
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Sign in to your HireLoop account
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="signin-email"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Email Address
            </label>
            <input
              id="signin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputBase}
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="signin-password"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="signin-password"
                type={isVisible ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`${inputBase} pr-11`}
              />
              <button
                type="button"
                onClick={() => setIsVisible((prev) => !prev)}
                aria-label={isVisible ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-zinc-400 transition-colors hover:text-zinc-200"
              >
                {isVisible ? (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                    <line x1="2" x2="22" y1="2" y2="22" />
                  </svg>
                ) : (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 h-12 w-full cursor-pointer rounded-xl bg-[#665DF5] text-sm font-semibold text-white transition-colors hover:bg-[#584EE8] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>

          {/* Navigation Option */}
          <div className="mt-2 border-t border-zinc-800 pt-4 text-center text-sm text-zinc-400">
            New to HireLoop?{" "}
            <Link
              href={`/auth/signup?redirect=${encodeURIComponent(redirectTo)}`}
              className="cursor-pointer text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

export default function SigninPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#09090B] text-sm text-zinc-400">
          Loading sign in...
        </div>
      }
    >
      <SigninForm />
    </Suspense>
  );
}
