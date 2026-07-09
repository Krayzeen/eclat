"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "fade" | "scale";
type AnimationVariant = "spring" | "gentle" | "stagger" | "premium" | "luxury";

type ScrollRevealProps = {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  variant?: AnimationVariant;
  distance?: number;
  staggerIndex?: number;
};

const getVariants = (direction: Direction, distance: number) => {
  const offsets: Record<Direction, { x?: number; y?: number; scale?: number }> = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    fade: {},
    scale: { scale: 0.95 },
  };

  return {
    hidden: {
      opacity: 0,
      ...offsets[direction],
      filter: "blur(4px)",
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
    },
  };
};

const transitionConfigs: Record<AnimationVariant, object> = {
  spring: {
    type: "spring",
    stiffness: 40,
    damping: 15,
    mass: 1,
  },
  gentle: {
    duration: 0.8,
    ease: [0.22, 1, 0.36, 1],
  },
  stagger: {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
  },
  premium: {
    duration: 1,
    ease: [0.16, 1, 0.3, 1],
  },
  luxury: {
    duration: 1.2,
    ease: [0.12, 0.75, 0.25, 1],
  },
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 1,
  className = "",
  once = false,
  variant = "premium",
  distance = 40,
  staggerIndex = 0,
}: ScrollRevealProps) {
  const variants = getVariants(direction, distance);
  const transition = {
    ...transitionConfigs[variant],
    delay: delay + staggerIndex * 0.1,
    duration,
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-20px" }}
      variants={variants}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}