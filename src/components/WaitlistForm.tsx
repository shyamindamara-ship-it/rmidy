"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

interface WaitlistFormProps {
  id?: string;
}

export function WaitlistForm({ id }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!agreed) {
      setStatus("error");
      setErrorMessage("Please agree to receive updates and accept the Privacy Policy.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    setTimeout(() => {
      setStatus("success");
    }, 450);
  };

  if (status === "success") {
    return (
      <div
        id={id}
        className="w-full max-w-md rounded-2xl border border-[#C8A96A]/50 bg-[#1B3B2B]/90 px-4 py-4 sm:px-5 text-left backdrop-blur-md shadow-lg"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C8A96A] text-[#132A1E] text-xs font-bold">
            ✓
          </span>
          <div className="min-w-0">
            <p className="font-serif text-lg font-semibold text-[#FAF9F6]">
              Welcome to the Rmidy Calm Circle
            </p>
            <p className="mt-0.5 text-sm text-[#EDE8DC]/85 break-words">
              We&apos;ve reserved early access for{" "}
              <span className="font-medium text-[#D9BE84]">{email}</span>. Please
              check your inbox to confirm your registration.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={handleSubmit} className="w-full max-w-md text-left" noValidate>
      <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-2xl border border-[#C8A96A]/40 bg-[#1B3B2B]/75 backdrop-blur-md focus-within:border-[#D9BE84] transition-colors shadow-lg">
        <label htmlFor={`${id ?? "waitlist"}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id ?? "waitlist"}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Enter your email address"
          className="w-full flex-1 bg-transparent px-3 py-2.5 sm:px-3.5 sm:py-2.5 text-base sm:text-sm text-[#FAF9F6] placeholder:text-[#8CA492] focus:outline-none"
          required
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="cursor-pointer min-h-[42px] shrink-0 rounded-xl bg-gradient-to-r from-[#D9BE84] via-[#C8A96A] to-[#B89452] px-5 py-2.5 text-sm font-semibold tracking-wide text-[#132A1E] shadow-md transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-70"
        >
          {status === "submitting" ? "Joining..." : "Join the waiting list"}
        </button>
      </div>

      {/* Interactive GDPR Consent Checkbox (unchecked by default) */}
      <label
        htmlFor={`${id ?? "waitlist"}-consent`}
        className="mt-3 flex items-start gap-2.5 cursor-pointer select-none pl-1"
      >
        <input
          id={`${id ?? "waitlist"}-consent`}
          type="checkbox"
          checked={agreed}
          onChange={(e) => {
            setAgreed(e.target.checked);
            if (status === "error") setStatus("idle");
          }}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#C8A96A]/60 bg-[#1B3B2B] accent-[#C8A96A]"
        />
        <span className="text-[11px] sm:text-xs leading-relaxed text-[#EDE8DC]/80">
          I agree to receive email updates about the upcoming Rmidy launch,
          including product availability and early access information. I can
          withdraw my consent at any time. I have read and agree to the{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-[#D9BE84] underline underline-offset-2 hover:text-[#FAF9F6]"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {status === "error" && errorMessage && (
        <p className="mt-2 text-xs text-[#E5A93C] pl-1">{errorMessage}</p>
      )}
      <p className="mt-2 text-xs text-[#8CA492] pl-1">
        No spam. Unsubscribe at any time.
      </p>
    </form>
  );
}
