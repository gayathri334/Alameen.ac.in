"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  from?: Record<string, any>;
  to?: Record<string, any>;
  splitType?: "chars" | "words" | "lines";
  tag?: React.ElementType;
  textAlign?: "left" | "center" | "right" | "justify";
  threshold?: number;
  rootMargin?: string;
  onLetterAnimationComplete?: () => void;
}

export default function SplitText({
  text = "",
  className = "",
  delay = 40,
  duration = 0.8,
  ease = "power3.out",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  splitType = "chars",
  tag: Tag = "h1",
  textAlign = "center",
  threshold = 0.1,
  rootMargin = "-50px",
  onLetterAnimationComplete,
}: SplitTextProps) {
  const containerRef = useRef<HTMLHeadingElement | HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          setInView(true);
          animatedRef.current = true;
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!inView || !containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(".split-char, .split-word");
    if (!elements || elements.length === 0) return;

    const staggerDelay = delay / 1000;

    gsap.fromTo(
      elements,
      { ...from },
      {
        ...to,
        duration,
        ease,
        stagger: staggerDelay,
        onComplete: () => {
          if (onLetterAnimationComplete) {
            onLetterAnimationComplete();
          }
        },
      }
    );
  }, [inView, delay, duration, ease, from, to, onLetterAnimationComplete]);

  // Split text into words and characters for clean rendering & responsive non-wrapping
  const words = text.split(" ");

  return (
    <Tag
      ref={containerRef as any}
      className={`split-text-root ${className}`}
      style={{
        textAlign,
        display: "block",
        width: "100%",
        wordBreak: "normal",
        overflowWrap: "normal",
      }}
    >
      {words.map((word, wIdx) => (
        <span
          key={`word-${wIdx}`}
          className="split-word"
          style={{
            display: "inline-block",
            whiteSpace: "nowrap",
            marginRight: wIdx < words.length - 1 ? "0.28em" : "0",
          }}
        >
          {splitType === "chars" ? (
            word.split("").map((char, cIdx) => (
              <span
                key={`char-${wIdx}-${cIdx}`}
                className="split-char inline-block"
                style={{
                  display: "inline-block",
                  willChange: "transform, opacity",
                }}
              >
                {char}
              </span>
            ))
          ) : (
            <span className="split-char inline-block">{word}</span>
          )}
        </span>
      ))}
    </Tag>
  );
}
