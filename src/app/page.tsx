import Image from "next/image";
import Link from "next/link";
import {
  CitrusBlossomIcon,
  DropletIcon,
  HomeCalmIcon,
  InhaleIcon,
  RmidyLeafMark,
  RmidySignature,
  SwissPineIcon,
  TravelIcon,
} from "@/components/BotanicalIcons";
import { WaitlistForm } from "@/components/WaitlistForm";

const RITUAL_MOMENTS = [
  {
    icon: DropletIcon,
    title: "On Pulse Points",
    description: "Apply gently on the inside of your arms, wrists, or hands.",
  },
  {
    icon: InhaleIcon,
    title: "Limbic Breath",
    description: "Inhale deeply to connect directly to the limbic nervous system.",
  },
  {
    icon: TravelIcon,
    title: "During Travel",
    description: "A grounding, pocket-ready ritual for flights and busy commutes.",
  },
  {
    icon: HomeCalmIcon,
    title: "Peak Stress Reset",
    description: "Restore balance at home or work whenever stress spikes.",
  },
];

const CORE_PROMISES = [
  "Easy to Apply",
  "Non-Addictive & Non-Hormonal",
  "Adjustable Intensity",
  "Skin & Aromatherapy",
  "Suitable for Everyone, Anywhere",
];

const WELLNESS_DRIVERS = [
  {
    title: "Stress Relief",
    detail: "Overwhelmed minds seek natural, immediate calm.",
  },
  {
    title: "Natural Wellness",
    detail: "A return to pure, plant-based botanical solutions.",
  },
  {
    title: "Self Care",
    detail: "Prioritizing daily me-time and emotional well-being.",
  },
  {
    title: "Longevity",
    detail: "Investing today for a healthier, calmer tomorrow.",
  },
  {
    title: "Daily Rituals",
    detail: "Small mindful moments that create lasting impact.",
  },
  {
    title: "Holistic Living",
    detail: "Mind, body, and spirit aligned in natural harmony.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#C8A96A]/15 bg-[#132A1E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3.5">
          <a href="#" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C8A96A]/45 bg-[#1B3B2B] text-[#D9BE84] transition-transform group-hover:scale-105">
              <RmidyLeafMark className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <RmidySignature className="h-8 sm:h-9 w-auto text-[#D9BE84]" />
          </a>

          <a
            href="#waitlist-section"
            className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#C8A96A]/60 bg-[#C8A96A]/10 px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D9BE84] transition-all hover:bg-[#C8A96A] hover:text-[#132A1E]"
          >
            Join Waitlist
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION — Deep Pine Green & Champagne Gold */}
        <section className="relative overflow-hidden bg-[#132A1E] pt-3 pb-10 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
          {/* Ambient radial botanical glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -left-40 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] rounded-full bg-[#254D38]/60 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-0 h-[360px] w-[360px] sm:h-[420px] sm:w-[420px] rounded-full bg-[#C8A96A]/10 blur-[120px]"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-5 sm:gap-10 px-4 sm:px-6 lg:grid-cols-12">
            {/* Hero Bottle Visual — Shown first on mobile so product is immediately above the fold */}
            <div className="order-first lg:order-last lg:col-span-6 flex justify-center lg:justify-end min-w-0">
              <div className="relative w-full max-w-xl">
                <div className="relative aspect-[16/10] lg:aspect-[5/4] overflow-hidden rounded-2xl sm:rounded-3xl gold-ring-glow bg-[#0D1F16]">
                  <Image
                    src="/images/rmidy-hero-v2.jpg"
                    alt="Rmidy My Calm Oil — Dark emerald glass dropper bottle surrounded by Swiss pine branches and white citrus blossoms"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F16]/80 via-transparent to-transparent" />

                  {/* Floating Bottle Specs Pill */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-5 sm:right-5 flex items-center justify-between gap-2 rounded-xl sm:rounded-2xl border border-[#C8A96A]/35 bg-[#132A1E]/85 px-3 py-1.5 sm:px-4 sm:py-2.5 backdrop-blur-md">
                    <div className="min-w-0">
                      <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#D9BE84]">
                        Essence Oil Blend
                      </p>
                      <p className="font-serif text-sm sm:text-lg font-medium text-[#FAF9F6] truncate">
                        My Calm Oil • 50 ml
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#C8A96A]/50 bg-[#C8A96A]/15 px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[11px] sm:text-xs font-semibold text-[#F3E5C2]">
                      ~24,90 €
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Left Copy & Waitlist */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A96A]/35 bg-[#1B3B2B]/80 px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#D9BE84]">
                <RmidyLeafMark className="h-3.5 w-3.5 shrink-0" />
                <span>Nature&apos;s Touch • Your Calm Return</span>
              </div>

              <div className="space-y-1.5 sm:space-y-2.5">
                <h1 className="font-serif text-[2.5rem] sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.06] tracking-tight text-[#FAF9F6]">
                  You Are{" "}
                  <span className="italic gold-gradient-text font-semibold">
                    Calm
                  </span>{" "}
                  Again.
                </h1>
                <p className="font-serif text-lg sm:text-2xl italic text-[#EDE8DC]/85">
                  &ldquo;An old secret — newly formulated.&rdquo;
                </p>
              </div>

              <p className="max-w-xl text-sm sm:text-lg leading-relaxed text-[#EDE8DC]/80">
                We paired an ancient botanical secret with alpine wisdom.{" "}
                <strong className="font-semibold text-[#FAF9F6]">
                  Rmidy My Calm Oil
                </strong>{" "}
                is a pure Swiss Pine &amp; Southern Citrus Flower essence blend
                crafted to quiet modern feelings of stress.
              </p>

              {/* Coming Soon Banner */}
              <div className="inline-flex max-w-md items-center gap-3 rounded-2xl border border-[#C8A96A]/40 bg-[#1B3B2B]/75 px-4 py-3 backdrop-blur-md">
                <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#D9BE84] animate-pulse shadow-[0_0_10px_#D9BE84]" />
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-medium leading-none text-[#FAF9F6]">
                    Coming Soon
                  </p>
                  <p className="mt-1 text-xs text-[#D9BE84] tracking-wide">
                    Inaugural 50 ml small-batch release
                  </p>
                </div>
              </div>

              {/* Early Access Form */}
              <div id="waitlist" className="scroll-mt-20">
                <WaitlistForm id="hero-waitlist" />
              </div>
            </div>
          </div>
        </section>

        {/* THE TWO-ESSENCE ALCHEMY — Warm Cream & Travertine (Slide 2 & 3) */}
        <section className="relative bg-[#F7F5EF] py-14 sm:py-24 lg:py-28 text-[#132A1E]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center space-y-2.5 sm:space-y-3">
              <span className="inline-block rounded-full bg-[#132A1E]/8 px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#4A6B53]">
                One Bottle • One Ritual
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#132A1E]">
                Two Forgotten Essences,{" "}
                <span className="italic text-[#4A6B53]">Harmonized</span>
              </h2>
              <p className="text-sm sm:text-lg text-[#132A1E]/75">
                Never before mixed and formulated together for modern stress
                relief — anchored in nourishing{" "}
                <span className="font-semibold text-[#132A1E]">calendula</span>{" "}
                and{" "}
                <span className="font-semibold text-[#132A1E]">grapeseed</span>{" "}
                base oils.
              </p>
            </div>

            <div className="mt-10 sm:mt-14 grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
              {/* Center Framed Ritual Image — shown above cards on mobile */}
              <div className="order-first lg:order-2 lg:col-span-4 flex justify-center">
                <div className="relative w-full max-w-[240px] sm:max-w-xs lg:max-w-sm aspect-[3/4] overflow-hidden rounded-full border-4 border-[#C8A96A]/55 bg-[#EDE8DC] shadow-2xl">
                  <Image
                    src="/images/rmidy-ritual.jpg"
                    alt="Rmidy My Calm Oil bottle on cream travertine pedestal with Swiss pine needles and citrus"
                    fill
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 33vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Left Ingredient Card: Swiss Pine */}
              <div className="lg:order-1 lg:col-span-4 rounded-2xl sm:rounded-3xl border border-[#132A1E]/10 bg-[#132A1E] p-6 sm:p-8 text-[#FAF9F6] shadow-xl">
                <div className="flex items-center gap-3.5 sm:block">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-[#C8A96A]/40 bg-[#1B3B2B] text-[#D9BE84]">
                    <SwissPineIcon className="h-6 w-6" />
                  </div>
                  <div className="sm:mt-6">
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D9BE84]">
                      Alpine Essence
                    </p>
                    <h3 className="mt-0.5 sm:mt-1 font-serif text-2xl sm:text-3xl font-medium">
                      Swiss Pine
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE8DC]/80">
                  Harvested from crisp alpine wisdom to{" "}
                  <strong className="text-[#FAF9F6]">ground your mind</strong>,
                  steady your breath, and quiet racing thoughts within moments.
                </p>
                <div className="mt-5 sm:mt-6 border-t border-[#C8A96A]/20 pt-3.5 sm:pt-4 text-[11px] sm:text-xs uppercase tracking-widest text-[#8CA492]">
                  Grounds Your Mind
                </div>
              </div>

              {/* Right Ingredient Card: Citrus Blend */}
              <div className="lg:order-3 lg:col-span-4 rounded-2xl sm:rounded-3xl border border-[#C8A96A]/35 bg-[#FAF9F6] p-6 sm:p-8 text-[#132A1E] shadow-xl">
                <div className="flex items-center gap-3.5 sm:block">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D97724]/30 bg-[#D97724]/10 text-[#D97724]">
                    <CitrusBlossomIcon className="h-6 w-6" />
                  </div>
                  <div className="sm:mt-6">
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D97724]">
                      Southern Citrus Flower
                    </p>
                    <h3 className="mt-0.5 sm:mt-1 font-serif text-2xl sm:text-3xl font-medium">
                      Citrus Blend
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#132A1E]/75">
                  A secret forgotten southern citrus blossom essence formulated to{" "}
                  <strong className="text-[#132A1E]">uplift your spirits</strong>{" "}
                  with bright, sunlit clarity.
                </p>
                <div className="mt-5 sm:mt-6 border-t border-[#132A1E]/10 pt-3.5 sm:pt-4 text-[11px] sm:text-xs uppercase tracking-widest text-[#4A6B53]">
                  Uplifts Your Spirits
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DAILY RITUALS & PROMISES — Deep Forest Emerald (Slide 3) */}
        <section className="bg-[#1B3B2B] py-14 sm:py-24 text-[#FAF9F6]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
              <div className="max-w-xl space-y-2 sm:space-y-3">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D9BE84]">
                  Designed For Everyday Life
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
                  A better day whenever you need is there for you.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#EDE8DC]/75">
                Made with care and intention for body, mind, and mood — ready in
                seconds wherever the day takes you.
              </p>
            </div>

            <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {RITUAL_MOMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-[#C8A96A]/25 bg-[#132A1E]/75 p-4 sm:p-6 transition-all hover:-translate-y-1 hover:border-[#C8A96A]/60"
                  >
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#254D38] text-[#D9BE84] transition-colors group-hover:bg-[#C8A96A] group-hover:text-[#132A1E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3.5 sm:mt-5 font-serif text-lg sm:text-2xl font-medium text-[#FAF9F6]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-[#EDE8DC]/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* 5 Core Promises */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {CORE_PROMISES.map((promise) => (
                <span
                  key={promise}
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#C8A96A]/30 bg-[#132A1E]/60 px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-medium tracking-wide text-[#EDE8DC]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96A] shrink-0" />
                  {promise}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* WHY NOW — DAILY WELLNESS HABIT (Slide 4 accents: Ivory, Navy #103766, Citrus #D97724) */}
        <section className="bg-[#FAF9F6] py-14 sm:py-24 text-[#132A1E]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-2xl sm:rounded-3xl border border-[#132A1E]/10 bg-[#F7F5EF] p-5 sm:p-12 shadow-sm">
              <div className="grid gap-8 lg:gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 space-y-3 sm:space-y-4">
                  <span className="inline-block rounded-full bg-[#103766]/10 px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#103766]">
                    Why Now
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#103766]">
                    Instead of building a skincare brand, we create a{" "}
                    <span className="italic text-[#D97724]">
                      daily wellness habit.
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#132A1E]/75">
                    Modern life brings endless stress. Rmidy meets the shift
                    toward pure, plant-based rituals that nurture a calmer,
                    longer, more balanced life.
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                  {WELLNESS_DRIVERS.map((driver) => (
                    <div
                      key={driver.title}
                      className="rounded-xl sm:rounded-2xl border border-[#132A1E]/8 bg-[#FAF9F6] p-3.5 sm:p-4"
                    >
                      <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D97724]">
                        {driver.title}
                      </p>
                      <p className="mt-1 sm:mt-1.5 text-xs leading-relaxed text-[#132A1E]/75">
                        {driver.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA & SIGNATURE */}
        <section
          id="waitlist-section"
          className="relative overflow-hidden bg-[#132A1E] py-14 sm:py-20 text-center text-[#FAF9F6] scroll-mt-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A96A]/50 to-transparent"
          />
          <div className="mx-auto flex max-w-2xl flex-col items-center px-4 sm:px-6 space-y-5 sm:space-y-6">
            <RmidySignature className="h-12 sm:h-14 w-auto text-[#D9BE84]" />
            <h2 className="font-serif text-3xl sm:text-5xl font-medium">
              Be the first to breathe calm.
            </h2>
            <p className="text-sm sm:text-base text-[#EDE8DC]/80">
              Join our early-access list for the inaugural 50 ml release of
              Rmidy My Calm Oil.
            </p>
            <div className="w-full flex justify-center pt-1">
              <WaitlistForm id="footer-waitlist" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#C8A96A]/15 bg-[#0D1F16] py-7 sm:py-8 text-xs text-[#8CA492]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-4 sm:px-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px] uppercase tracking-wider">
            <Link
              href="/privacy-policy"
              className="hover:text-[#D9BE84] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookie-policy"
              className="hover:text-[#D9BE84] transition-colors"
            >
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
