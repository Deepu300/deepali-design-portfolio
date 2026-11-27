"use client"; // very important! Framer Motion must run on the client

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function PageTransition({ children }) {
  const pathname = usePathname(); // use route as key

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        // the new home page runs its own opener; don't slide it in (a transform would also offset its fixed layers)
        initial={pathname === "/" ? false : { opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ width: "100%" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
