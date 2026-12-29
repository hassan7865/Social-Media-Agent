"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Newspaper } from "lucide-react";
import { useState } from "react";

import { useUpdateAuth } from "@/hooks/useAuth";
import { LoginInput, loginSchema } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const { mutateAsync, isPending } = useUpdateAuth();
  const form = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (values: LoginInput) => {
    await mutateAsync(values);
    router.push("/posts");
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
            Editorial discipline for every social channel.
          </h1>
          <p className="text-base leading-relaxed text-[#C2D4C8]">
            Align your brand voice, draft with AI, preview across LinkedIn, X, Instagram, and Facebook, and publish from one calm newsroom.
          </p>
          <div className="border-t border-[#25593E] pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3BFA9]">
              Active Edition · Multi-Platform Desk
            </p>
          </div>
        </div>

        <footer className="flex items-center justify-between border-t border-[#25593E] pt-6 font-mono text-[11px] text-[#A3BFA9]">
          <span>© 2026 SocialAgent</span>
          <div className="flex gap-4">
            <Link href="/help-center" className="hover:text-white">Help Center</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
          </div>
        </footer>
      </aside>

      <main className="flex flex-col items-center justify-center px-6 py-12 lg:col-span-6">
        <div className="mb-8 flex w-full max-w-md items-center justify-between lg:hidden">
          <Link href="/" className="font-[family-name:var(--font-source-serif)] text-xl font-bold text-[#14532D]">
            SocialAgent
          </Link>
          <Link href="/register" className="text-sm font-semibold text-[#14532D]">Get Started</Link>
        </div>

        <div className="w-full max-w-md rounded-sm border border-[#D8D3C8] bg-white p-7 sm:p-9">
          <div className="mb-6 border-b border-[#EAE6DC] pb-5">
            <h2 className="font-[family-name:var(--font-source-serif)] text-2xl font-bold tracking-tight text-[#111315]">
              Sign in to Newsroom
            </h2>
            <p className="mt-1 text-sm text-[#4B524C]">
              Continue drafting and scheduling your brand&apos;s posts.
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                  placeholder="you@company.com"
                  className="h-10 rounded-sm border-[#D8D3C8] bg-[#FBF9F5] pl-9"
                />
              </div>
              {form.formState.errors.email ? (
                <p className="text-xs text-[#C83226]">{form.formState.errors.email.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4B524C]">
                  Password
                </Label>
                <Link href="/help-center" className="text-xs font-medium text-[#14532D] hover:underline">
                  Need help?
                </Link>
              </div>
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
                  Signing in…
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-6 border-t border-[#EAE6DC] pt-5 text-center text-sm text-[#4B524C]">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-[#14532D] hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
