import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface LoaderProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  color?: string;
}

export const Loader = ({
  className,
  size = "md",
  color = "border-primary",
}: LoaderProps) => {
  const sizeClasses = {
    sm: "h-16 w-16 border-2",
    md: "h-32 w-32 border-2",
    lg: "h-48 w-48 border-4",
    xl: "h-64 w-64 border-4",
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("fixed inset-0 flex items-center justify-center bg-white z-50", className)}
    >
      <div
        className={cn(
          "animate-spin rounded-full",
          sizeClasses[size],
          color
        )}
        style={{ borderTopColor: "transparent" }}
      ></div>
    </motion.div>
  );
};