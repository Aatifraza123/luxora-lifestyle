import { motion } from "framer-motion";
import { loadingSpinner, loadingDots } from "@/lib/animations";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  variant?: "spinner" | "dots" | "pulse";
  className?: string;
}

export const LoadingSpinner = ({ 
  size = "md", 
  variant = "spinner", 
  className = "" 
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8", 
    lg: "w-12 h-12"
  };

  if (variant === "spinner") {
    return (
      <motion.div
        className={`border-2 border-gray-200 border-t-gold rounded-full ${sizeClasses[size]} ${className}`}
        {...loadingSpinner}
      />
    );
  }

  if (variant === "dots") {
    return (
      <div className={`flex space-x-1 ${className}`}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`bg-gold rounded-full ${size === "sm" ? "w-1 h-1" : size === "md" ? "w-2 h-2" : "w-3 h-3"}`}
            {...loadingDots}
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    );
  }

  if (variant === "pulse") {
    return (
      <motion.div
        className={`bg-gold rounded-full ${sizeClasses[size]} ${className}`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    );
  }

  return null;
};

// Page Loading Component
export const PageLoader = () => {
  return (
    <motion.div
      className="fixed inset-0 bg-white z-50 flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <motion.div
          className="w-16 h-16 border-4 border-gray-200 border-t-gold rounded-full mx-auto mb-4"
          {...loadingSpinner}
        />
        <motion.p
          className="text-gray-600 font-medium"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Loading...
        </motion.p>
      </div>
    </motion.div>
  );
};

// Button Loading State
export const ButtonLoader = ({ size = "sm" }: { size?: "sm" | "md" }) => {
  return (
    <motion.div
      className={`border-2 border-white border-t-transparent rounded-full ${
        size === "sm" ? "w-4 h-4" : "w-5 h-5"
      }`}
      {...loadingSpinner}
    />
  );
};