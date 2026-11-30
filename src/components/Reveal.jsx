import { motion } from "framer-motion";

// Fade + slide in when scrolled into view (same effect as the original site)
export default function Reveal({ children, x = 0, y = 0, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}
