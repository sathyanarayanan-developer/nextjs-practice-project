"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export function LoginForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.replace("/");
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label
          className="mb-2 block text-xs font-medium text-[#344054]"
          htmlFor="email"
        >
          Email address
        </label>
        <input
          autoComplete="email"
          className="h-11 w-full rounded-lg border border-[#dfe3e8] bg-white px-3.5 text-sm text-[#344054] outline-none transition focus:border-[#80a878] focus:ring-4 focus:ring-[#e7f1e4]"
          id="email"
          name="email"
          placeholder="you@company.com"
          required
          type="email"
        />
      </div>

      <div>
        <label
          className="mb-2 block text-xs font-medium text-[#344054]"
          htmlFor="password"
        >
          Password
        </label>
        <input
          autoComplete="current-password"
          className="h-11 w-full rounded-lg border border-[#dfe3e8] bg-white px-3.5 text-sm text-[#344054] outline-none transition focus:border-[#80a878] focus:ring-4 focus:ring-[#e7f1e4]"
          id="password"
          name="password"
          placeholder="Enter your password"
          required
          type="password"
        />
      </div>

      <label className="flex items-center gap-2.5 text-xs text-[#667085]">
        <input
          className="h-4 w-4 rounded border-[#d0d5dd] accent-[#315d3b]"
          name="remember"
          type="checkbox"
        />
        Remember me
      </label>

      <button
        className="flex h-11 w-full items-center justify-center rounded-lg bg-[#315d3b] text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#254b2f] focus:outline-none focus:ring-4 focus:ring-[#dcebd8]"
        type="submit"
      >
        Sign in
      </button>

    </form>
  );
}
