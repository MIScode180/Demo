"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "./../Footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const values = [
  {
    number: "01",
    title: "Good coffee",
    description:
      "Thoughtfully prepared coffee, made to be enjoyed one cup at a time.",
    icon: "coffee",
  },
  {
    number: "02",
    title: "Real connections",
    description:
      "A welcoming space for conversations, friendships, and familiar faces.",
    icon: "heart",
  },
  {
    number: "03",
    title: "Everyday comfort",
    description:
      "A little escape from the rush, whether you stay for minutes or hours.",
    icon: "sun",
  },
];

function ValueIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    coffee: (
      <>
        <path d="M4 8h12v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
        <path d="M16 9h2a3 3 0 0 1 0 6h-2M3 22h16" />
        <path d="M8 2v3M12 2v3" />
      </>
    ),
    heart: (
      <path d="M20.5 5.5a5 5 0 0 0-7 0L12 7l-1.5-1.5a5 5 0 0 0-7 7L12 21l8.5-8.5a5 5 0 0 0 0-7Z" />
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
      </>
    ),
  };

  return (

    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function CoffeeIllustration() {
  return (
    <svg
      viewBox="0 0 440 420"
      className="mx-auto w-full max-w-[440px]"
      role="img"
      aria-label="Illustration of a warm cup of Cafe Bonds coffee"
    >
      <circle cx="220" cy="210" r="173" fill="#19395f" />
      <circle
        cx="220"
        cy="210"
        r="151"
        fill="none"
        stroke="#e3b38a"
        strokeWidth="1.5"
        strokeDasharray="5 9"
        opacity=".5"
      />

      <ellipse cx="220" cy="348" rx="128" ry="16" fill="#091c35" />

      {/* Steam */}
      <g
        fill="none"
        stroke="#e3b38a"
        strokeWidth="7"
        strokeLinecap="round"
      >
        <path d="M170 119c-25-24 22-37 0-65" />
        <path d="M218 108c-25-24 22-37 0-65" />
        <path d="M266 119c-25-24 22-37 0-65" />
      </g>

      {/* Handle */}
      <path
        d="M305 183h24c62 0 60 87 0 87h-27"
        fill="none"
        stroke="#e3b38a"
        strokeWidth="25"
        strokeLinecap="round"
      />

      {/* Cup */}
      <path
        d="M103 162h210l-13 119c-4 40-38 57-92 57s-88-17-92-57Z"
        fill="#f4eee4"
      />
      <ellipse cx="208" cy="162" rx="105" ry="25" fill="#e3b38a" />
      <ellipse cx="208" cy="163" rx="89" ry="16" fill="#74513c" />

      {/* Sleeve */}
      <path
        d="M110 216c55 13 140 13 196 0l-8 66c-54 15-128 15-180 0Z"
        fill="#74513c"
      />

      <text
        x="208"
        y="255"
        textAnchor="middle"
        fill="#f4eee4"
        fontSize="22"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        CAFE BONDS
      </text>

      {/* Saucer */}
      <path
        d="M86 329c43 19 207 19 250 0-12 28-67 35-125 35S98 357 86 329Z"
        fill="#e3b38a"
      />
    </svg>
  );
}

export default function AboutPage() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const sections = gsap.utils.toArray<HTMLElement>(
          ".about-reveal",
          containerRef.current
        );

        sections.forEach((section) => {
          gsap.from(section, {
            y: 18,
            opacity: 0.75,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 96%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
        <>
    <main
      ref={containerRef}
      className="overflow-hidden bg-[#f4eee4] text-[#102b50]"
    >
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#102b50] text-[#f4eee4]">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#19395f]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-12 md:py-24 lg:px-12">
          <div>
            <span className="inline-flex rounded-full border border-[#e3b38a]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e3b38a]">
              About Cafe Bonds
            </span>

            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              More than
              <br />
              <span className="text-[#e3b38a]">just coffee.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#f4eee4]/80 sm:text-lg">
              Cafe Bonds is a place for good coffee, warm conversations,
              and meaningful moments. We believe the best memories
              often begin with a cup.
            </p>

            <Link
              href="/menu"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e3b38a] px-7 py-3.5 font-bold text-[#102b50] transition-colors duration-200 hover:bg-[#f4eee4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e3b38a]"
            >
              Explore our menu
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <CoffeeIllustration />
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-reveal mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#74513c]">
              Our story
            </p>

            <h2 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">
              Built around
              <br />
              <span className="text-[#74513c]">connection.</span>
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-[#102b50]/80 sm:text-lg">
            <p>
              Cafe Bonds started with a simple idea: create a space
              where people can slow down, enjoy great coffee, and
              connect with one another.
            </p>

            <p>
              From a quiet morning coffee to an afternoon catch-up
              with friends, we want every visit to feel comfortable
              and welcoming.
            </p>

            <p>
              Our name reflects what matters most to us — the bonds
              formed over a shared table and a good cup of coffee.
            </p>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-[#e9ddcd]">
        <div className="about-reveal mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#74513c]">
              What we believe
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              Our values
            </h2>

            <p className="mt-4 leading-relaxed text-[#102b50]/75">
              Three simple things that shape the Cafe Bonds experience.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-3xl border border-[#74513c]/15 bg-[#f4eee4] p-6 transition-transform duration-200 motion-safe:hover:-translate-y-1 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102b50] text-[#e3b38a]">
                    <ValueIcon name={value.icon} />
                  </div>

                  <span className="text-sm font-bold text-[#74513c]/60">
                    {value.number}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-3 leading-relaxed text-[#102b50]/75">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-[#102b50] text-[#f4eee4]">
        <div className="about-reveal mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 md:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e3b38a]">
            Come say hello
          </p>

          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
            Your next coffee moment
            <span className="block text-[#e3b38a]">
              starts here.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#f4eee4]/80">
            Discover our menu and find your new favorite cup.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-[#e3b38a] px-7 py-3.5 font-bold text-[#102b50] transition-colors duration-200 hover:bg-[#f4eee4]"
            >
              View menu
            </Link>

            <Link
              href="/find-us"
              className="rounded-full border border-[#f4eee4]/40 px-7 py-3.5 font-bold transition-colors duration-200 hover:bg-[#19395f]"
            >
              Find us
            </Link>
          </div>
        </div>
      </section>
    </main>
      <Footer />
      </>
  );
}