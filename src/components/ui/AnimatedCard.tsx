import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cardHover, hoverLift, hoverScale, hoverRotate } from "@/lib/animations";

interface AnimatedCardProps {
  children: ReactNode;
  variant?: "lift" | "scale" | "rotate" | "glow";
  className?: string;
  onClick?: () => void;
}

export const AnimatedCard = ({ 
  children, 
  variant = "lift", 
  className = "",
  onClick 
}: AnimatedCardProps) => {
  const getVariant = () => {
    switch (variant) {
      case "lift":
        return cardHover;
      case "scale":
        return {
          rest: { scale: 1 },
          hover: hoverScale
        };
      case "rotate":
        return {
          rest: { rotate: 0, scale: 1 },
          hover: { ...hoverRotate, scale: 1.05 }
        };
      case "glow":
        return {
          rest: { 
            scale: 1,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
          },
          hover: { 
            scale: 1.02,
            boxShadow: "0 20px 25px -5px rgba(201, 168, 106, 0.3), 0 10px 10px -5px rgba(201, 168, 106, 0.1)",
            transition: { duration: 0.3, ease: "easeOut" }
          }
        };
      default:
        return cardHover;
    }
  };

  return (
    <motion.div
      className={`cursor-pointer ${className}`}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      variants={getVariant()}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

// Floating Animation Component
export const FloatingElement = ({ 
  children, 
  delay = 0,
  className = "" 
}: { 
  children: ReactNode; 
  delay?: number;
  className?: string;
}) => {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -10, 0],
        rotate: [0, 1, 0, -1, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }}
    >
      {children}
    </motion.div>
  );
};

// Magnetic Button Effect
export const MagneticButton = ({ 
  children, 
  className = "",
  onClick 
}: { 
  children: ReactNode; 
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <motion.button
      className={`relative overflow-hidden ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => {}}
      onHoverEnd={() => {}}
      onClick={onClick}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-gold/20 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
      {children}
    </motion.button>
  );
};

// Parallax Container
export const ParallaxContainer = ({ 
  children, 
  speed = 0.5,
  className = "" 
}: { 
  children: ReactNode; 
  speed?: number;
  className?: string;
}) => {
  return (
    <motion.div
      className={className}
      style={{
        y: 0
      }}
      animate={{
        y: [0, -20, 0]
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {children}
    </motion.div>
  );
};