import { motion } from "framer-motion";

// A short rise as a block enters the screen. App.jsx turns it off for visitors who prefer reduced motion.
export const Reveal = ({ as = "div", delay = 0, children, ...props }) => {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Tag>
  );
};
