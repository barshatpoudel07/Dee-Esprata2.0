import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Soft radial glow */}
          <motion.div
            className="absolute h-[420px] w-[420px] rounded-full bg-flame-radial blur-2xl"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />

          {/* Rotating energy ring */}
          <motion.div
            className="absolute h-40 w-40 rounded-full border-2 border-ember/40"
            style={{ borderTopColor: "#FFB020", borderRightColor: "transparent" }}
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 360 }}
            transition={{
              opacity: { duration: 0.6 },
              rotate: { duration: 2.4, ease: "linear", repeat: Infinity },
            }}
          />

          {/* Particle sparks */}
          {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 90;
            return (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-amber"
                style={{
                  left: "50%",
                  top: "50%",
                }}
                initial={{
                  opacity: 0,
                  x: 0,
                  y: 0,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  x: Math.cos(angle) * radius,
                  y: Math.sin(angle) * radius,
                }}
                transition={{
                  duration: 1.8,
                  delay: 0.3 + i * 0.06,
                  repeat: Infinity,
                  repeatDelay: 0.4,
                }}
              />
            );
          })}

          {/* Logo */}
          <motion.div
            className="relative flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              animate={{
                filter: [
                  "drop-shadow(0 0 8px rgba(255,90,31,0.4))",
                  "drop-shadow(0 0 22px rgba(255,90,31,0.75))",
                  "drop-shadow(0 0 8px rgba(255,90,31,0.4))",
                ],
              }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Logo size="lg" />
            </motion.div>

            <motion.span
              className="font-display text-lg font-semibold tracking-[0.25em] text-paper"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              PHIONEX
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingScreen;
