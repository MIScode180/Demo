"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 35,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#304B8E] px-6 py-20 text-[#f4eee4] md:px-12 md:py-28 lg:px-20"
    >
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#315e91]/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div>
          <p className="about-reveal mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#a9c9ed]">
            <span className="h-px w-9 bg-[#a9c9ed]" />
            About us
          </p>

          <h2 className="about-reveal text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            More than
            <br />
            <span className="text-[#a9c9ed]">just coffee.</span>
          </h2>
        </div>

        <div className="flex flex-col items-start justify-center">
          <p className="about-reveal max-w-xl text-base leading-relaxed text-[#d2dfef] md:text-lg">
            At Cafe Bonds, we believe great coffee brings people
            together. From carefully brewed cups to freshly baked
            treats, our café is a space to slow down, connect,
            and create everyday memories.
          </p>

          <Link
            href="/about"
            className="about-reveal group mt-7 inline-flex items-center gap-4 rounded-full border border-[#7293b9] px-6 py-3 text-sm font-semibold transition-colors hover:bg-[#f4eee4] hover:text-[#102b50]"
          >
            Our story
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}