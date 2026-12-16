"use client";

import { useEffect } from "react";

const controlSelector = "a[href], button, [role='button']";

export default function PressRipple() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const addRipple = (control: HTMLElement, x: number, y: number) => {
      control.querySelectorAll(":scope > .cta-ripple").forEach((ripple) => ripple.remove());
      control.classList.add("cta-ripple-host");

      const ripple = document.createElement("span");
      ripple.className = `cta-ripple${reducedMotion.matches ? " cta-ripple--reduced" : ""}`;
      if (!reducedMotion.matches) {
        const bounds = control.getBoundingClientRect();
        const diameter = Math.max(bounds.width, bounds.height) * 1.45;
        ripple.style.width = `${diameter}px`;
        ripple.style.height = `${diameter}px`;
        ripple.style.left = `${x - bounds.left - diameter / 2}px`;
        ripple.style.top = `${y - bounds.top - diameter / 2}px`;
      }

      control.append(ripple);
      const removeRipple = () => {
        ripple.remove();
        if (!control.querySelector(":scope > .cta-ripple")) control.classList.remove("cta-ripple-host");
      };
      ripple.addEventListener("animationend", removeRipple, { once: true });
      window.setTimeout(removeRipple, reducedMotion.matches ? 500 : 800);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(controlSelector) : null;
      if (!target || target.matches(":disabled, [aria-disabled='true']")) return;
      addRipple(target, event.clientX, event.clientY);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(controlSelector) : null;
      if (!target || target.matches(":disabled, [aria-disabled='true']")) return;
      const bounds = target.getBoundingClientRect();
      addRipple(target, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, []);

  return null;
}
