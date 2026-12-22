"use client";

import Link from "next/link";
import { Chewy, DM_Sans } from "next/font/google";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { menuCategories } from "./../../data/menuData";
import Footer from "../Footer";



gsap.registerPlugin(useGSAP, ScrollTrigger);

const chewy = Chewy({
  weight: "400",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
});

export default function FullMenu() {
  const root = useRef<HTMLElement>(null);
  const hero = useRef<HTMLElement>(null);
  const menu = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(menuCategories[0].id);

  const category =
    menuCategories.find((item) => item.id === active) ??
    menuCategories[0];

  // Hero entrance and floating coffee illustration
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
          })
          .from(".fm-eyebrow", {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
          })
          .from(
            ".fm-letter",
            {
              yPercent: 110,
              rotation: 8,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.045,
            },
            "-=0.2"
          )
          .from(
            ".fm-intro",
            {
              y: 25,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.12,
            },
            "-=0.5"
          )
          .from(
            ".fm-cup-enter",
            {
              y: 100,
              rotation: -15,
              scale: 0.7,
              autoAlpha: 0,
              duration: 1.3,
            },
            0.25
          );

        gsap.to(".fm-cup-float", {
          y: -12,
          rotation: 3,
          duration: 2.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(".fm-steam", {
          y: -10,
          opacity: 0.35,
          duration: 1.8,
          stagger: 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".fm-art-scroll", {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: hero.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.from(".fm-menu-reveal", {
          y: 35,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: menu.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      // Mouse-follow movement on desktop
      mm.add(
        "(prefers-reduced-motion: no-preference) and (pointer: fine)",
        () => {
          const el = hero.current;
          if (!el) return;

          const x = gsap.quickTo(".fm-cup-tilt", "x", {
            duration: 0.8,
            ease: "power3.out",
          });

          const y = gsap.quickTo(".fm-cup-tilt", "y", {
            duration: 0.8,
            ease: "power3.out",
          });

          const move = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();

            x(((e.clientX - rect.left) / rect.width - 0.5) * 35);
            y(((e.clientY - rect.top) / rect.height - 0.5) * 22);
          };

          const reset = () => {
            x(0);
            y(0);
          };

          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", reset);

          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", reset);
            x.tween.kill();
            y.tween.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  // Animate category content on every selection
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
          })
          .from(".fm-category-title", {
            y: 20,
            autoAlpha: 0,
            duration: 0.5,
          })
          .from(
            ".fm-menu-item",
            {
              y: 25,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.06,
            },
            "-=0.25"
          );
      });

      return () => mm.revert();
    },
    {
      scope: content,
      dependencies: [active],
      revertOnUpdate: true,
    }
  );

  const scrollToMenu = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    menu.current?.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <>
    <main
      ref={root}
      className={`${dmSans.className} overflow-clip bg-[#102b50] text-[#f4eee4]`}
    >
      {/* ========== MENU HERO ========== */}

      <section
        ref={hero}
        className="relative isolate overflow-hidden bg-[#102b50]"
      >
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10
                     bg-[radial-gradient(ellipse_at_80%_45%,#74513c_0%,transparent_45%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-12 -z-10
                     h-80 w-80 rounded-full bg-[#376a9e]/30 blur-3xl"
        />

        {/* Decorative circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -right-48
                     -z-10 h-[500px] w-[500px] rounded-full
                     border border-[#e3b38a]/20"
        />

        <div
          className="mx-auto grid min-h-[500px] max-w-7xl
                     items-center gap-8 px-6 py-16
                     md:grid-cols-[1.1fr_0.9fr]
                     md:px-12 md:py-20 lg:px-20"
        >
          <div className="relative z-10">
            <Link
              href="/"
              className="fm-eyebrow mb-7 inline-flex items-center gap-2
                         text-sm text-[#b6c9e1] transition-colors
                         hover:text-[#e3b38a]"
            >
              <span aria-hidden="true">←</span>
              Back to home
            </Link>

            <p
              className="fm-eyebrow mb-4 flex items-center gap-3
                         text-xs font-bold uppercase tracking-[0.3em]
                         text-[#e3b38a]"
            >
              <span className="h-px w-10 bg-[#e3b38a]" />
              Cafe Bonds
            </p>

            <h1
              aria-label="Our Menu"
              className={`${chewy.className} text-[clamp(4.5rem,10vw,9rem)]
                          leading-[0.95] tracking-tight`}
            >
              <span className="block overflow-hidden pb-2">
                {"Our".split("").map((letter, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className="fm-letter inline-block"
                  >
                    {letter}
                  </span>
                ))}
              </span>

              <span className="block overflow-hidden pb-3 text-[#e3b38a]">
                {"Menu.".split("").map((letter, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className="fm-letter inline-block"
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </h1>

            <p
              className="fm-intro mt-4 max-w-md text-base
                         leading-relaxed text-[#d2dfef] md:text-lg"
            >
              From your first morning espresso to your favourite
              afternoon bite. Explore everything brewing at Cafe Bonds.
            </p>

            <div className="fm-intro mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToMenu}
                className="group inline-flex items-center gap-3
                           rounded-full bg-[#e3b38a] px-6 py-3.5
                           text-sm font-bold text-[#102b50]
                           transition-all duration-300
                           hover:bg-[#f4eee4] hover:shadow-lg
                           motion-safe:hover:-translate-y-1"
              >
                Explore menu
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-y-1"
                >
                  ↓
                </span>
              </button>
            </div>
          </div>

          {/* Animated coffee illustration */}
          <div
            aria-hidden="true"
            className="fm-art-scroll flex items-center justify-center"
          >
            <div className="fm-cup-tilt relative w-full max-w-[300px]">
              <div className="fm-cup-enter">
                <div className="fm-cup-float">
                  <svg
                    viewBox="0 0 300 300"
                    className="w-full drop-shadow-2xl"
                    fill="none"
                  >
                    <circle
                      cx="150"
                      cy="150"
                      r="140"
                      fill="#19395f"
                      stroke="#e3b38a"
                      strokeOpacity=".4"
                    />

                    <circle
                      cx="150"
                      cy="150"
                      r="128"
                      stroke="#e3b38a"
                      strokeOpacity=".45"
                      strokeDasharray="4 7"
                    />

                    {/* Steam */}
                    <g
                      stroke="#e3b38a"
                      strokeWidth="5"
                      strokeLinecap="round"
                    >
                      <path
                        className="fm-steam"
                        d="M111 87c-18-20 18-25 0-46"
                      />
                      <path
                        className="fm-steam"
                        d="M145 80c-18-20 18-25 0-46"
                      />
                      <path
                        className="fm-steam"
                        d="M179 87c-18-20 18-25 0-46"
                      />
                    </g>

                    {/* Cup handle */}
                    <path
                      d="M211 116h14a27 27 0 0 1 0 54h-18"
                      stroke="#e3b38a"
                      strokeWidth="12"
                    />

                    {/* Cup body */}
                    <path
                      d="M70 104h144v52a72 72 0 0 1-144 0z"
                      fill="#f4eee4"
                    />

                    {/* Coffee */}
                    <ellipse
                      cx="142"
                      cy="104"
                      rx="72"
                      ry="15"
                      fill="#b67b50"
                      stroke="#f4eee4"
                      strokeWidth="5"
                    />

                    {/* Sleeve */}
                    <path
                      d="M78 155h128a65 65 0 0 1-128 0"
                      fill="#74513c"
                    />

                    <text
                      x="142"
                      y="181"
                      textAnchor="middle"
                      fill="#f4eee4"
                      fontSize="16"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      BONDS
                    </text>

                    {/* Saucer */}
                    <path
                      d="M55 231h174"
                      stroke="#e3b38a"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MENU CATEGORIES ========== */}

      <section
        ref={menu}
        id="menu"
        className="scroll-mt-24 border-t border-[#e3b38a]/20"
      >
        <div
          className="mx-auto max-w-7xl px-6 pb-6 pt-10
                     md:px-12 lg:px-20"
        >
          <div className="fm-menu-reveal mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-[#e3b38a]" />
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e3b38a]">
              Explore our collection
            </p>
          </div>

          <h2
            className={`fm-menu-reveal ${chewy.className}
                        mb-6 text-4xl md:text-5xl`}
          >
            What are you craving?
          </h2>

          <nav
            aria-label="Menu categories"
            className="fm-menu-reveal flex flex-wrap gap-2.5"
          >
            {menuCategories.map((item) => {
              const selected = active === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  aria-controls="menu-content"
                  onClick={() => setActive(item.id)}
                  className={`rounded-full border px-5 py-2.5
                    text-sm font-semibold transition-all duration-300
                    focus-visible:outline-2 focus-visible:outline-offset-4
                    focus-visible:outline-[#e3b38a]
                    ${
                      selected
                        ? "border-[#e3b38a] bg-[#e3b38a] text-[#102b50] shadow-md"
                        : "border-[#537193] bg-[#19395f] text-[#f4eee4] hover:border-[#e3b38a] hover:text-[#e3b38a]"
                    }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ========== ACTIVE MENU ========== */}

        <div
          ref={content}
          id="menu-content"
          className="mx-auto max-w-7xl px-6 pb-16 pt-8
                     md:px-12 md:pb-24 lg:px-20"
        >
          <div
            key={category.id}
            className="rounded-[2rem] border border-[#547294]/60
                       bg-[#19395f] p-5 shadow-xl
                       md:p-9 lg:p-12"
          >
            <div className="fm-category-title">
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center
                             rounded-full bg-[#74513c] text-xs
                             font-bold text-[#f4eee4]"
                >
                  {category.number}
                </span>

                <span
                  className="text-xs font-bold uppercase
                             tracking-[0.22em] text-[#e3b38a]"
                >
                  Cafe Bonds menu
                </span>
              </div>

              <h2
                className={`${chewy.className} text-4xl
                            leading-tight text-[#f4eee4]
                            md:text-6xl`}
              >
                {category.name}
              </h2>

              <p className="mt-2 text-[#c1d1e6]">
                {category.description}
              </p>

              <div
                className="my-7 h-px bg-gradient-to-r
                           from-[#e3b38a] via-[#537193] to-transparent"
              />
            </div>

            <div className="grid gap-x-10 md:grid-cols-2">
              {category.items.map((item) => (
                <article
                  key={item.id}
                  className="fm-menu-item group border-b
                             border-[#537193]/60 py-5"
                >
                  <div className="flex items-start gap-3">
                    <h3
                      className="text-lg font-bold text-[#f4eee4]
                                 transition-colors duration-300
                                 group-hover:text-[#e3b38a] md:text-xl"
                    >
                      {item.name}
                    </h3>

                    <span
                      aria-hidden="true"
                      className="mt-4 min-w-4 flex-1 border-b
                                 border-dotted border-[#8da5c0]/50"
                    />

                    <span
                      className="shrink-0 text-lg font-bold
                                 tabular-nums text-[#e3b38a] md:text-xl"
                    >
                      ₹{item.price}
                    </span>
                  </div>

                  <p
                    className="mt-2 text-sm leading-relaxed
                               text-[#b6c9e1]"
                  >
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {item.vegetarian && (
                      <span
                        className="inline-flex items-center gap-1.5
                                   text-xs text-[#b6c9e1]"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-3.5 w-3.5 items-center
                                     justify-center rounded-sm
                                     border border-[#8fc99c]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full
                                       bg-[#8fc99c]"
                          />
                        </span>
                        Vegetarian
                      </span>
                    )}

                    {item.signature && (
                      <span
                        className="rounded-full border border-[#e3b38a]/30
                                   bg-[#74513c]/40 px-2.5 py-1
                                   text-[10px] font-bold uppercase
                                   tracking-wider text-[#e3b38a]"
                      >
                        ✦ Signature
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-7 text-xs leading-relaxed text-[#a9c9ed]">
              Prices are in Indian rupees. Menu items and prices
              are illustrative and may change.
            </p>
          </div>
        </div>
      </section>

      {/* ========== CLOSING SECTION ========== */}

      <section
        className="relative overflow-hidden border-t border-[#e3b38a]/20
                   bg-[#091c35] px-6 py-16 text-center md:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0
                     h-48 w-64 -translate-x-1/2 rounded-full
                     bg-[#74513c]/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-xl">
          <p
            className="text-xs font-bold uppercase tracking-[0.3em]
                       text-[#e3b38a]"
          >
            Cafe Bonds
          </p>

          <h2
            className={`${chewy.className} mt-4 text-4xl
                        leading-tight md:text-6xl`}
          >
            Good coffee.
            <br />
            <span className="text-[#e3b38a]">Better bonds.</span>
          </h2>

          <p className="mt-4 text-[#b6c9e1]">
            Your favourite corner is waiting for you.
          </p>

          <Link
            href="/find-us"
            className="mt-6 inline-flex rounded-full bg-[#e3b38a]
                       px-7 py-3 text-sm font-bold text-[#102b50]
                       transition-all duration-300 hover:bg-[#f4eee4]
                       motion-safe:hover:-translate-y-1"
          >
            Find us →
          </Link>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}