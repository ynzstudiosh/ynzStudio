import { useEffect, useRef, useState } from "react";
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
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.5,
  });

  const cloudsScrollY = useTransform(smoothScrollProgress, [0, 1], [-12, 12]);
  const leftScrollY = useTransform(smoothScrollProgress, [0, 1], [-32, 14]);
  const rightScrollY = useTransform(smoothScrollProgress, [0, 1], [-24, 18]);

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
      rawMouseX.set(normX * 18);
      rawMouseY.set(normY * 9);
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
      {/* Clouds stretched from CTA line down to bottom (no zoom-in) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : undefined}
        transition={{ duration: 1.1, ease: ENTRANCE_EASE }}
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
          <img
            src="/footer/clouds.jpg"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-center contrast-[1.04] dark:brightness-[0.48] dark:contrast-[1.12] dark:saturate-[0.85] transition-all duration-500"
          />
        </motion.div>
      </motion.div>

      {/* Top gradient: matches home page background right at the "Have a project in mind?" line */}
      <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-[#efe6d5] via-[#efe6d5]/75 to-transparent dark:from-[#161310] dark:via-[#161310]/80 dark:to-transparent z-10" />

      {/* Left Figure: White marble thinker with laptop */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -70 }}
        animate={
          isInView
            ? shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, x: 0 }
            : undefined
        }
        transition={{ duration: 1.3, ease: ENTRANCE_EASE }}
        style={{
          y: enableParallax ? leftScrollY : 0,
          x: enableMouse ? figureMouseX : 0,
          willChange: "transform, opacity",
        }}
        className="absolute left-[2%] sm:left-[4%] bottom-20 sm:bottom-24 w-[42vw] sm:w-[30vw] md:w-[26vw] lg:w-[23vw] max-w-[360px] z-20"
      >
        <motion.div
          animate={
            shouldReduceMotion || !isInView
              ? undefined
              : {
                  y: [0, -10, 0],
                  rotate: [-1, 1, -1],
                }
          }
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3,
          }}
          style={{
            y: enableMouse ? figureMouseY : 0,
            willChange: "transform",
          }}
          className="relative"
        >
          <img
            src="/footer/figure-left.png"
            alt=""
            width={736}
            height={638}
            loading="lazy"
            className="h-auto w-full select-none dark:brightness-[0.8] dark:contrast-[1.06] transition-all duration-500"
            style={{
              filter:
                "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.45)) sepia(0.2) saturate(1.12) brightness(0.98)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 75% 45%, rgba(255, 204, 112, 0.38), rgba(190, 130, 50, 0.12) 60%, transparent 85%)",
              mixBlendMode: "soft-light",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Right Figure: Painted young man in tunic with laptop */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 70 }}
        animate={
          isInView
            ? shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, x: 0 }
            : undefined
        }
        transition={{ duration: 1.3, delay: 0.2, ease: ENTRANCE_EASE }}
        style={{
          y: enableParallax ? rightScrollY : 0,
          x: enableMouse ? figureMouseX : 0,
          willChange: "transform, opacity",
        }}
        className="absolute right-[2%] sm:right-[4%] bottom-20 sm:bottom-24 w-[42vw] sm:w-[30vw] md:w-[25vw] lg:w-[22vw] max-w-[345px] z-20"
      >
        <motion.div
          animate={
            shouldReduceMotion || !isInView
              ? undefined
              : {
                  y: [0, -10, 0],
                  rotate: [1, -1, 1],
                }
          }
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          style={{
            y: enableMouse ? figureMouseY : 0,
            willChange: "transform",
          }}
          className="relative"
        >
          <img
            src="/footer/figure-right.png"
            alt=""
            width={736}
            height={552}
            loading="lazy"
            className="h-auto w-full select-none dark:brightness-[0.8] dark:contrast-[1.06] transition-all duration-500"
            style={{
              filter:
                "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.45)) sepia(0.12) saturate(1.06) brightness(0.98)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 25% 45%, rgba(255, 204, 112, 0.34), rgba(190, 130, 50, 0.1) 60%, transparent 85%)",
              mixBlendMode: "soft-light",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom gradient: smoothly converts artwork into pure black */}
      <div className="absolute inset-x-0 bottom-0 h-44 sm:h-48 bg-gradient-to-t from-black via-black/75 to-transparent z-30" />
    </div>
  );
}
