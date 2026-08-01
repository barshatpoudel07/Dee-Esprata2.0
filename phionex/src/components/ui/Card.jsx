import { motion } from "framer-motion";

function Card({ className = "", hover = true, children, ...props }) {
  return (
    <motion.div
      className={`group relative overflow-hidden rounded-2xl border border-ink/8 bg-white/70 backdrop-blur-xl shadow-card dark:border-paper/10 dark:bg-ink-soft/60 ${className}`}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Card;
