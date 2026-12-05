import Link from "next/link";
import type { Metadata } from "next";
import { RmidyLeafMark, RmidySignature } from "@/components/BotanicalIcons";

export const metadata: Metadata = {
  title: "Cookie Policy | Rmidy — My Calm Oil",
  description:
    "Cookie Policy for Rmidy – My Calm Oil, outlining our simple and privacy-friendly approach to cookies and website technologies.",
};

export default function CookiePolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#132A1E] text-[#FAF9F6] overflow-x-clip">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#C8A96A]/15 bg-[#132A1E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C8A96A]/45 bg-[#1B3B2B] text-[#D9BE84] transition-transform group-hover:scale-105">
              <RmidyLeafMark className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <RmidySignature className="h-8 sm:h-9 w-auto text-[#D9BE84]" />
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#C8A96A]/50 bg-[#C8A96A]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#D9BE84] transition-all hover:bg-[#C8A96A] hover:text-[#132A1E]"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Main Document */}
      <main className="flex-1 bg-[#F7F5EF] py-12 sm:py-16 text-[#132A1E]">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-2xl sm:rounded-3xl border border-[#132A1E]/10 bg-[#FAF9F6] p-6 sm:p-10 shadow-sm">
            <div className="border-b border-[#132A1E]/10 pb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A6B53]">
                Legal &amp; Website Technologies
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#132A1E]">
                Cookie Policy
              </h1>
              <p className="mt-2 text-sm font-medium text-[#4A6B53]">
                Rmidy – My Calm Oil
              </p>
              <p className="mt-1 text-xs text-[#132A1E]/60">
                Last updated: 29 November 2026
              </p>
            </div>

            <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#132A1E]/85">
              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  1. Our Privacy-Friendly Approach
                </h2>
                <p>
                  Our intention is to keep the Rmidy landing page simple and
                  privacy-friendly. We respect your privacy and process data in
                  accordance with the General Data Protection Regulation (GDPR)
                  and applicable telecommunications privacy laws.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  2. What Are Cookies?
                </h2>
                <p>
                  Cookies are small text files stored on your device by your web
                  browser when you visit a website. Similar technologies (such
                  as local storage) may also be used to ensure a website
                  functions reliably.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  3. Cookies and Technologies We Use
                </h2>
                <p>
                  During the pre-launch phase of Rmidy, this landing page is
                  designed to operate without unnecessary tracking or
                  advertising cookies.
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong className="font-semibold text-[#132A1E]">
                      Strictly Necessary Technical Operation:
                    </strong>{" "}
                    Only essential technical functions required to deliver the
                    website securely and process your voluntary waiting list
                    registration may be used.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#132A1E]">
                      Analytics, Tracking &amp; Third-Party Services:
                    </strong>{" "}
                    If we introduce cookies, analytics tools, tracking
                    technologies, or embedded third-party services in the future,
                    they will be assessed in accordance with applicable data
                    protection and telecommunications privacy laws.
                  </li>
                </ul>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  4. Consent Requirement
                </h2>
                <p>
                  Where consent is legally required for any non-essential
                  cookies or website technologies, your explicit consent will be
                  obtained before the relevant technology is activated. You may
                  withdraw your consent at any time.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  5. Managing Cookies in Your Browser
                </h2>
                <p>
                  You can configure your browser settings at any time to block,
                  restrict, or delete cookies. Please note that disabling
                  strictly necessary technical features could affect how some
                  websites function.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  6. Updates to This Cookie Policy
                </h2>
                <p>
                  We may update this Cookie Policy when necessary to reflect
                  changes in our services, technical infrastructure, or
                  applicable legal requirements. Further information about any
                  newly introduced technologies will always be published on this
                  website.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  7. Contact
                </h2>
                <p>
                  If you have questions regarding this Cookie Policy or our{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-medium text-[#4A6B53] underline hover:text-[#132A1E]"
                  >
                    Privacy Policy
                  </Link>
                  , please contact:
                </p>
                <div className="rounded-xl border border-[#C8A96A]/35 bg-[#F7F5EF] p-4 text-sm text-[#132A1E]">
                  <p className="font-semibold">Rmidy — Claudia Hoang</p>
                  <p>Albrecht-Duerer-Str. 61, Friedrichshafen, Germany</p>
                  <p className="mt-1">
                    Email:{" "}
                    <a
                      href="mailto:data@rmidy.com"
                      className="font-medium text-[#4A6B53] underline hover:text-[#132A1E]"
                    >
                      data@rmidy.com
                    </a>{" "}
                    (or{" "}
                    <a
                      href="mailto:calm@rmidy.com"
                      className="font-medium text-[#4A6B53] underline hover:text-[#132A1E]"
                    >
                      calm@rmidy.com
                    </a>
                    )
                  </p>
                </div>
              </section>
            </div>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#C8A96A]/15 bg-[#0D1F16] py-7 text-xs text-[#8CA492]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-4 text-center sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px] uppercase tracking-wider">
            <Link href="/privacy-policy" className="hover:text-[#D9BE84] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="text-[#D9BE84] underline">
              Cookie Policy
            </Link>
          </div>
          <p className="tracking-wider uppercase text-[10px] sm:text-[11px]">
            Copyright © 2026 Rmidy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
