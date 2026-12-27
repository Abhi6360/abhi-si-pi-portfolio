"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";

/**
 * Shared motion runtime for the portfolio.
 * Static markup remains visible in server-rendered HTML. Reveal states are only added
 * after hydration and only when IntersectionObserver and motion are available.
 */
export function MotionOrchestrator({ enabled = true }: { enabled?: boolean }) {
  useEffect(() => {
    // The homepage intro sits above the portfolio. Do not consume the hero and
    // section reveals behind that overlay; start them only when the page is visible.
    if (!enabled) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.classList.add(
            target.hasAttribute("data-motion-stagger")
              ? "motion-stagger-visible"
              : "motion-reveal-visible",
          );
          observer.unobserve(target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );

    const prepareTargets = () => {
      const unreadyReveals = document.querySelectorAll<HTMLElement>("[data-motion-reveal]:not(.motion-reveal-ready)");
      const unreadyStaggers = document.querySelectorAll<HTMLElement>("[data-motion-stagger]:not(.motion-stagger-ready)");
      if (!unreadyReveals.length && !unreadyStaggers.length) return;

      unreadyReveals.forEach((target) => {
        target.classList.add("motion-reveal-ready");
        const rect = target.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          target.classList.add("motion-reveal-visible");
        } else {
          observer.observe(target);
        }
      });

      unreadyStaggers.forEach((target) => {
        const items = Array.from(target.querySelectorAll<HTMLElement>("[data-motion-item]"));
        if (!items.length) return;
        items.forEach((item, index) => {
          item.style.setProperty("--motion-delay", `${Math.min(index * motionTokens.stagger.cards * 1000, motionTokens.stagger.maximum * 1000)}ms`);
        });
        target.classList.add("motion-stagger-ready");
        const rect = target.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          target.classList.add("motion-stagger-visible");
        } else {
          observer.observe(target);
        }
      });
    };

    prepareTargets();
    let scheduled = false;
    const mutationObserver = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => {
        scheduled = false;
        prepareTargets();
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Safety fallback timer: guarantee all ready elements become visible within 500ms even if observer misses or triggers late
    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".motion-reveal-ready:not(.motion-reveal-visible)").forEach((item) => {
        item.classList.add("motion-reveal-visible");
      });
      document.querySelectorAll<HTMLElement>(".motion-stagger-ready:not(.motion-stagger-visible)").forEach((item) => {
        item.classList.add("motion-stagger-visible");
      });
    }, 500);

    const restoreContent = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      document.querySelectorAll<HTMLElement>(".motion-reveal-ready").forEach((item) => item.classList.add("motion-reveal-visible"));
      document.querySelectorAll<HTMLElement>(".motion-stagger-ready").forEach((item) => item.classList.add("motion-stagger-visible"));
      mutationObserver.disconnect();
      observer.disconnect();
    };
    motionPreference.addEventListener("change", restoreContent);

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      motionPreference.removeEventListener("change", restoreContent);
    };
  }, [enabled]);

  return null;
}

/** A restrained reading-position indicator; disabled for reduced-motion users. */
export function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 125,
    damping: 30,
    restDelta: 0.001,
  });
  const shouldReduceMotion = Boolean(useReducedMotion());

  if (shouldReduceMotion) return null;

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
    </div>
  );
}
