"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const menu = [
  {
    category: "Hot Coffee",
    items: [
      { name: "Espresso", price: 100 },
      { name: "Cappuccino", price: 180 },
      { name: "Caramel Latte", price: 220 },
      { name: "Americano", price: 150 },
    ],
  },
  {
    category: "Cold Coffee",
    items: [
      { name: "Cold Brew", price: 200 },
      { name: "Iced Latte", price: 190 },
      { name: "Mocha Frappe", price: 240 },
      { name: "Vanilla Iced Coffee", price: 210 },
    ],
  },
  {
    category: "Bakery",
    items: [
      { name: "Butter Croissant", price: 140 },
      { name: "Chocolate Brownie", price: 160 },
      { name: "Blueberry Muffin", price: 150 },
      { name: "Cinnamon Roll", price: 180 },
    ],
  },
  {
    category: "Light Bites",
    items: [
      { name: "Cheese Toastie", price: 190 },
      { name: "Pesto Sandwich", price: 250 },
      { name: "Garlic Bread", price: 150 },
      { name: "Classic Fries", price: 130 },
    ],
  },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Reveal the section gently as it enters the viewport.
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".menu-heading", {
          y: 24,
          opacity: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".menu-heading",
            start: "top 92%",
            once: true,
          },
        });

        gsap.from(".menu-content", {
          y: 20,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".menu-content",
            start: "top 95%",
            once: true,
          },
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  // Move the active pill and reveal the selected category.
  useGSAP(
    () => {
      const tab = tabRefs.current[activeCategory];
      const indicator = indicatorRef.current;
      const panel = panelRef.current;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (tab && indicator) {
        gsap.to(indicator, {
          x: tab.offsetLeft,
          y: tab.offsetTop,
          width: tab.offsetWidth,
          height: tab.offsetHeight,
          duration: reducedMotion ? 0 : 0.55,
          ease: "power2.inOut",
          overwrite: true,
        });
      }

      if (!panel || reducedMotion) return;

      gsap.from(panel.querySelectorAll(".menu-item"), {
        y: 10,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    },
    {
      scope: sectionRef,
      dependencies: [activeCategory],
      revertOnUpdate: true,
    }
  );

  // Keep the indicator aligned when the switcher changes layout.
  useGSAP(
    () => {
      const alignIndicator = () => {
        const tab = tabRefs.current[activeCategory];
        const indicator = indicatorRef.current;

        if (!tab || !indicator) return;

        gsap.set(indicator, {
          x: tab.offsetLeft,
          y: tab.offsetTop,
          width: tab.offsetWidth,
          height: tab.offsetHeight,
        });
      };

      window.addEventListener("resize", alignIndicator);

      return () => window.removeEventListener("resize", alignIndicator);
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative isolate overflow-hidden scroll-mt-20 bg-[#102b50] px-4 py-16 text-[#f0f6ff] sm:px-6 sm:py-20 lg:px-10 lg:py-28"
    >
      {/* Soft blue background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-[#3266a0]/35 blur-3xl sm:h-112 sm:w-112"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-80 w-80 rounded-full bg-[#254e82]/40 blur-3xl"
      />

      <div className="mx-auto max-w-5xl">
        <header className="menu-heading mb-8 text-center sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#5277a3] bg-[#1b3d67] px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#c5dcfa] sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#8fc3ff]" />
            CAFE BONDS
          </span>

          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-white sm:text-6xl lg:text-7xl">
            Quick Menu
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#c1d4ed] sm:mt-4 sm:text-base">
            Your favourite coffees, freshly baked treats and delicious
            light bites.
          </p>
        </header>

        <div className="menu-content">
          {/* Category switcher */}
          <div className="mx-auto mb-6 max-w-2xl sm:mb-8">
            <div
              role="group"
              aria-label="Menu categories"
              className="relative grid grid-cols-2 gap-1 rounded-2xl border border-[#3a5d87] bg-[#0c2342] p-1.5 sm:flex sm:rounded-full"
            >
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 rounded-xl bg-[#326cb1] shadow-[0_3px_12px_rgba(0,0,0,0.18)] sm:rounded-full"
              />

              {menu.map((category, index) => (
                <button
                  key={category.category}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  aria-pressed={activeCategory === index}
                  aria-controls="menu-panel"
                  onClick={() => setActiveCategory(index)}
                  className={`relative z-10 min-h-11 flex-1 cursor-pointer rounded-xl px-2 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8d0ff] sm:rounded-full sm:px-4 ${
                    activeCategory === index
                      ? "text-white"
                      : "text-[#b8cde8] hover:text-white"
                  }`}
                >
                  {category.category}
                </button>
              ))}
            </div>
          </div>

          {/* Active category */}
          <div
            id="menu-panel"
            ref={panelRef}
            className="rounded-2xl border border-[#42638c] bg-[#19395f] p-4 shadow-[0_16px_40px_rgba(4,17,37,0.18)] sm:rounded-3xl sm:p-8 lg:p-10"
          >
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#42638c] pb-4 sm:mb-6">
              <h3 className="font-serif text-2xl text-[#e0edff] sm:text-4xl">
                {menu[activeCategory].category}
              </h3>

              <span className="shrink-0 text-xs tabular-nums text-[#aac4e5] sm:text-sm">
                {String(activeCategory + 1).padStart(2, "0")} /{" "}
                {String(menu.length).padStart(2, "0")}
              </span>
            </div>

            <ul
              key={activeCategory}
              className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4"
            >
              {menu[activeCategory].items.map((item) => (
                <li
                  key={item.name}
                  className="menu-item flex items-baseline gap-2 rounded-xl border border-[#385b85] bg-[#21456f] px-3 py-4 transition-colors duration-300 hover:bg-[#294f7c] sm:gap-3 sm:px-5 sm:py-5"
                >
                  <span className="text-sm font-medium text-[#f0f6ff] sm:text-lg">
                    {item.name}
                  </span>

                  <span
                    aria-hidden="true"
                    className="min-w-2 flex-1 border-b border-dotted border-[#7998be]"
                  />

                  <span className="shrink-0 text-sm font-semibold tabular-nums text-[#c0dcff] sm:text-base">
                    ₹{item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex justify-center sm:mt-10">
  <Link
    href="/menu"
    className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#648ab9] bg-[#326cb1] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#9bc7ff] hover:bg-[#4081cc] hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8d0ff] motion-reduce:transform-none sm:px-9 sm:text-base"
  >
    View Full Menu

    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transform-none"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </Link>
</div>
        </div>
      </div>
    </section>
  );
}