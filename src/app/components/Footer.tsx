"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Our menu", href: "/menu" },
  { label: "Contact", href: "/contact" },
];

const hours = [
  { days: "Mon – Fri", time: "8 AM – 10 PM" },
  { days: "Saturday", time: "9 AM – 11 PM" },
  { days: "Sunday", time: "9 AM – 10 PM" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".footer-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="overflow-hidden bg-[#091c35] px-6 pb-6 pt-14 text-[#f4eee4] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr]">
          {/* Brand */}
          <div className="footer-reveal">
 <Link
  href="/"
  aria-label="Cafe Bonds home"
  className="group inline-flex w-fit items-center justify-center
             rounded-xl bg-[#f4eee4] px-3 py-2
             transition-all duration-300
             hover:bg-white hover:shadow-lg"
>
  <Image
    src="/img/logo.png"
    alt="Cafe Bonds"
    width={180}
    height={70}
    className="h-auto w-28 object-contain
               transition-transform duration-300
               group-hover:scale-105 md:w-32"
  />
</Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b6c9e1]">
              Good coffee, warm conversations, and a place
              to belong.
            </p>

            <p className="mt-4 text-sm text-[#b6c9e1]">
              Raipur, India
            </p>

            <a
              href="mailto:hello@cafebonds.com"
              className="mt-2 inline-block text-sm text-[#b6c9e1] transition-colors hover:text-white"
            >
              hello@cafebonds.com
            </a>
          </div>

          {/* Quick links */}
          <div className="footer-reveal">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#8eb9ed]">
              Quick links
            </h3>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-3"
            >
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#b6c9e1] transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Opening hours */}
          <div className="footer-reveal">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#8eb9ed]">
              Opening hours
            </h3>

            <div className="space-y-3">
              {hours.map((item) => (
                <div
                  key={item.days}
                  className="flex max-w-xs justify-between gap-5 text-sm text-[#b6c9e1]"
                >
                  <span>{item.days}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#294260] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#a0b5cf]">
            © {year ?? ""} FIQ Studios. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#426184] px-4 py-2 text-xs font-medium text-[#d2dfef] transition-colors hover:bg-[#19395f]"
          >
            Back to top
            <span className="transition-transform group-hover:-translate-y-1">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}