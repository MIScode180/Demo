"use client";

import Link from "next/link";
import { Chewy } from "next/font/google";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const chewy = Chewy({ weight: "400", subsets: ["latin"] });
const WORD = "CAFE BONDS";

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".hm-letter", { yPercent: 70, autoAlpha: 0, rotation: 8, duration: 1, stagger: 0.07 })
          .from(".hm-cup", { y: 260, autoAlpha: 0, rotation: -12, duration: 1.2 }, 0.35)
          .from(".hm-fade", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, 0.8);

        gsap.to(".hm-float", { y: -14, rotation: 2, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });

        gsap.to(".hm-scroll", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 },
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const el = root.current!;
        const x = gsap.quickTo(".hm-tilt", "x", { duration: 0.8, ease: "power3" });
        const y = gsap.quickTo(".hm-tilt", "y", { duration: 0.8, ease: "power3" });
        const move = (e: PointerEvent) => {
          x((e.clientX / window.innerWidth - 0.5) * 40);
          y((e.clientY / window.innerHeight - 0.5) * 24);
        };
        el.addEventListener("pointermove", move);
        return () => el.removeEventListener("pointermove", move);
      });
    },
    { scope: root }
  );


   return (
  <main className="hm-hero" ref={root}>
    <h1
      className={`hm-title ${chewy.className}`}
      aria-label="CAFE BONDS"
    >
      {WORD.split("").map((letter, i) => (
        <span key={i} className="hm-letter" aria-hidden="true">
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </h1>

    <div className="hm-scroll">
  <div className="hm-tilt">
    <div className="hm-cup">
      <div className="hm-float">
        <div className="hm-lid" />

        <div className="hm-body">
          <div className="hm-sleeve">
            <span className="hm-cup-divider" />

            <p className="hm-cup-message">
        
               A place where
               <br /> bonds
              <br />
               are 
               <br />brewed.
             
            </p>

            <p className="hm-cup-tagline">
                  Your cozy corner,
              <br />
              every day.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

    <div className="hm-actions">
      <Link href="/menu" className="hm-btn hm-fade">
        View Menu
      </Link>
      <Link href="/findus" className="hm-btn hm-btn-line hm-fade">
        Find Us
      </Link>
    </div>
  </main>
);
}