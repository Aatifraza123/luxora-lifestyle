import { Variants } from "framer-motion";

// Enhanced Fade in from bottom with spring
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "spring",
      stiffness: 100
    },
  },
};

// Enhanced Fade in from top with spring
export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -60, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "spring",
      stiffness: 100
    },
  },
};

// Enhanced Fade in from left with spring
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "spring",
      stiffness: 100
    },
  },
};

// Enhanced Fade in from right with spring
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "spring",
      stiffness: 100
    },
  },
};

// Enhanced Simple fade in
export const fadeIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Enhanced Scale up with rotation
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -5 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { 
      duration: 0.7, 
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "spring",
      stiffness: 120
    },
  },
};

// Enhanced Stagger container
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
      duration: 0.6
    },
  },
};

// Fast stagger for micro-interactions
export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
      duration: 0.4
    },
  },
};

// Enhanced Slide in from bottom
export const slideInUp: Variants = {
  hidden: { y: 100, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "spring",
      stiffness: 100
    },
  },
};

// Enhanced Reveal with clip path
export const revealUp: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: {
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] },
  },
};

// Advanced Hover Effects
export const hoverScale = {
  scale: 1.08,
  transition: { 
    duration: 0.3, 
    ease: "easeOut",
    type: "spring",
    stiffness: 300
  },
};

export const hoverLift = {
  y: -12,
  scale: 1.02,
  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  transition: { 
    duration: 0.3, 
    ease: "easeOut",
    type: "spring",
    stiffness: 300
  },
};

export const hoverRotate = {
  rotate: 5,
  scale: 1.05,
  transition: { 
    duration: 0.3, 
    ease: "easeOut"
  },
};

// Micro-interactions
export const buttonPress = {
  whileTap: { 
    scale: 0.95,
    transition: { duration: 0.1 }
  }
};

export const iconSpin = {
  animate: { 
    rotate: 360,
    transition: { 
      duration: 2, 
      repeat: Infinity, 
      ease: "linear" 
    }
  }
};

export const pulse = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export const bounce = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Enhanced Page transition
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { 
      duration: 0.6, 
      ease: [0.25, 0.46, 0.45, 0.94]
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    transition: { 
      duration: 0.4, 
      ease: "easeInOut"
    },
  },
};

// Enhanced Hero animation
export const heroAnimation: Variants = {
  hidden: { opacity: 0, scale: 1.1, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { 
      duration: 1.2, 
      ease: [0.6, 0.05, 0.01, 0.9],
      type: "spring",
      stiffness: 80
    },
  },
};

// Enhanced Text reveal animation
export const textReveal: Variants = {
  hidden: { opacity: 0, y: 20, skewY: 5 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

// Letter spacing animation
export const letterSpacing = {
  rest: { letterSpacing: "0.05em" },
  hover: { 
    letterSpacing: "0.1em",
    transition: { duration: 0.3 }
  }
};

// Image animations
export const imageZoom = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.1,
    transition: { 
      duration: 0.6, 
      ease: "easeOut"
    } 
  }
};

export const imageParallax = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Card hover effects
export const cardHover = {
  rest: { 
    scale: 1, 
    y: 0,
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
  },
  hover: { 
    scale: 1.02, 
    y: -5,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: { 
      duration: 0.3, 
      ease: "easeOut"
    } 
  }
};

// Loading animations
export const loadingSpinner = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

export const loadingDots = {
  animate: {
    scale: [1, 1.2, 1],
    opacity: [0.5, 1, 0.5],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Scroll-triggered animations
export const scrollReveal: Variants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94]
    } 
  }
};

// Parallax scroll effect helper
export const parallaxScroll = (scrollY: number, speed: number = 0.5) => {
  return scrollY * speed;
};
