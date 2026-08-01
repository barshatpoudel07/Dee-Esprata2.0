import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-flame-gradient text-white shadow-glow hover:shadow-[0_0_70px_-10px_rgba(255,90,31,0.6)]",
  ghost:
    "bg-transparent text-ink dark:text-paper border border-ink/15 dark:border-paper/15 hover:border-ember/50 hover:text-ember",
  outline:
    "bg-transparent border border-ember text-ember hover:bg-ember hover:text-white",
  subtle:
    "bg-ink/5 dark:bg-paper/10 text-ink dark:text-paper hover:bg-ink/10 dark:hover:bg-paper/15",
};

function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      <Component
        className={`focus-ring inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
}

export default Button;
