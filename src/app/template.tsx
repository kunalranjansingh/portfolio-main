"use client";

import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

/** True until the first page has mounted; later mounts are client navigations. */
let firstLoad = true;

/**
 * Gentle fade-in on client-side navigations (completes the door transition).
 * The very first page load renders fully visible: no `opacity: 0` in the
 * server HTML, so content never waits on JavaScript.
 */
export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => !firstLoad);
  useEffect(() => {
    firstLoad = false;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
