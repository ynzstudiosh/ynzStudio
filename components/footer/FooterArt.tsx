"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const ENTRANCE_EASE: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export function FooterArt() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updatePointer = () => setIsFinePointer(mediaQuery.matches);
    updatePointer();
    mediaQuery.addEventListener("change", updatePointer);
    return () => mediaQuery.removeEventListener("change", updatePointer);
  }, []);

  // Scroll parallax tied to the footer bounding box
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const cloudsScrollY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const leftScrollY = useTransform(scrollYProgress, [0, 1], [-80, 40]);
  const rightScrollY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  // Mouse parallax (desktop fine pointer only)
  const rawMouseX = useMotionValue<number>(0);
  const rawMouseY = useMotionValue<number>(0);
  const springConfig = { stiffness: 60, damping: 20 } as const;

  const figureMouseX = useSpring(rawMouseX, springConfig);
  const figureMouseY = useSpring(rawMouseY, springConfig);
  const cloudsMouseX = useTransform(figureMouseX, (v) => v * 0.3);
  const cloudsMouseY = useTransform(figureMouseY, (v) => v * 0.3);

  useEffect(() => {
    if (shouldReduceMotion || !isFinePointer) {
      rawMouseX.set(0);
      rawMouseY.set(0);
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      const normX = (event.clientX / window.innerWidth - 0.5) * 2;
      const normY = (event.clientY / window.innerHeight - 0.5) * 2;
      rawMouseX.set(normX * 20);
      rawMouseY.set(normY * 10);
    };

    const handleMouseLeave = () => {
      rawMouseX.set(0);
      rawMouseY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isFinePointer, rawMouseX, rawMouseY, shouldReduceMotion]);

  const enableParallax = !shouldReduceMotion;
  const enableMouse = !shouldReduceMotion && isFinePointer;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Lower-half art stage */}
      <div className="absolute bottom-0 inset-x-0 h-[58%] min-h-[420px]">
        {/* Clouds layer */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.08 }
          }
          animate={
            isInView
              ? shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1 }
              : undefined
          }
          transition={{ duration: 1.4, ease: ENTRANCE_EASE }}
          style={{
            y: enableParallax ? cloudsScrollY : 0,
            x: enableMouse ? cloudsMouseX : 0,
            willChange: "transform, opacity",
          }}
          className="absolute inset-0"
        >
          <motion.div
            style={{
              y: enableMouse ? cloudsMouseY : 0,
              willChange: "transform",
            }}
            className="relative h-full w-full"
          >
            <div
              className="relative h-full w-full"
              style={{
                maskImage: "linear-gradient(to bottom, transparent 0%, black 40%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 40%)",
              }}
            >
              <Image
                src="/footer/clouds.jpg"
                alt=""
                fill
                sizes="100vw"
                quality={85}
                priority={false}
                className="object-cover object-center"
              />
              {/* Dark olive/brown transition zone */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(20, 15, 5, 0.6) 0%, transparent 45%)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Left Figure: White marble thinker with laptop */}
        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -80 }
          }
          animate={
            isInView
              ? shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0 }
              : undefined
          }
          transition={{ duration: 1.4, ease: ENTRANCE_EASE }}
          style={{
            y: enableParallax ? leftScrollY : 0,
            x: enableMouse ? figureMouseX : 0,
            willChange: "transform, opacity",
          }}
          className="absolute left-[-2%] bottom-[-4%] w-[55vw] md:w-[38vw] lg:w-[32vw]"
        >
          <motion.div
            animate={
              shouldReduceMotion || !isInView
                ? undefined
                : {
                    y: [0, -14, 0],
                    rotate: [-1, 1, -1],
                  }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            style={{
              y: enableMouse ? figureMouseY : 0,
              willChange: "transform",
            }}
            className="relative"
          >
            <div className="relative">
              <Image
                src="/footer/figure-left.png"
                alt=""
                width={736}
                height={638}
                sizes="(max-width: 767px) 55vw, (max-width: 1023px) 38vw, 32vw"
                quality={85}
                priority={false}
                className="h-auto w-full select-none"
                style={{
                  filter:
                    "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5)) sepia(0.24) saturate(1.15) brightness(0.95)",
                }}
              />
              {/* Warm golden light tint so marble blends with the clouds */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 75% 45%, rgba(255, 204, 112, 0.42), rgba(190, 130, 50, 0.14) 60%, transparent 85%)",
                  mixBlendMode: "soft-light",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Right Figure: Painted young man in tunic with laptop */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 80 }}
          animate={
            isInView
              ? shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0 }
              : undefined
          }
          transition={{ duration: 1.4, delay: 0.2, ease: ENTRANCE_EASE }}
          style={{
            y: enableParallax ? rightScrollY : 0,
            x: enableMouse ? figureMouseX : 0,
            willChange: "transform, opacity",
          }}
          className="absolute right-[-2%] bottom-[-4%] w-[55vw] md:w-[38vw] lg:w-[30vw]"
        >
          <motion.div
            animate={
              shouldReduceMotion || !isInView
                ? undefined
                : {
                    y: [0, -14, 0],
                    rotate: [1, -1, 1],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
            style={{
              y: enableMouse ? figureMouseY : 0,
              willChange: "transform",
            }}
            className="relative"
          >
            <div className="relative">
              <Image
                src="/footer/figure-right.png"
                alt=""
                width={736}
                height={552}
                sizes="(max-width: 767px) 55vw, (max-width: 1023px) 38vw, 30vw"
                quality={85}
                priority={false}
                className="h-auto w-full select-none"
                style={{
                  filter:
                    "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5)) sepia(0.14) saturate(1.08) brightness(0.96)",
                }}
              />
              {/* Warm golden light tint */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 25% 45%, rgba(255, 204, 112, 0.36), rgba(190, 130, 50, 0.12) 60%, transparent 85%)",
                  mixBlendMode: "soft-light",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
