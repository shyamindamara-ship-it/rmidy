import Link from "next/link";
import type { Metadata } from "next";
import { RmidyLeafMark, RmidySignature } from "@/components/BotanicalIcons";

export const metadata: Metadata = {
  title: "Privacy Policy | Rmidy — My Calm Oil",
  description:
    "Privacy Policy for the Rmidy – My Calm Oil pre-launch waiting list in accordance with GDPR.",
};

export default function PrivacyPolicyPage() {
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
                Legal &amp; Data Protection
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#132A1E]">
                Privacy Policy
              </h1>
              <p className="mt-2 text-sm font-medium text-[#4A6B53]">
                Rmidy – Pre-Launch Waiting List
              </p>
              <p className="mt-1 text-xs text-[#132A1E]/60">
                Last updated: 29 November 2026
              </p>
            </div>

            <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#132A1E]/85">
              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  1. Introduction
                </h2>
                <p className="font-medium text-[#132A1E]">
                  Welcome to Rmidy - My Calm Oil
                </p>
                <p>
                  We respect your privacy and are committed to protecting your
                  personal data in accordance with the General Data Protection
                  Regulation (GDPR) and applicable data protection laws.
                </p>
                <p>
                  This Privacy Policy explains how we collect, use, store and
                  protect your personal data when you visit our website and sign
                  up for the Rmidy waiting list.
                </p>
                <p>
                  Rmidy is currently in its pre-launch phase. Our website allows
                  interested individuals to register their email address to
                  receive information about the upcoming product launch.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  2. Data Controller
                </h2>
                <p>The controller responsible for processing your personal data is:</p>
                <div className="rounded-xl border border-[#C8A96A]/35 bg-[#F7F5EF] p-4 text-sm text-[#132A1E]">
                  <p className="font-semibold">Rmidy</p>
                  <p>Owned by Claudia Hoang</p>
                  {/* <p>Albrecht-Duerer-Str. 61</p>
                  <p>Friedrichshafen</p> */}
                  <p>Germany</p>
                  <p className="mt-2">
                    Email:{" "}
                    <a
                      href="mailto:calm@rmidy.com"
                      className="font-medium text-[#4A6B53] underline hover:text-[#132A1E]"
                    >
                      calm@rmidy.com
                    </a>
                  </p>
                </div>
                <p>
                  Rmidy is currently operated by an independent self-employed
                  individual and is not yet incorporated as a separate legal
                  entity for this landing page.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  3. Personal Data We Collect
                </h2>
                <p>
                  When you register for the Rmidy waiting list, we collect only
                  the following personal information:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Email address.</li>
                </ul>
                <p>
                  For the purpose of managing and documenting your registration,
                  we may also process technical registration information, such as
                  the date and time of registration, email confirmation status
                  and consent records.
                </p>
                <p>
                  We do not intentionally collect additional personal information
                  through the waiting list form.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  4. Purpose of Data Processing
                </h2>
                <p>
                  Your email address is collected exclusively for the following
                  purposes:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>To register you for the Rmidy waiting list.</li>
                  <li>To send you information about the upcoming Rmidy launch.</li>
                  <li>To notify you when Rmidy becomes available.</li>
                  <li>
                    To provide relevant early access information and launch
                    announcements.
                  </li>
                </ul>
                <p>
                  Your email address will not be used for unrelated marketing
                  purposes without obtaining separate consent where required.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  5. Legal Basis for Processing
                </h2>
                <p>
                  We process your email address based on your voluntary consent
                  under Article 6(1)(a) GDPR.
                </p>
                <p>
                  By submitting the registration form and confirming your email
                  address through our Double Opt-in process, you give your
                  consent to receive the communications described in this Privacy
                  Policy.
                </p>
                <p>You may withdraw your consent at any time.</p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  6. Email Confirmation and Double Opt-in
                </h2>
                <p>
                  To verify that the email address belongs to you, we use a
                  Double Opt-in process.
                </p>
                <p>
                  After submitting your email address, you will receive a
                  confirmation email containing a verification link.
                </p>
                <p>Your registration will only be activated once you click that link.</p>
                <p>
                  This process helps prevent unauthorised registrations and
                  allows us to document your consent.
                </p>
                <p>
                  Unconfirmed registrations will be deleted after 7 days, unless
                  a shorter period is technically or operationally appropriate.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  7. Data Storage and Retention
                </h2>
                <p>
                  We retain your email address only for as long as necessary to
                  fulfil the purposes described in this Privacy Policy.
                </p>
                <p>Your email address will remain on the Rmidy waiting list until:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>You withdraw your consent or unsubscribe; or</li>
                  <li>
                    The waiting list is no longer required for the purposes
                    described above.
                  </li>
                </ul>
                <p>
                  We will periodically review stored registrations and delete
                  data that is no longer necessary.
                </p>
                <p>
                  Where necessary, limited information may be retained to
                  document consent or demonstrate compliance with legal
                  obligations.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  8. Third-Party Service Providers
                </h2>
                <p>
                  To operate the Rmidy website and manage the waiting list, we may
                  use third-party service providers, including:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Website hosting providers.</li>
                  <li>Email delivery and mailing list providers.</li>
                  <li>Technical infrastructure providers.</li>
                </ul>
                <p>
                  These providers may process personal data on our behalf and
                  only to the extent necessary to provide their services.
                </p>
                <p>
                  Where required, appropriate Data Processing Agreements (DPAs)
                  will be concluded in accordance with Article 28 GDPR.
                </p>
                <p>
                  The specific providers will be identified in this Privacy
                  Policy once selected.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  9. International Data Transfers
                </h2>
                <p>
                  If personal data is transferred outside the European Economic
                  Area (EEA), we will ensure that appropriate safeguards are
                  implemented in accordance with the GDPR.
                </p>
                <p>
                  These may include an adequacy decision by the European
                  Commission or Standard Contractual Clauses, where applicable.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  10. Your Rights Under GDPR
                </h2>
                <p>You have the following rights regarding your personal data:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Right of access to your personal data.</li>
                  <li>Right to rectification of inaccurate data.</li>
                  <li>Right to erasure.</li>
                  <li>Right to restriction of processing.</li>
                  <li>Right to data portability, where applicable.</li>
                  <li>Right to withdraw your consent at any time.</li>
                  <li>
                    Right to lodge a complaint with a competent data protection
                    supervisory authority.
                  </li>
                </ul>
                <p>
                  To exercise any of these rights, please contact us at:{" "}
                  <a
                    href="mailto:data@rmidy.com"
                    className="font-medium text-[#4A6B53] underline hover:text-[#132A1E]"
                  >
                    data@rmidy.com
                  </a>
                </p>
                <p>
                  You also have the right to lodge a complaint with the
                  competent supervisory authority.
                </p>
                <p>
                  If you are based in Germany, you may contact the data
                  protection authority responsible for your place of residence or
                  business establishment.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  11. Data Security
                </h2>
                <p>
                  We implement appropriate technical and organisational measures
                  to protect your personal data against unauthorised access,
                  accidental loss, alteration or disclosure.
                </p>
                <p>
                  Access to waiting list information is restricted to what is
                  necessary for operating Rmidy.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  12. Cookies and Website Technologies
                </h2>
                <p>
                  Our intention is to keep the Rmidy landing page simple and
                  privacy-friendly.
                </p>
                <p>
                  If we use cookies, analytics tools, tracking technologies or
                  embedded third-party services, these will be assessed in
                  accordance with applicable data protection and
                  telecommunications privacy laws.
                </p>
                <p>
                  Where consent is legally required, it will be obtained before
                  the relevant technology is activated.
                </p>
                <p>
                  Further information is available in our{" "}
                  <Link
                    href="/cookie-policy"
                    className="font-medium text-[#4A6B53] underline hover:text-[#132A1E]"
                  >
                    Cookie Policy
                  </Link>
                  .
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  13. Changes to This Privacy Policy
                </h2>
                <p>
                  We may update this Privacy Policy when necessary to reflect
                  changes in our services, technical infrastructure or
                  applicable legal requirements.
                </p>
                <p>The latest version will always be published on this website.</p>
              </section>

              <section className="space-y-2.5">
                <h2 className="font-serif text-2xl font-medium text-[#132A1E]">
                  14. Contact
                </h2>
                <p>
                  For questions regarding this Privacy Policy or the processing
                  of your personal data, please contact:
                </p>
                <div className="rounded-xl border border-[#C8A96A]/35 bg-[#F7F5EF] p-4 text-sm text-[#132A1E]">
                  <p className="font-semibold">Claudia Hoang</p>
                  <p>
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
                  <p>Germany</p>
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
            <Link href="/privacy-policy" className="text-[#D9BE84] underline">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#D9BE84] transition-colors">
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
