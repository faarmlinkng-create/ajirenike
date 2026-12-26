"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top sleek orange reading progress thread */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[#FF5500]"
      />
      {/* Desktop subtle vertical connecting line on the right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-1/2 z-40 hidden h-36 w-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15 xl:block"
      >
        <motion.div
          style={{ scaleY: smoothProgress }}
          className="h-full w-full origin-top rounded-full bg-[#FF5500]"
        />
      </div>
    </>
  );
}
