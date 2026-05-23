"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import type { MotionValue } from "framer-motion";

const statement =
  "At OralCare, we believe everyone deserves a radiant smile. Our expert team provides tailored care in a comfortable setting, using advanced technology to achieve outstanding outcomes.";

const words = statement.split(" ");

type AnimatedWordProps = {
  index: number;
  progress: MotionValue<number>;
  word: string;
};

function AnimatedWord({ index, progress, word }: AnimatedWordProps) {
  const start = (index / words.length) * 0.82;
  const end = Math.min(start + 0.16, 1);
  const color = useTransform(progress, [start, end], ["#c9cbc5", "#0d1b15"]);

  return (
    <motion.span style={{ color }}>
      {word}
      {index < words.length - 1 ? " " : ""}
    </motion.span>
  );
}

export default function AboutStatement() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 0.82", "end 0.35"],
  });
  const revealedProgress = useMotionValue(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > revealedProgress.get()) {
      revealedProgress.set(latest);
    }
  });

  return (
    <h2
      ref={headingRef}
      id="about-heading"
      className="max-w-[1090px] text-balance text-[clamp(2.4rem,3.55vw,3.65rem)] font-medium leading-[1.22] tracking-tight"
    >
      {words.map((word, index) => (
        <AnimatedWord
          key={`${word}-${index}`}
          index={index}
          progress={revealedProgress}
          word={word}
        />
      ))}
    </h2>
  );
}
