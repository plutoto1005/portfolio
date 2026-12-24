"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TYPE } from "@/lib/type";

const MIN_DURATION = 3000;

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(true);
  const startRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    startRef.current = Date.now();

    const images = Array.from(document.images);
    const total = Math.max(images.length, 1);
    let loaded = images.filter((img) => img.complete).length;
    let finished = document.readyState === "complete";

    const onLoad = () => {
      finished = true;
      loaded = total;
    };
    window.addEventListener("load", onLoad);

    const tick = () => {
      const elapsed = Date.now() - startRef.current;
      const t = Math.min(1, elapsed / MIN_DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      const ratio = loaded / total;
      const real = finished ? 100 : Math.min(92, 18 + ratio * 74);
      if (finished && elapsed >= MIN_DURATION) {
        setProgress(100);
      } else {
        const target = Math.min(real, eased * 100);
        setProgress((current) => {
          const next = current + (target - current) * 0.12;
          return next > 99.4 ? 100 : next;
        });
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("load", onLoad);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (progress < 100) return;
    const elapsed = Date.now() - startRef.current;
    const wait = Math.max(0, MIN_DURATION - elapsed);
    const timer = setTimeout(() => {
      setDone(true);
      const hide = setTimeout(() => setVisible(false), 900);
      return () => clearTimeout(hide);
    }, wait);
    return () => clearTimeout(timer);
  }, [progress]);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  const rounded = Math.min(100, Math.round(progress));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0C0C0C]"
          initial={{ y: 0 }}
          animate={{ y: done ? "-100%" : 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(182,0,168,0.16), transparent 55%)",
            }}
          />

          <motion.div
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-full border border-[#D7E2EA]/25 sm:h-24 sm:w-24">
              <Image
                src="/images/avatar.webp"
                alt="Sudarshan, creative website developer"
                width={96}
                height={96}
                priority
                sizes="96px"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
            </div>

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.35em] text-[#D7E2EA]/70">
              Sudarshan
            </p>

            <div className="mt-3 flex items-end gap-1">
              <span className="hero-heading font-black leading-none tracking-tight"
                style={{ fontSize: TYPE.numeral }}
              >
                {String(rounded).padStart(3, "0")}
              </span>
              <span className="pb-2 font-light text-[#D7E2EA] sm:pb-3" style={{ fontSize: TYPE.heading }}>
                %
              </span>
            </div>

            <div className="mt-6 h-[3px] w-[180px] overflow-hidden rounded-full bg-[#D7E2EA]/15 sm:w-[240px]">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #B600A8, #7621B0, #BE4C00)",
                  width: `${rounded}%`,
                }}
                transition={{ ease: "linear", duration: 0.2 }}
              />
            </div>

            <p className="mt-5 text-[0.7rem] font-light uppercase tracking-[0.3em] text-[#D7E2EA]/45">
              Loading portfolio
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
