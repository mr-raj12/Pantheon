"use client";
import { cn } from "@/lib/utils";
import { useScroll, useSpring, motion } from "framer-motion";
import React from "react";

export const ScrollProgress = React.forwardRef(
  ({ className, ...props }, ref) => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001,
    });

    return (
      <motion.div
        style={{ scaleX }}
        ref={ref}
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-[#A97CF8] via-[#F38CB8] to-[#FDCC92]",
          className
        )}
        {...props}
      />
    );
  }
);

ScrollProgress.displayName = "ScrollProgress";
