"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "active";

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isVisible, setIsVisible] = useState(false);
  const isVisibleRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const followX = useSpring(mouseX, { damping: 26, stiffness: 300, mass: 0.7 });
  const followY = useSpring(mouseY, { damping: 26, stiffness: 300, mass: 0.7 });

  const getTargetState = useCallback((target: EventTarget | null): CursorState => {
    if (!target) return "default";
    const el = (target instanceof Element ? target : (target as Node)?.parentElement) as HTMLElement | null;
    if (!el) return "default";

    // 1. Clickable elements (links, buttons, inputs, interactive cards)
    const isClickable = Boolean(
      el.closest("a, button, .tilt-card, [role='button'], input, textarea, select, label")
    );
    if (isClickable) return "hover";

    // 2. Text elements & sentences (paragraphs, headings, spans, list items, quotes, badges)
    const isTextTag = Boolean(
      el.closest("p, h1, h2, h3, h4, h5, h6, span, strong, b, em, i, li, blockquote, code, pre, time")
    );
    // Avoid reading an entire ancestor subtree for non-text and media targets.
    if (isTextTag && !el.closest("svg, img, video, canvas") && el.textContent?.trim()) {
      return "hover";
    }

    return "default";
  }, []);

  const updateVisibility = useCallback((visible: boolean) => {
    if (isVisibleRef.current === visible) return;
    isVisibleRef.current = visible;
    setIsVisible(visible);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { clientX, clientY, target } = e;
    mouseX.set(clientX);
    mouseY.set(clientY);

    updateVisibility(true);

    const nextState = getTargetState(target);
    setCursorState((prev) => (prev === "active" ? "active" : nextState));
  }, [mouseX, mouseY, updateVisibility, getTargetState]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseOver = (e: MouseEvent) => {
      setCursorState((prev) => (prev === "active" ? "active" : getTargetState(e.target)));
    };

    const handleMouseDown = () => setCursorState("active");
    const handleMouseUp = (e: MouseEvent) => setCursorState(getTargetState(e.target));

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    const handleMouseLeave = () => updateVisibility(false);
    const handleMouseEnter = () => updateVisibility(true);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [handleMouseMove, getTargetState, updateVisibility]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block motion-reduce:hidden">
      <motion.div
        className="absolute rounded-full border border-[#00FF87]"
        style={{
          x: followX,
          y: followY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorState === "hover" ? 56 : 28,
          height: cursorState === "hover" ? 56 : 28,
          opacity: cursorState === "active" ? 0.9 : 0.8,
          boxShadow: cursorState === "hover" 
            ? "0 0 30px 4px rgba(0, 255, 135, 0.6), inset 0 0 15px rgba(0, 255, 135, 0.4)" 
            : "0 0 15px rgba(0, 255, 135, 0.3)",
          backgroundColor: cursorState === "hover" ? "rgba(0, 255, 135, 0.15)" : "rgba(0, 255, 135, 0)",
        }}
        transition={{ type: "spring", stiffness: 280, damping: 20 }}
      />
    </div>
  );
}
