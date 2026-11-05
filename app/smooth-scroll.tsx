"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const smoother = ScrollSmoother.create({
        wrapper: wrapper.current!,
        content: content.current!,
        smooth: 1.8,
        speed: 0.75,
        smoothTouch: 0.15,
        ease: "power2.out",
      });
      const handleAnchor = (event: MouseEvent) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!anchor) return;
        const target = document.getElementById(anchor.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        smoother.scrollTo(target, true, "top top");
        history.replaceState(null, "", anchor.hash);
      };
      document.addEventListener("click", handleAnchor);
      return () => {
        document.removeEventListener("click", handleAnchor);
        smoother.kill();
      };
    });
    return () => media.revert();
  }, []);

  return <div ref={wrapper} id="smooth-wrapper"><div ref={content} id="smooth-content">{children}</div></div>;
}
