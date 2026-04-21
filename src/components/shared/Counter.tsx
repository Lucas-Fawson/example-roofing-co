"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useMotionValue } from "framer-motion";

type Props = {
  value: number;
  inView: boolean;
  decimals?: number;
  suffix?: string;
  delay?: number;
  duration?: number;
};

export function Counter({
  value,
  inView,
  decimals = 0,
  suffix = "",
  delay = 0,
  duration = 1.6,
}: Props) {
  const mv = useMotionValue(0);
  const [rendered, setRendered] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const unsub = mv.on("change", (v) => setRendered(v));
    return unsub;
  }, [mv]);

  useEffect(() => {
    if (inView && !started.current) {
      started.current = true;
      const t = window.setTimeout(() => {
        animate(mv, value, { duration, ease: "easeOut" });
      }, delay);
      return () => window.clearTimeout(t);
    }
  }, [inView, value, delay, duration, mv]);

  const display =
    decimals > 0 ? rendered.toFixed(decimals) : Math.floor(rendered).toString();

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
