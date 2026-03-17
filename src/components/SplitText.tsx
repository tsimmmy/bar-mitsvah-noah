import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  splitBy?: "chars" | "words";
  startDelay?: number;
}

const SplitText = ({
  text,
  className = "",
  delay = 40,
  duration = 600,
  splitBy = "chars",
  startDelay = 0,
}: SplitTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const units = splitBy === "words" ? text.split(" ") : text.split("");

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: delay / 1000, delayChildren: startDelay / 1000 },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: duration / 1000, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.span
      ref={ref}
      className={`inline-block overflow-hidden ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      aria-label={text}
    >
      {units.map((unit, i) => (
        <motion.span
          key={i}
          variants={childVariants}
          className="inline-block"
          aria-hidden="true"
        >
          {unit === " " ? "\u00A0" : unit}
          {splitBy === "words" && i < units.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default SplitText;
