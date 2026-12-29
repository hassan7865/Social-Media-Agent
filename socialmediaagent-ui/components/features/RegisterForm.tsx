"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, Lock, Mail, Newspaper, User } from "lucide-react";
import { useState } from "react";

import { useCreateAuth } from "@/hooks/useAuth";
import { RegisterInput, registerSchema } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm() {
  const router = useRouter();
  const { mutateAsync, isPending } = useCreateAuth();
  const form = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (values: RegisterInput) => {
    await mutateAsync(values);
    router.push("/login");
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#FBF9F5] text-[#111315] lg:grid-cols-12">
      <aside className="hidden flex-col justify-between bg-[#123D28] p-10 text-[#FBF9F5] lg:col-span-6 lg:flex xl:p-14">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-sm border border-[#22C55E]/40 bg-[#1B4D35] text-white">
            <Newspaper className="size-4" />
          </span>
          <span className="font-[family-name:var(--font-source-serif)] text-xl font-bold tracking-tight">
            SocialAgent
          </span>
        </Link>

        <div className="max-w-lg space-y-6">
          <h1 className="font-[family-name:var(--font-source-serif)] text-4xl font-bold leading-[1.08] tracking-tight text-white xl:text-5xl">
            Build your brand&apos;s personal newsroom.
          </h1>
          <p className="text-base leading-relaxed text-[#C2D4C8]">
            Set your voice once, draft effortlessly with AI, and schedule cohesive posts across every connected channel.
          </p>
          <ul className="space-y-3 border-t border-[#25593E] pt-6">
            {[
              "Persistent Brand Voice & company positioning",
              "TipTap rich-text composer with live platform previews",
              "Weekly editorial calendar & performance insights",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#E2ECE5]">
                <CheckCircle2 className="size-4 shrink-0 text-[#4ADE80]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <footer className="flex items-center justify-between border-t border-[#25593E] pt-6 font-mono text-[11px] text-[#A3BFA9]">
          <span>© 2026 SocialAgent</span>
          <div className="flex gap-4">
            <Link href="/help-center" className="hover:text-white">Help Center</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/terms-of-service" className="hover:text-white">Terms</Link>
          </div>
        </footer>
      </aside>

      <main className="flex flex-col items-center justify-center px-6 py-12 lg:col-span-6">
        <div className="mb-8 flex w-full max-w-md items-center justify-between lg:hidden">
          <Link href="/" className="font-[family-name:var(--font-source-serif)] text-xl font-bold text-[#14532D]">
            SocialAgent
          </Link>
          <Link href="/login" className="text-sm font-semibold text-[#14532D]">Sign In</Link>
        </div>

        <div className="w-full max-w-md rounded-sm border border-[#D8D3C8] bg-white p-7 sm:p-9">
          <div className="mb-6 border-b border-[#EAE6DC] pb-5">
            <h2 className="font-[family-name:var(--font-source-serif)] text-2xl font-bold tracking-tight text-[#111315]">
              Create Account
            </h2>
            <p className="mt-1 text-sm text-[#4B524C]">
              Start curating and scheduling across all platforms.
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="full_name" className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4B524C]">
                Full Name
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6B7268]" />
                <Input
                  id="full_name"
                  {...form.register("full_name")}
                  placeholder="Maya Lin"
                  className="h-10 rounded-sm border-[#D8D3C8] bg-[#FBF9F5] pl-9"
                />
              </div>
              {form.formState.errors.full_name ? (
                <p className="text-xs text-[#C83226]">{form.formState.errors.full_name.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4B524C]">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6B7268]" />
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  placeholder="maya@company.com"
                  className="h-10 rounded-sm border-[#D8D3C8] bg-[#FBF9F5] pl-9"
                />
              </div>
              {form.formState.errors.email ? (
                <p className="text-xs text-[#C83226]">{form.formState.errors.email.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4B524C]">
                Password
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6B7268]" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  {...form.register("password")}
                  placeholder="••••••••"
                  className="h-10 rounded-sm border-[#D8D3C8] bg-[#FBF9F5] pl-9 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7268] hover:text-[#111315]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {form.formState.errors.password ? (
                <p className="text-xs text-[#C83226]">{form.formState.errors.password.message}</p>
              ) : null}
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="h-10 w-full gap-2 rounded-sm bg-[#14532D] text-sm font-semibold text-white hover:bg-[#166534]"
            >
              {isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Creating account…
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-6 border-t border-[#EAE6DC] pt-5 text-center text-sm text-[#4B524C]">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#14532D] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
