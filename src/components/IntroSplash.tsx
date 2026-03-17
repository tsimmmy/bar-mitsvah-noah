import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IntroSplash = ({ onComplete }: { onComplete: () => void }) => {
  const [done, setDone] = useState(false);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: "#ffffff" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <motion.img
            src="/logo-noah-transparent.png"
            alt="Logo Bar Mitzvah Noah"
            className="w-[80vmin] md:w-[65vmin] h-auto drop-shadow-2xl"
            initial={{ rotate: 0, scale: 0, opacity: 0 }}
            animate={{ rotate: 720, scale: 1, opacity: 1 }}
            transition={{
              duration: 1.8,
              ease: [0.25, 1, 0.5, 1],
              opacity: { duration: 0.6 },
            }}
            onAnimationComplete={() => {
              setTimeout(() => {
                setDone(true);
                onComplete();
              }, 600);
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroSplash;
