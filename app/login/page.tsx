import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Sign in | Taskflow",
  description: "Sign in to your Taskflow workspace.",
};

function BrandMark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b8ed80] text-[#183323]">
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="m8 12 2.5 2.5L16 9" />
      </svg>
    </span>
  );
}

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-[#f6f8fa] lg:grid-cols-[1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-[#14251f] px-12 py-10 text-white lg:flex lg:flex-col xl:px-20">
        <Link
          className="relative z-10 inline-flex w-fit items-center gap-3"
          href="/"
        >
          <BrandMark />
          <span className="text-[16px] font-semibold tracking-tight">
            taskflow
          </span>
        </Link>

        <div className="relative z-10 my-auto max-w-lg py-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#b8ed80]">
            Your team, in sync
          </p>
          <h1 className="text-5xl font-semibold leading-[1.12] tracking-[-0.05em] xl:text-6xl">
            Make space for your best work.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
            Bring tasks, people, and progress together in one calm, clear
            workspace.
          </p>
          <div className="mt-12 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b8ed80]/10 text-[#b8ed80]">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-5 5" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium">A clearer view of work</p>
              <p className="mt-1 text-xs text-white/50">
                Keep every project moving forward.
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/35">
          © 2026 Taskflow. Built for teams that get things done.
        </p>
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -right-36 h-[460px] w-[460px] rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 h-[320px] w-[320px] rounded-full border border-white/[0.06]"
        />
      </section>

      <section className="flex min-h-screen flex-col px-5 py-7 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between lg:justify-end">
          <Link className="inline-flex items-center gap-2.5 lg:hidden" href="/">
            <BrandMark />
            <span className="text-sm font-semibold tracking-tight text-[#182230]">
              taskflow
            </span>
          </Link>
          <p className="text-xs text-[#667085]">
            New to Taskflow?{" "}
            <span className="font-semibold text-[#315d3b]">
              Ask your admin
            </span>
          </p>
        </div>

        <div className="mx-auto my-auto w-full max-w-[390px] py-12">
          <div className="mb-8">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.13em] text-[#769171]">
              Welcome back
            </p>
            <h2 className="text-[30px] font-semibold tracking-[-0.045em] text-[#182230]">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm text-[#7b8797]">
              Enter your details to access your workspace.
            </p>
            <p className="mt-4 rounded-lg border border-[#dcebd8] bg-[#f3f8f0] px-3.5 py-3 text-xs leading-5 text-[#496b43]">
              Demo mode: use any valid email and a non-empty password. This
              screen does not provide real authentication.
            </p>
          </div>

          <LoginForm />

          <p className="mt-8 text-center text-xs leading-5 text-[#98a2b3]">
            By continuing, you agree to Taskflow&apos;s{" "}
            <span className="font-medium text-[#667085]">Terms of Service</span>{" "}
            and <span className="font-medium text-[#667085]">Privacy Policy</span>.
          </p>
        </div>

        <div className="flex justify-center">
          <Link
            className="text-xs font-medium text-[#667085] transition-colors hover:text-[#315d3b]"
            href="/"
          >
            Back to dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
