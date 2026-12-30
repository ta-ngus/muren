"use client";

import { useEffect, useRef, useState } from "react";

export default function ImageReveal({
  children,
  className = "",
  from = "left",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  from?: "left" | "right";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`img-reveal group ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--curtain-origin": from === "left" ? "right" : "left" } as React.CSSProperties}
    >
      <div className="img-inner">{children}</div>
    </div>
  );
}